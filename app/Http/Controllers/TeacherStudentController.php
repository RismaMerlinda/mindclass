<?php

namespace App\Http\Controllers;

use App\Models\GameSession;
use App\Models\School;
use App\Models\Student;
use App\Models\StudentAccessPreference;
use App\Models\TeacherNote;
use App\Models\User;
use Carbon\Carbon;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rule;

class TeacherStudentController extends Controller
{
    /**
     * Find a student belonging to the authenticated teacher (by Student ID or User ID).
     */
    protected function findTeacherStudent(User $teacher, $id): ?Student
    {
        return Student::with(['user', 'school', 'accessPreferences'])
            ->where('teacher_id', $teacher->id)
            ->where(function ($q) use ($id) {
                $q->where('id', $id)->orWhere('user_id', $id);
            })
            ->first();
    }

    /**
     * Format student model for response.
     */
    protected function formatStudent(Student $student): array
    {
        $prefs = $student->accessPreferences;
        $primaryMethod = $prefs?->primary_access_method ?? 'standard_touch';

        // Count enabled access methods
        $activeCount = 0;
        if ($prefs) {
            if ($prefs->standard_touch) $activeCount++;
            if ($prefs->large_button_touch) $activeCount++;
            if ($prefs->one_hand_interaction) $activeCount++;
            if ($prefs->hand_gesture_recognition) $activeCount++;
            if ($prefs->audio_instruction) $activeCount++;
        }

        return [
            'id' => $student->id,
            'user_id' => $student->user_id,
            'student_code' => $student->student_code,
            'name' => $student->user?->name ?? 'Siswa',
            'email' => $student->user?->email ?? '',
            'role' => 'student',
            'school_id' => $student->school_id,
            'school_name' => $student->school?->name ?? 'Sekolah Inklusi',
            'phone_number' => $student->user?->phone_number,
            'date_of_birth' => $student->date_of_birth?->format('Y-m-d'),
            'date_of_birth_formatted' => $student->date_of_birth?->translatedFormat('d F Y'),
            'gender' => $student->gender,
            'class_grade' => $student->class_grade ?? 'Kelas Inklusif',
            'learning_notes' => $student->learning_notes,
            'status' => $student->status,
            'profile_photo_url' => $student->user?->profile_photo_url,
            'primary_access_method' => $primaryMethod,
            'active_access_methods_count' => $activeCount,
            'access_preferences' => $prefs ? [
                'id' => $prefs->id,
                'standard_touch' => (bool) $prefs->standard_touch,
                'large_button_touch' => (bool) $prefs->large_button_touch,
                'one_hand_interaction' => (bool) $prefs->one_hand_interaction,
                'hand_gesture_recognition' => (bool) $prefs->hand_gesture_recognition,
                'audio_instruction' => (bool) $prefs->audio_instruction,
                'primary_access_method' => $prefs->primary_access_method,
            ] : null,
            'created_at' => $student->created_at?->toIso8601String(),
            'created_date_formatted' => $student->created_at?->translatedFormat('d M Y') ?? '-',
            'school' => $student->school,
            'user' => $student->user,
        ];
    }

    /**
     * List students associated with this teacher with search, filters, sorting and summary stats.
     */
    public function index(Request $request): JsonResponse
    {
        /** @var User $teacher */
        $teacher = Auth::user();

        // Base query for teacher's students
        $query = Student::with(['user', 'school', 'accessPreferences'])
            ->where('teacher_id', $teacher->id);

        // Calculate summary metrics for teacher before filters
        $allTeacherStudents = (clone $query)->get();
        $totalStudents = $allTeacherStudents->count();
        $activeStudents = $allTeacherStudents->where('status', 'active')->count();
        $recentlyAdded = $allTeacherStudents->where('created_at', '>=', Carbon::now()->subDays(30))->count();
        $withPreferences = $allTeacherStudents->filter(function ($s) {
            $p = $s->accessPreferences;
            return $p && ($p->standard_touch || $p->large_button_touch || $p->one_hand_interaction || $p->hand_gesture_recognition || $p->audio_instruction);
        })->count();

        // 1. Search by name, email, student_code
        if ($search = $request->input('search')) {
            $search = trim($search);
            $query->where(function ($q) use ($search) {
                $q->where('student_code', 'like', "%{$search}%")
                    ->orWhereHas('user', function ($uq) use ($search) {
                        $uq->where('name', 'like', "%{$search}%")
                            ->orWhere('email', 'like', "%{$search}%");
                    });
            });
        }

        // 2. Filter by status (active / inactive / all)
        if ($status = $request->input('status')) {
            if (in_array($status, ['active', 'inactive'])) {
                $query->where('status', $status);
            }
        }

        // 3. Filter by access method
        if ($accessMethod = $request->input('access_method')) {
            if ($accessMethod !== 'all') {
                $query->whereHas('accessPreferences', function ($pq) use ($accessMethod) {
                    if (in_array($accessMethod, ['standard_touch', 'large_button_touch', 'one_hand_interaction', 'hand_gesture_recognition', 'audio_instruction'])) {
                        $pq->where($accessMethod, true);
                    }
                });
            }
        }

        // 4. Sorting
        $sortBy = $request->input('sort_by', 'created_at');
        $sortDir = strtolower($request->input('sort_dir', 'desc')) === 'asc' ? 'asc' : 'desc';

        if ($sortBy === 'name') {
            $query->join('users', 'students.user_id', '=', 'users.id')
                ->orderBy('users.name', $sortDir)
                ->select('students.*');
        } elseif ($sortBy === 'student_code') {
            $query->orderBy('student_code', $sortDir);
        } else {
            $query->orderBy('created_at', $sortDir);
        }

        $students = $query->get()->map(fn($s) => $this->formatStudent($s));

        return response()->json([
            'success' => true,
            'count' => $students->count(),
            'summary' => [
                'total_students' => $totalStudents,
                'active_students' => $activeStudents,
                'with_preferences' => $withPreferences,
                'recently_added' => $recentlyAdded,
            ],
            'data' => $students,
        ]);
    }

    /**
     * Create a new student profile and user account (within DB Transaction).
     */
    public function store(Request $request): JsonResponse
    {
        /** @var User $teacher */
        $teacher = Auth::user();

        $validated = $request->validate([
            // Basic & Account Information
            'name' => 'required|string|min:2|max:100',
            'email' => 'required|email|max:150|unique:users,email',
            'password' => 'required|string|min:6',
            'phone_number' => 'nullable|string|max:25',
            'student_code' => 'nullable|string|max:50|unique:students,student_code',
            'date_of_birth' => 'nullable|date',
            'gender' => 'nullable|string|in:male,female,other,Laki-laki,Perempuan',
            'class_grade' => 'nullable|string|max:100',
            'learning_notes' => 'nullable|string|max:2000',

            // Initial Access Preferences (Optional)
            'standard_touch' => 'nullable|boolean',
            'large_button_touch' => 'nullable|boolean',
            'one_hand_interaction' => 'nullable|boolean',
            'hand_gesture_recognition' => 'nullable|boolean',
            'audio_instruction' => 'nullable|boolean',
            'primary_access_method' => 'nullable|string|in:standard_touch,large_button_touch,one_hand_interaction,hand_gesture_recognition,audio_instruction',
        ], [
            'name.required' => 'Nama lengkap siswa wajib diisi.',
            'email.required' => 'Alamat email siswa wajib diisi.',
            'email.unique' => 'Email ini sudah terdaftar di sistem.',
            'password.required' => 'Kata sandi siswa wajib diisi.',
            'password.min' => 'Kata sandi siswa minimal 6 karakter.',
            'student_code.unique' => 'Student ID / Kode Siswa ini sudah digunakan.',
        ]);

        $createdStudent = DB::transaction(function () use ($validated, $teacher, $request) {
            // 1. Create User account with role 'student'
            $user = User::create([
                'name' => strip_tags(trim($validated['name'])),
                'email' => strtolower(trim($validated['email'])),
                'password' => $validated['password'], // hashed by cast
                'role' => 'student',
                'school_id' => $teacher->school_id,
                'teacher_id' => $teacher->id,
                'phone_number' => isset($validated['phone_number']) ? strip_tags(trim($validated['phone_number'])) : null,
            ]);

            // 2. Generate or use student_code
            $code = !empty($validated['student_code'])
                ? strtoupper(trim($validated['student_code']))
                : 'MC-' . date('Y') . '-' . str_pad($user->id, 4, '0', STR_PAD_LEFT);

            // 3. Create Student profile
            $student = Student::create([
                'user_id' => $user->id,
                'teacher_id' => $teacher->id,
                'school_id' => $teacher->school_id,
                'student_code' => $code,
                'date_of_birth' => $validated['date_of_birth'] ?? null,
                'gender' => $validated['gender'] ?? null,
                'class_grade' => !empty($validated['class_grade']) ? strip_tags(trim($validated['class_grade'])) : 'Kelas Inklusif',
                'learning_notes' => isset($validated['learning_notes']) ? strip_tags(trim($validated['learning_notes'])) : null,
                'status' => 'active',
            ]);

            // 4. Create default or chosen Access Preferences
            $primaryMethod = $validated['primary_access_method'] ?? 'standard_touch';
            StudentAccessPreference::create([
                'student_id' => $student->id,
                'standard_touch' => $request->has('standard_touch') ? $request->boolean('standard_touch') : true,
                'large_button_touch' => $request->boolean('large_button_touch', false),
                'one_hand_interaction' => $request->boolean('one_hand_interaction', false),
                'hand_gesture_recognition' => $request->boolean('hand_gesture_recognition', false),
                'audio_instruction' => $request->boolean('audio_instruction', false),
                'primary_access_method' => $primaryMethod,
            ]);

            // 5. Initial Teacher Note if learning_notes provided
            if (!empty($validated['learning_notes'])) {
                TeacherNote::create([
                    'student_id' => $student->id,
                    'teacher_id' => $teacher->id,
                    'note' => 'Catatan awal: ' . strip_tags(trim($validated['learning_notes'])),
                ]);
            }

            return $student->load(['user', 'school', 'accessPreferences']);
        });

        $formatted = $this->formatStudent($createdStudent);

        return response()->json([
            'success' => true,
            'message' => "Akun dan profil siswa [{$createdStudent->user->name}] berhasil dibuat oleh guru.",
            'data' => $formatted,
        ], 201);
    }

    /**
     * Show detailed student information, access preferences, notes, and activity summary.
     */
    public function show($id): JsonResponse
    {
        /** @var User $teacher */
        $teacher = Auth::user();

        $student = $this->findTeacherStudent($teacher, $id);

        if (!$student) {
            return response()->json([
                'success' => false,
                'message' => 'Data siswa tidak ditemukan atau bukan merupakan siswa binaan Anda.',
            ], 404);
        }

        // Summary of learning activity sessions for this student
        $sessions = GameSession::where('student_id', $student->user_id)->latest()->get();
        $totalSessions = $sessions->count();
        $completedGames = $sessions->where('score', '>', 0)->count();
        $avgScore = $totalSessions > 0 ? round($sessions->avg('score'), 1) : 0;

        $recentActivities = $sessions->take(5)->map(function ($s) {
            return [
                'id' => $s->id,
                'game_title' => $s->game?->title ?? 'Permainan Adaptif',
                'score' => $s->score,
                'duration_seconds' => $s->duration_seconds,
                'created_at' => $s->created_at?->translatedFormat('d M Y, H:i') ?? '-',
            ];
        });

        // Teacher notes
        $notes = $student->notes()->with('teacher:id,name')->get()->map(function ($n) {
            return [
                'id' => $n->id,
                'note' => $n->note,
                'teacher_name' => $n->teacher?->name ?? 'Guru Pendamping',
                'created_at' => $n->created_at?->translatedFormat('d M Y, H:i') ?? '-',
            ];
        });

        $formatted = $this->formatStudent($student);
        $formatted['activity_summary'] = [
            'total_sessions' => $totalSessions,
            'completed_games' => $completedGames,
            'average_score' => $avgScore,
            'recent_activities' => $recentActivities,
        ];
        $formatted['notes'] = $notes;

        return response()->json([
            'success' => true,
            'data' => $formatted,
        ]);
    }

    /**
     * Update student details.
     */
    public function update(Request $request, $id): JsonResponse
    {
        /** @var User $teacher */
        $teacher = Auth::user();

        $student = $this->findTeacherStudent($teacher, $id);

        if (!$student) {
            return response()->json([
                'success' => false,
                'message' => 'Data siswa tidak ditemukan atau tidak memiliki hak akses.',
            ], 404);
        }

        $validated = $request->validate([
            'name' => 'required|string|min:2|max:100',
            'email' => [
                'required',
                'email',
                'max:150',
                Rule::unique('users', 'email')->ignore($student->user_id),
            ],
            'password' => 'nullable|string|min:6',
            'phone_number' => 'nullable|string|max:25',
            'student_code' => [
                'nullable',
                'string',
                'max:50',
                Rule::unique('students', 'student_code')->ignore($student->id),
            ],
            'date_of_birth' => 'nullable|date',
            'gender' => 'nullable|string|in:male,female,other,Laki-laki,Perempuan',
            'class_grade' => 'nullable|string|max:100',
            'learning_notes' => 'nullable|string|max:2000',
            'status' => 'nullable|string|in:active,inactive',
        ]);

        DB::transaction(function () use ($student, $validated) {
            // 1. Update User
            $userData = [
                'name' => strip_tags(trim($validated['name'])),
                'email' => strtolower(trim($validated['email'])),
                'phone_number' => isset($validated['phone_number']) ? strip_tags(trim($validated['phone_number'])) : null,
            ];
            if (!empty($validated['password'])) {
                $userData['password'] = $validated['password'];
            }
            $student->user->update($userData);

            // 2. Update Student Profile
            $studentData = [
                'date_of_birth' => $validated['date_of_birth'] ?? null,
                'gender' => $validated['gender'] ?? null,
                'class_grade' => !empty($validated['class_grade']) ? strip_tags(trim($validated['class_grade'])) : $student->class_grade,
                'learning_notes' => isset($validated['learning_notes']) ? strip_tags(trim($validated['learning_notes'])) : null,
                'status' => $validated['status'] ?? $student->status,
            ];
            if (!empty($validated['student_code'])) {
                $studentData['student_code'] = strtoupper(trim($validated['student_code']));
            }
            $student->update($studentData);
        });

        $student->refresh()->load(['user', 'school', 'accessPreferences']);

        return response()->json([
            'success' => true,
            'message' => "Data siswa [{$student->user->name}] berhasil diperbarui.",
            'data' => $this->formatStudent($student),
        ]);
    }

    /**
     * Soft delete or deactivate student account.
     */
    public function destroy($id): JsonResponse
    {
        /** @var User $teacher */
        $teacher = Auth::user();

        $student = $this->findTeacherStudent($teacher, $id);

        if (!$student) {
            return response()->json([
                'success' => false,
                'message' => 'Data siswa tidak ditemukan.',
            ], 404);
        }

        $studentName = $student->user?->name ?? 'Siswa';

        // Toggle or set to inactive and soft delete
        $student->update(['status' => 'inactive']);
        $student->delete();

        return response()->json([
            'success' => true,
            'message' => "Akun siswa [{$studentName}] berhasil dinonaktifkan.",
        ]);
    }

    /**
     * Get Access Preferences for a specific student.
     */
    public function getAccessPreferences($id): JsonResponse
    {
        /** @var User $teacher */
        $teacher = Auth::user();

        $student = $this->findTeacherStudent($teacher, $id);

        if (!$student) {
            return response()->json([
                'success' => false,
                'message' => 'Data siswa tidak ditemukan.',
            ], 404);
        }

        $prefs = $student->accessPreferences ?: StudentAccessPreference::create([
            'student_id' => $student->id,
            'standard_touch' => true,
            'large_button_touch' => false,
            'one_hand_interaction' => false,
            'hand_gesture_recognition' => false,
            'audio_instruction' => false,
            'primary_access_method' => 'standard_touch',
        ]);

        return response()->json([
            'success' => true,
            'student' => [
                'id' => $student->id,
                'name' => $student->user?->name,
                'student_code' => $student->student_code,
            ],
            'data' => [
                'id' => $prefs->id,
                'student_id' => $student->id,
                'standard_touch' => (bool) $prefs->standard_touch,
                'large_button_touch' => (bool) $prefs->large_button_touch,
                'one_hand_interaction' => (bool) $prefs->one_hand_interaction,
                'hand_gesture_recognition' => (bool) $prefs->hand_gesture_recognition,
                'audio_instruction' => (bool) $prefs->audio_instruction,
                'primary_access_method' => $prefs->primary_access_method ?? 'standard_touch',
                'updated_at' => $prefs->updated_at?->toIso8601String(),
            ],
        ]);
    }

    /**
     * Update 5 Access Methods and Primary Method for a student.
     */
    public function updateAccessPreferences(Request $request, $id): JsonResponse
    {
        /** @var User $teacher */
        $teacher = Auth::user();

        $student = $this->findTeacherStudent($teacher, $id);

        if (!$student) {
            return response()->json([
                'success' => false,
                'message' => 'Data siswa tidak ditemukan.',
            ], 404);
        }

        $validated = $request->validate([
            'standard_touch' => 'required|boolean',
            'large_button_touch' => 'required|boolean',
            'one_hand_interaction' => 'required|boolean',
            'hand_gesture_recognition' => 'required|boolean',
            'audio_instruction' => 'required|boolean',
            'primary_access_method' => 'nullable|string|in:standard_touch,large_button_touch,one_hand_interaction,hand_gesture_recognition,audio_instruction',
        ]);

        // If primary_access_method is not provided, default to standard_touch or first enabled method
        $primaryMethod = $validated['primary_access_method'] ?? 'standard_touch';

        $prefs = StudentAccessPreference::updateOrCreate(
            ['student_id' => $student->id],
            [
                'standard_touch' => (bool) $validated['standard_touch'],
                'large_button_touch' => (bool) $validated['large_button_touch'],
                'one_hand_interaction' => (bool) $validated['one_hand_interaction'],
                'hand_gesture_recognition' => (bool) $validated['hand_gesture_recognition'],
                'audio_instruction' => (bool) $validated['audio_instruction'],
                'primary_access_method' => $primaryMethod,
            ]
        );

        return response()->json([
            'success' => true,
            'message' => "Preferensi akses belajar siswa [{$student->user?->name}] berhasil diperbarui.",
            'data' => [
                'id' => $prefs->id,
                'student_id' => $student->id,
                'standard_touch' => (bool) $prefs->standard_touch,
                'large_button_touch' => (bool) $prefs->large_button_touch,
                'one_hand_interaction' => (bool) $prefs->one_hand_interaction,
                'hand_gesture_recognition' => (bool) $prefs->hand_gesture_recognition,
                'audio_instruction' => (bool) $prefs->audio_instruction,
                'primary_access_method' => $prefs->primary_access_method,
                'updated_at' => $prefs->updated_at?->toIso8601String(),
            ],
        ]);
    }

    /**
     * Get learning activity sessions for a specific student.
     */
    public function getLearningActivities($id): JsonResponse
    {
        /** @var User $teacher */
        $teacher = Auth::user();

        $student = $this->findTeacherStudent($teacher, $id);

        if (!$student) {
            return response()->json([
                'success' => false,
                'message' => 'Data siswa tidak ditemukan.',
            ], 404);
        }

        $sessions = GameSession::where('student_id', $student->user_id)->latest()->get();
        $totalSessions = $sessions->count();
        $completedGames = $sessions->where('score', '>', 0)->count();
        $avgScore = $totalSessions > 0 ? round($sessions->avg('score'), 1) : 0;

        return response()->json([
            'success' => true,
            'summary' => [
                'total_sessions' => $totalSessions,
                'completed_games' => $completedGames,
                'average_score' => $avgScore,
            ],
            'data' => $sessions->map(function ($s) {
                return [
                    'id' => $s->id,
                    'game_title' => $s->game?->title ?? 'Permainan Edukatif',
                    'score' => $s->score,
                    'duration_seconds' => $s->duration_seconds,
                    'created_at' => $s->created_at?->translatedFormat('d M Y, H:i') ?? '-',
                ];
            }),
        ]);
    }

    /**
     * Get notes for a student.
     */
    public function getNotes($id): JsonResponse
    {
        /** @var User $teacher */
        $teacher = Auth::user();

        $student = $this->findTeacherStudent($teacher, $id);

        if (!$student) {
            return response()->json([
                'success' => false,
                'message' => 'Data siswa tidak ditemukan.',
            ], 404);
        }

        $notes = $student->notes()->with('teacher:id,name')->get()->map(function ($n) {
            return [
                'id' => $n->id,
                'note' => $n->note,
                'teacher_name' => $n->teacher?->name ?? 'Guru Pendamping',
                'created_at' => $n->created_at?->translatedFormat('d M Y, H:i') ?? '-',
            ];
        });

        return response()->json([
            'success' => true,
            'count' => $notes->count(),
            'data' => $notes,
        ]);
    }

    /**
     * Store a new note for a student.
     */
    public function storeNote(Request $request, $id): JsonResponse
    {
        /** @var User $teacher */
        $teacher = Auth::user();

        $student = $this->findTeacherStudent($teacher, $id);

        if (!$student) {
            return response()->json([
                'success' => false,
                'message' => 'Data siswa tidak ditemukan.',
            ], 404);
        }

        $validated = $request->validate([
            'note' => 'required|string|min:3|max:2000',
        ], [
            'note.required' => 'Catatan guru tidak boleh kosong.',
            'note.min' => 'Catatan guru minimal 3 karakter.',
        ]);

        $note = TeacherNote::create([
            'student_id' => $student->id,
            'teacher_id' => $teacher->id,
            'note' => strip_tags(trim($validated['note'])),
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Catatan guru berhasil ditambahkan.',
            'data' => [
                'id' => $note->id,
                'note' => $note->note,
                'teacher_name' => $teacher->name,
                'created_at' => $note->created_at?->translatedFormat('d M Y, H:i') ?? '-',
            ],
        ], 201);
    }
}
