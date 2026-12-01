<?php

namespace App\Http\Controllers;

use App\Models\GameSession;
use App\Models\GeneratedGame;
use App\Models\LearningMaterial;
use App\Models\User;
use Carbon\Carbon;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class TeacherDashboardController extends Controller
{
    /**
     * Helper to get student IDs under this teacher.
     */
    protected function getTeacherStudentQuery(User $teacher)
    {
        return User::where('role', 'student')
            ->where(function ($q) use ($teacher) {
                $q->where('teacher_id', $teacher->id);
                if ($teacher->school_id) {
                    $q->orWhere('school_id', $teacher->school_id);
                }
            });
    }

    /**
     * Dashboard Overview & Aggregate Counters from MySQL.
     */
    public function overview(Request $request): JsonResponse
    {
        /** @var User $teacher */
        $teacher = Auth::user();

        // 1. Total Students
        $studentsQuery = $this->getTeacherStudentQuery($teacher);
        $totalStudents = $studentsQuery->count();
        $studentIds = $studentsQuery->pluck('id');

        // 2. Learning Materials
        $totalMaterials = LearningMaterial::where('teacher_id', $teacher->id)->count();

        // 3. Generated Games
        $totalGames = GeneratedGame::where('teacher_id', $teacher->id)->count();

        // 4. Learning Activities (Game Sessions)
        $totalActivities = GameSession::whereIn('student_id', $studentIds)->count();

        return response()->json([
            'success' => true,
            'data' => [
                'teacher' => [
                    'id' => $teacher->id,
                    'name' => $teacher->name,
                    'email' => $teacher->email,
                    'role' => $teacher->role,
                    'school_name' => $teacher->school?->name ?? 'Sekolah Inklusi',
                    'profile_photo_url' => $teacher->profile_photo_url,
                ],
                'stats' => [
                    'total_students' => $totalStudents,
                    'total_materials' => $totalMaterials,
                    'total_games' => $totalGames,
                    'total_activities' => $totalActivities,
                ],
            ],
        ]);
    }

    /**
     * Learning Activity Trend for the last 7 days.
     */
    public function activity(Request $request): JsonResponse
    {
        /** @var User $teacher */
        $teacher = Auth::user();
        $studentIds = $this->getTeacherStudentQuery($teacher)->pluck('id');

        $trend = [];
        $totalSessions7Days = 0;

        // Indonesian day names mapping
        $dayNames = [
            'Mon' => 'Sen',
            'Tue' => 'Sel',
            'Wed' => 'Rab',
            'Thu' => 'Kam',
            'Fri' => 'Jum',
            'Sat' => 'Sab',
            'Sun' => 'Min',
        ];

        // Past 7 days (from 6 days ago up to today)
        for ($i = 6; $i >= 0; $i--) {
            $date = Carbon::today()->subDays($i);
            $dateString = $date->toDateString();
            $dayEnglish = $date->format('D');
            $dayIndo = $dayNames[$dayEnglish] ?? $dayEnglish;
            $formattedLabel = $dayIndo . ', ' . $date->format('d M');

            $count = GameSession::whereIn('student_id', $studentIds)
                ->whereDate('created_at', $dateString)
                ->count();

            $totalSessions7Days += $count;

            $trend[] = [
                'date' => $dateString,
                'label' => $formattedLabel,
                'short_label' => $dayIndo,
                'count' => $count,
            ];
        }

        return response()->json([
            'success' => true,
            'data' => [
                'has_activity' => $totalSessions7Days > 0,
                'total_sessions_7_days' => $totalSessions7Days,
                'trend' => $trend,
                'period' => '7 Hari Terakhir',
            ],
        ]);
    }

    /**
     * Recent Students list.
     */
    public function recentStudents(Request $request): JsonResponse
    {
        /** @var User $teacher */
        $teacher = Auth::user();

        $students = $this->getTeacherStudentQuery($teacher)
            ->latest()
            ->take(5)
            ->get()
            ->map(function ($s) {
                return [
                    'id' => $s->id,
                    'name' => $s->name,
                    'email' => $s->email,
                    'avatar' => $s->profile_photo_url,
                    'status' => 'Aktif',
                    'created_at' => $s->created_at?->toIso8601String(),
                    'created_date_formatted' => $s->created_at?->translatedFormat('d M Y') ?? '-',
                ];
            });

        return response()->json([
            'success' => true,
            'count' => $students->count(),
            'data' => $students,
        ]);
    }

    /**
     * Recent Learning Materials list.
     */
    public function recentMaterials(Request $request): JsonResponse
    {
        /** @var User $teacher */
        $teacher = Auth::user();

        $materials = LearningMaterial::where('teacher_id', $teacher->id)
            ->latest()
            ->take(5)
            ->get()
            ->map(function ($m) {
                return [
                    'id' => $m->id,
                    'title' => $m->title,
                    'subject' => $m->subject,
                    'status' => $m->status === 'published' ? 'Aktif' : 'Draft',
                    'created_at' => $m->created_at?->toIso8601String(),
                    'created_date_formatted' => $m->created_at?->translatedFormat('d M Y') ?? '-',
                ];
            });

        return response()->json([
            'success' => true,
            'count' => $materials->count(),
            'data' => $materials,
        ]);
    }

    /**
     * Get all learning materials for teacher.
     */
    public function materials(Request $request): JsonResponse
    {
        /** @var User $teacher */
        $teacher = Auth::user();

        $materials = LearningMaterial::where('teacher_id', $teacher->id)
            ->latest()
            ->get();

        return response()->json([
            'success' => true,
            'count' => $materials->count(),
            'data' => $materials,
        ]);
    }

    /**
     * Store a new learning material (used by Quick Action "Create Learning Material").
     */
    public function storeMaterial(Request $request): JsonResponse
    {
        /** @var User $teacher */
        $teacher = Auth::user();

        $validated = $request->validate([
            'title' => 'required|string|min:3|max:150',
            'subject' => 'required|string|min:2|max:100',
            'grade_level' => 'nullable|string|max:100',
            'description' => 'nullable|string|max:1000',
            'content' => 'nullable|string|max:10000',
        ], [
            'title.required' => 'Judul materi wajib diisi.',
            'title.min' => 'Judul materi minimal 3 karakter.',
            'subject.required' => 'Mata pelajaran wajib dipilih/diisi.',
        ]);

        $material = LearningMaterial::create([
            'teacher_id' => $teacher->id,
            'title' => strip_tags(trim($validated['title'])),
            'subject' => strip_tags(trim($validated['subject'])),
            'grade_level' => isset($validated['grade_level']) ? strip_tags(trim($validated['grade_level'])) : null,
            'description' => isset($validated['description']) ? strip_tags(trim($validated['description'])) : null,
            'content' => isset($validated['content']) ? strip_tags(trim($validated['content'])) : null,
            'status' => 'published',
        ]);

        return response()->json([
            'success' => true,
            'message' => "Materi pembelajaran [{$material->title}] berhasil dibuat dan disimpan di MySQL.",
            'data' => $material,
        ], 201);
    }
}
