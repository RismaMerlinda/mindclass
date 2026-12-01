<?php

namespace App\Http\Controllers;

use App\Models\GameAssignment;
use App\Models\GameTemplate;
use App\Models\GameVariant;
use App\Models\GeneratedGame;
use App\Models\LearningMaterial;
use App\Models\LearningQuestion;
use App\Models\QuestionOption;
use App\Models\Student;
use App\Models\User;
use App\Services\AdaptiveGameGeneratorService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;

class AdaptiveGameController extends Controller
{
    protected AdaptiveGameGeneratorService $generatorService;

    public function __construct(AdaptiveGameGeneratorService $generatorService)
    {
        $this->generatorService = $generatorService;
    }

    /**
     * List all generated games owned by the authenticated teacher.
     */
    public function index(Request $request): JsonResponse
    {
        /** @var User $teacher */
        $teacher = Auth::user();

        $query = GeneratedGame::where('teacher_id', $teacher->id)
            ->with(['template', 'material.questions', 'variants', 'assignments.student.user'])
            ->latest();

        if ($search = $request->input('search')) {
            $query->where(function ($q) use ($search) {
                $q->where('title', 'like', "%{$search}%")
                    ->orWhereHas('material', function ($mq) use ($search) {
                        $mq->where('subject', 'like', "%{$search}%")
                            ->orWhere('topic', 'like', "%{$search}%");
                    });
            });
        }

        if ($subject = $request->input('subject')) {
            if ($subject !== 'all') {
                $query->whereHas('material', function ($mq) use ($subject) {
                    $mq->where('subject', $subject);
                });
            }
        }

        if ($status = $request->input('status')) {
            if (in_array($status, ['draft', 'published'])) {
                $query->where('status', $status);
            }
        }

        $games = $query->get()->map(function ($g) {
            $questionsCount = $g->material?->questions?->count() ?? 0;
            $variantsCount = $g->variants->count();
            $assignedCount = $g->assignments->count();

            return [
                'id' => $g->id,
                'title' => $g->title,
                'description' => $g->description,
                'subject' => $g->material?->subject ?? 'Tematik',
                'topic' => $g->material?->topic ?? $g->material?->title ?? '-',
                'grade_level' => $g->material?->grade_level ?? 'Fase A',
                'game_template_id' => $g->game_template_id,
                'template_name' => $g->template?->name ?? ucwords(str_replace('_', ' ', $g->game_template ?? 'Multiple Choice')),
                'template_type' => $g->template?->template_type ?? $g->game_template ?? 'multiple_choice',
                'questions_count' => $questionsCount,
                'variants_count' => $variantsCount,
                'access_methods' => $g->access_methods ?? [],
                'assigned_students_count' => $assignedCount,
                'status' => $g->status,
                'created_at' => $g->created_at?->translatedFormat('d M Y') ?? '-',
                'published_at' => $g->published_at?->translatedFormat('d M Y') ?? null,
            ];
        });

        return response()->json([
            'success' => true,
            'count' => $games->count(),
            'data' => $games,
        ]);
    }

    /**
     * Create game with wizard payload: Material + Questions + Template + Access Methods + Optional Assignments.
     */
    public function store(Request $request): JsonResponse
    {
        /** @var User $teacher */
        $teacher = Auth::user();

        $validated = $request->validate([
            'title' => 'required|string|min:3|max:150',
            'description' => 'nullable|string|max:1000',
            'game_template_id' => 'required', // can be id or template_type string
            'status' => 'nullable|string|in:draft,published',

            // Material Information
            'material_id' => 'nullable|exists:learning_materials,id',
            'material' => 'nullable|array',
            'material.title' => 'required_without:material_id|string|max:150',
            'material.subject' => 'required_without:material_id|string|max:100',
            'material.topic' => 'nullable|string|max:150',
            'material.learning_objective' => 'nullable|string|max:1000',
            'material.grade_level' => 'nullable|string|max:100',
            'material.estimated_duration' => 'nullable|string|max:50',

            // Questions (Minimum 3 required per specification)
            'questions' => 'required|array|min:3',
            'questions.*.question_text' => 'required|string|min:2',
            'questions.*.question_image' => 'nullable|string',
            'questions.*.audio_instruction' => 'nullable|string',
            'questions.*.options' => 'required|array|min:2',
            'questions.*.options.*.option_text' => 'required|string',
            'questions.*.options.*.is_correct' => 'required|boolean',

            // Access Methods (At least 1 required)
            'access_methods' => 'required|array|min:1',
            'access_methods.*' => 'string|in:standard_touch,large_button_touch,one_hand_interaction,hand_gesture_recognition,audio_instruction',

            // Selected Students (Optional)
            'student_ids' => 'nullable|array',
            'student_ids.*' => 'exists:students,id',
        ], [
            'title.required' => 'Judul permainan edukatif wajib diisi.',
            'questions.required' => 'Pertanyaan wajib ditambahkan.',
            'questions.min' => 'Sediakan minimal 3 pertanyaan untuk satu permainan adaptif.',
            'access_methods.required' => 'Pilih minimal satu metode akses pembelajaran.',
        ]);

        $created = DB::transaction(function () use ($teacher, $validated, $request) {
            // 1. Resolve Game Template
            $template = null;
            if (is_numeric($validated['game_template_id'])) {
                $template = GameTemplate::find($validated['game_template_id']);
            }
            if (!$template) {
                $template = GameTemplate::where('template_type', $validated['game_template_id'])->first();
            }
            if (!$template) {
                $template = GameTemplate::first();
            }

            // 2. Resolve or Create Learning Material
            $material = null;
            if (!empty($validated['material_id'])) {
                $material = LearningMaterial::where('teacher_id', $teacher->id)->find($validated['material_id']);
            }

            if (!$material && !empty($validated['material'])) {
                $mInput = $validated['material'];
                $material = LearningMaterial::create([
                    'teacher_id' => $teacher->id,
                    'title' => strip_tags(trim($mInput['title'])),
                    'subject' => strip_tags(trim($mInput['subject'])),
                    'topic' => isset($mInput['topic']) ? strip_tags(trim($mInput['topic'])) : null,
                    'learning_objective' => isset($mInput['learning_objective']) ? strip_tags(trim($mInput['learning_objective'])) : null,
                    'grade_level' => $mInput['grade_level'] ?? 'Fase A (Inklusif)',
                    'estimated_duration' => $mInput['estimated_duration'] ?? '10 Menit',
                    'status' => 'published',
                ]);
            }

            if (!$material) {
                $material = LearningMaterial::create([
                    'teacher_id' => $teacher->id,
                    'title' => strip_tags(trim($validated['title'])),
                    'subject' => 'Tematik Inklusif',
                    'topic' => 'Stimulus Adaptif',
                    'grade_level' => 'Fase A (Inklusif)',
                    'status' => 'published',
                ]);
            }

            // 3. Save Questions & Options to Material
            // If new questions passed, replace or append
            if (!empty($validated['questions'])) {
                // Delete old questions if replacing on a fresh game creation
                $material->questions()->delete();

                foreach ($validated['questions'] as $qIdx => $qData) {
                    $question = LearningQuestion::create([
                        'learning_material_id' => $material->id,
                        'question_text' => strip_tags(trim($qData['question_text'])),
                        'question_image' => $qData['question_image'] ?? null,
                        'audio_instruction' => $qData['audio_instruction'] ?? null,
                        'question_order' => $qIdx + 1,
                        'feedback_correct' => $qData['feedback_correct'] ?? 'Hebat! Pilihanmu tepat.',
                        'feedback_incorrect' => $qData['feedback_incorrect'] ?? 'Yuk coba lagi, kamu pasti bisa!',
                    ]);

                    foreach ($qData['options'] as $oIdx => $opt) {
                        QuestionOption::create([
                            'question_id' => $question->id,
                            'option_text' => strip_tags(trim($opt['option_text'])),
                            'option_image' => $opt['option_image'] ?? null,
                            'is_correct' => (bool) $opt['is_correct'],
                            'option_order' => $oIdx + 1,
                        ]);
                    }
                }
            }

            // 4. Create Generated Game
            $status = $validated['status'] ?? 'published';
            $game = GeneratedGame::create([
                'teacher_id' => $teacher->id,
                'learning_material_id' => $material->id,
                'game_template_id' => $template->id,
                'title' => strip_tags(trim($validated['title'])),
                'description' => isset($validated['description']) ? strip_tags(trim($validated['description'])) : null,
                'game_template' => $template->template_type,
                'access_methods' => $validated['access_methods'],
                'status' => $status,
                'published_at' => $status === 'published' ? now() : null,
            ]);

            // 5. Generate Adaptive Game Variants using the Service
            $variants = $this->generatorService->generateVariants($game, $validated['access_methods']);

            // 6. Assign to selected students if provided
            if (!empty($validated['student_ids'])) {
                $students = Student::where('teacher_id', $teacher->id)
                    ->whereIn('id', $validated['student_ids'])
                    ->with('accessPreferences')
                    ->get();

                foreach ($students as $st) {
                    $prefMethod = $st->accessPreferences?->primary_access_method ?? 'standard_touch';
                    
                    // Match with generated variant or fallback to first variant
                    $matchedVariant = collect($variants)->firstWhere('access_method', $prefMethod)
                        ?? collect($variants)->first();

                    GameAssignment::updateOrCreate(
                        [
                            'generated_game_id' => $game->id,
                            'student_id' => $st->id,
                        ],
                        [
                            'game_variant_id' => $matchedVariant?->id,
                            'assigned_by' => $teacher->id,
                            'status' => 'assigned',
                            'assigned_at' => now(),
                        ]
                    );
                }
            }

            return $game->load(['template', 'material.questions.options', 'variants', 'assignments.student.user']);
        });

        return response()->json([
            'success' => true,
            'message' => "Permainan adaptif [{$created->title}] berhasil digenerate dengan " . count($created->variants) . " variasi akses pembelajaran.",
            'data' => $created,
        ], 201);
    }

    /**
     * Show game with all questions, variants, and assignments.
     */
    public function show($id): JsonResponse
    {
        /** @var User $teacher */
        $teacher = Auth::user();

        $game = GeneratedGame::where('teacher_id', $teacher->id)
            ->with(['template', 'material.questions.options', 'variants', 'assignments.student.user', 'assignments.variant'])
            ->find($id);

        if (!$game) {
            return response()->json([
                'success' => false,
                'message' => 'Permainan adaptif tidak ditemukan atau bukan milik Anda.',
            ], 404);
        }

        return response()->json([
            'success' => true,
            'data' => $game,
        ]);
    }

    /**
     * Update game details.
     */
    public function update(Request $request, $id): JsonResponse
    {
        /** @var User $teacher */
        $teacher = Auth::user();

        $game = GeneratedGame::where('teacher_id', $teacher->id)->find($id);

        if (!$game) {
            return response()->json([
                'success' => false,
                'message' => 'Permainan tidak ditemukan.',
            ], 404);
        }

        $validated = $request->validate([
            'title' => 'required|string|min:3|max:150',
            'description' => 'nullable|string|max:1000',
            'status' => 'nullable|string|in:draft,published',
        ]);

        $status = $validated['status'] ?? $game->status;
        $publishedAt = $game->published_at;
        if ($status === 'published' && !$publishedAt) {
            $publishedAt = now();
        }

        $game->update([
            'title' => strip_tags(trim($validated['title'])),
            'description' => isset($validated['description']) ? strip_tags(trim($validated['description'])) : $game->description,
            'status' => $status,
            'published_at' => $publishedAt,
        ]);

        return response()->json([
            'success' => true,
            'message' => "Permainan [{$game->title}] berhasil diperbarui.",
            'data' => $game->load(['template', 'variants', 'assignments']),
        ]);
    }

    /**
     * Delete game.
     */
    public function destroy($id): JsonResponse
    {
        /** @var User $teacher */
        $teacher = Auth::user();

        $game = GeneratedGame::where('teacher_id', $teacher->id)->find($id);

        if (!$game) {
            return response()->json([
                'success' => false,
                'message' => 'Permainan tidak ditemukan.',
            ], 404);
        }

        $title = $game->title;
        $game->delete();

        return response()->json([
            'success' => true,
            'message' => "Permainan [{$title}] berhasil dihapus.",
        ]);
    }

    /**
     * Generate or regenerate variants for a game.
     */
    public function generateVariants(Request $request, $id): JsonResponse
    {
        /** @var User $teacher */
        $teacher = Auth::user();

        $game = GeneratedGame::where('teacher_id', $teacher->id)->find($id);

        if (!$game) {
            return response()->json([
                'success' => false,
                'message' => 'Permainan tidak ditemukan.',
            ], 404);
        }

        $validated = $request->validate([
            'access_methods' => 'required|array|min:1',
            'access_methods.*' => 'string|in:standard_touch,large_button_touch,one_hand_interaction,hand_gesture_recognition,audio_instruction',
        ]);

        $variants = $this->generatorService->generateVariants($game, $validated['access_methods']);

        return response()->json([
            'success' => true,
            'message' => "Berhasil menghasilkan " . count($variants) . " variasi akses adaptif untuk game [{$game->title}].",
            'data' => $variants,
        ]);
    }

    /**
     * Get variants for a game.
     */
    public function getVariants($id): JsonResponse
    {
        /** @var User $teacher */
        $teacher = Auth::user();

        $game = GeneratedGame::where('teacher_id', $teacher->id)->with('variants')->find($id);

        if (!$game) {
            return response()->json([
                'success' => false,
                'message' => 'Permainan tidak ditemukan.',
            ], 404);
        }

        return response()->json([
            'success' => true,
            'count' => $game->variants->count(),
            'data' => $game->variants,
        ]);
    }

    /**
     * Publish game.
     */
    public function publish($id): JsonResponse
    {
        /** @var User $teacher */
        $teacher = Auth::user();

        $game = GeneratedGame::where('teacher_id', $teacher->id)->find($id);

        if (!$game) {
            return response()->json([
                'success' => false,
                'message' => 'Permainan tidak ditemukan.',
            ], 404);
        }

        $game->update([
            'status' => 'published',
            'published_at' => now(),
        ]);

        return response()->json([
            'success' => true,
            'message' => "Permainan [{$game->title}] berhasil dipublikasikan dan siap ditugaskan ke siswa.",
            'data' => $game,
        ]);
    }

    /**
     * Assign game to students.
     */
    public function assign(Request $request, $id): JsonResponse
    {
        /** @var User $teacher */
        $teacher = Auth::user();

        $game = GeneratedGame::where('teacher_id', $teacher->id)->with('variants')->find($id);

        if (!$game) {
            return response()->json([
                'success' => false,
                'message' => 'Permainan tidak ditemukan.',
            ], 404);
        }

        $validated = $request->validate([
            'student_ids' => 'required|array|min:1',
            'student_ids.*' => 'exists:students,id',
        ], [
            'student_ids.required' => 'Pilih minimal satu siswa untuk penugasan.',
        ]);

        $students = Student::where('teacher_id', $teacher->id)
            ->whereIn('id', $validated['student_ids'])
            ->with('accessPreferences')
            ->get();

        $assignedList = [];

        DB::transaction(function () use ($game, $students, $teacher, &$assignedList) {
            // Auto publish if still draft
            if ($game->status === 'draft') {
                $game->update(['status' => 'published', 'published_at' => now()]);
            }

            foreach ($students as $st) {
                $prefMethod = $st->accessPreferences?->primary_access_method ?? 'standard_touch';
                
                // Match with variant
                $matchedVariant = $game->variants->firstWhere('access_method', $prefMethod)
                    ?? $game->variants->first();

                $assignment = GameAssignment::updateOrCreate(
                    [
                        'generated_game_id' => $game->id,
                        'student_id' => $st->id,
                    ],
                    [
                        'game_variant_id' => $matchedVariant?->id,
                        'assigned_by' => $teacher->id,
                        'status' => 'assigned',
                        'assigned_at' => now(),
                    ]
                );

                $assignedList[] = $assignment->load(['student.user', 'variant']);
            }
        });

        return response()->json([
            'success' => true,
            'message' => "Permainan [{$game->title}] berhasil ditugaskan ke " . count($assignedList) . " siswa binaan.",
            'data' => $assignedList,
        ]);
    }

    /**
     * Get assignments for a game.
     */
    public function getAssignments($id): JsonResponse
    {
        /** @var User $teacher */
        $teacher = Auth::user();

        $game = GeneratedGame::where('teacher_id', $teacher->id)->find($id);

        if (!$game) {
            return response()->json([
                'success' => false,
                'message' => 'Permainan tidak ditemukan.',
            ], 404);
        }

        $assignments = GameAssignment::where('generated_game_id', $game->id)
            ->with(['student.user', 'variant'])
            ->latest()
            ->get()
            ->map(function ($a) {
                return [
                    'id' => $a->id,
                    'student_id' => $a->student_id,
                    'student_name' => $a->student?->user?->name ?? 'Siswa',
                    'student_code' => $a->student?->student_code ?? '-',
                    'variant_id' => $a->game_variant_id,
                    'access_method' => $a->variant?->access_method ?? 'standard_touch',
                    'status' => $a->status,
                    'score' => $a->score,
                    'assigned_at' => $a->assigned_at?->translatedFormat('d M Y, H:i') ?? '-',
                    'completed_at' => $a->completed_at?->translatedFormat('d M Y, H:i') ?? null,
                ];
            });

        return response()->json([
            'success' => true,
            'count' => $assignments->count(),
            'data' => $assignments,
        ]);
    }
}
