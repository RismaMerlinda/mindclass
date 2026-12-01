<?php

namespace App\Http\Controllers;

use App\Models\LearningMaterial;
use App\Models\LearningQuestion;
use App\Models\QuestionOption;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;

class LearningMaterialController extends Controller
{
    /**
     * List all learning materials owned by the authenticated teacher.
     */
    public function index(Request $request): JsonResponse
    {
        /** @var User $teacher */
        $teacher = Auth::user();

        $query = LearningMaterial::where('teacher_id', $teacher->id)
            ->withCount(['questions', 'games'])
            ->latest();

        if ($search = $request->input('search')) {
            $query->where(function ($q) use ($search) {
                $q->where('title', 'like', "%{$search}%")
                    ->orWhere('subject', 'like', "%{$search}%")
                    ->orWhere('topic', 'like', "%{$search}%");
            });
        }

        if ($subject = $request->input('subject')) {
            if ($subject !== 'all') {
                $query->where('subject', $subject);
            }
        }

        $materials = $query->get();

        return response()->json([
            'success' => true,
            'count' => $materials->count(),
            'data' => $materials,
        ]);
    }

    /**
     * Store a new learning material.
     */
    public function store(Request $request): JsonResponse
    {
        /** @var User $teacher */
        $teacher = Auth::user();

        $validated = $request->validate([
            'title' => 'required|string|min:3|max:150',
            'subject' => 'required|string|min:2|max:100',
            'topic' => 'nullable|string|max:150',
            'learning_objective' => 'nullable|string|max:1000',
            'grade_level' => 'nullable|string|max:100',
            'estimated_duration' => 'nullable|string|max:50',
            'description' => 'nullable|string|max:1000',
            'content' => 'nullable|string|max:10000',
        ], [
            'title.required' => 'Judul materi wajib diisi.',
            'subject.required' => 'Mata pelajaran wajib diisi.',
        ]);

        $material = LearningMaterial::create([
            'teacher_id' => $teacher->id,
            'title' => strip_tags(trim($validated['title'])),
            'subject' => strip_tags(trim($validated['subject'])),
            'topic' => isset($validated['topic']) ? strip_tags(trim($validated['topic'])) : null,
            'learning_objective' => isset($validated['learning_objective']) ? strip_tags(trim($validated['learning_objective'])) : null,
            'grade_level' => $validated['grade_level'] ?? 'Fase A (Inklusif)',
            'estimated_duration' => $validated['estimated_duration'] ?? '10 Menit',
            'description' => isset($validated['description']) ? strip_tags(trim($validated['description'])) : null,
            'content' => isset($validated['content']) ? strip_tags(trim($validated['content'])) : null,
            'status' => 'published',
        ]);

        return response()->json([
            'success' => true,
            'message' => "Materi pembelajaran [{$material->title}] berhasil dibuat.",
            'data' => $material,
        ], 201);
    }

    /**
     * Show material details with questions and options.
     */
    public function show($id): JsonResponse
    {
        /** @var User $teacher */
        $teacher = Auth::user();

        $material = LearningMaterial::where('teacher_id', $teacher->id)
            ->with(['questions.options', 'games'])
            ->find($id);

        if (!$material) {
            return response()->json([
                'success' => false,
                'message' => 'Materi pembelajaran tidak ditemukan atau bukan milik Anda.',
            ], 404);
        }

        return response()->json([
            'success' => true,
            'data' => $material,
        ]);
    }

    /**
     * Update material.
     */
    public function update(Request $request, $id): JsonResponse
    {
        /** @var User $teacher */
        $teacher = Auth::user();

        $material = LearningMaterial::where('teacher_id', $teacher->id)->find($id);

        if (!$material) {
            return response()->json([
                'success' => false,
                'message' => 'Materi tidak ditemukan.',
            ], 404);
        }

        $validated = $request->validate([
            'title' => 'required|string|min:3|max:150',
            'subject' => 'required|string|min:2|max:100',
            'topic' => 'nullable|string|max:150',
            'learning_objective' => 'nullable|string|max:1000',
            'grade_level' => 'nullable|string|max:100',
            'estimated_duration' => 'nullable|string|max:50',
            'description' => 'nullable|string|max:1000',
            'content' => 'nullable|string|max:10000',
            'status' => 'nullable|string|in:draft,published',
        ]);

        $material->update([
            'title' => strip_tags(trim($validated['title'])),
            'subject' => strip_tags(trim($validated['subject'])),
            'topic' => isset($validated['topic']) ? strip_tags(trim($validated['topic'])) : $material->topic,
            'learning_objective' => isset($validated['learning_objective']) ? strip_tags(trim($validated['learning_objective'])) : $material->learning_objective,
            'grade_level' => $validated['grade_level'] ?? $material->grade_level,
            'estimated_duration' => $validated['estimated_duration'] ?? $material->estimated_duration,
            'description' => isset($validated['description']) ? strip_tags(trim($validated['description'])) : $material->description,
            'content' => isset($validated['content']) ? strip_tags(trim($validated['content'])) : $material->content,
            'status' => $validated['status'] ?? $material->status,
        ]);

        return response()->json([
            'success' => true,
            'message' => "Materi [{$material->title}] berhasil diperbarui.",
            'data' => $material,
        ]);
    }

    /**
     * Delete material.
     */
    public function destroy($id): JsonResponse
    {
        /** @var User $teacher */
        $teacher = Auth::user();

        $material = LearningMaterial::where('teacher_id', $teacher->id)->find($id);

        if (!$material) {
            return response()->json([
                'success' => false,
                'message' => 'Materi tidak ditemukan.',
            ], 404);
        }

        $title = $material->title;
        $material->delete();

        return response()->json([
            'success' => true,
            'message' => "Materi [{$title}] berhasil dihapus.",
        ]);
    }

    /**
     * Add question to material with options.
     */
    public function storeQuestion(Request $request, $materialId): JsonResponse
    {
        /** @var User $teacher */
        $teacher = Auth::user();

        $material = LearningMaterial::where('teacher_id', $teacher->id)->find($materialId);

        if (!$material) {
            return response()->json([
                'success' => false,
                'message' => 'Materi pembelajaran tidak ditemukan.',
            ], 404);
        }

        $validated = $request->validate([
            'question_text' => 'required|string|min:2',
            'question_image' => 'nullable|string',
            'audio_instruction' => 'nullable|string',
            'question_order' => 'nullable|integer',
            'feedback_correct' => 'nullable|string',
            'feedback_incorrect' => 'nullable|string',
            'options' => 'required|array|min:2',
            'options.*.option_text' => 'required|string',
            'options.*.is_correct' => 'required|boolean',
            'options.*.option_image' => 'nullable|string',
        ], [
            'question_text.required' => 'Pertanyaan wajib diisi.',
            'options.required' => 'Pilihan jawaban wajib diisi (minimal 2 pilihan).',
            'options.min' => 'Minimal sediakan 2 pilihan jawaban.',
        ]);

        $question = DB::transaction(function () use ($material, $validated) {
            $order = $validated['question_order'] ?? ($material->questions()->count() + 1);

            $q = LearningQuestion::create([
                'learning_material_id' => $material->id,
                'question_text' => strip_tags(trim($validated['question_text'])),
                'question_image' => $validated['question_image'] ?? null,
                'audio_instruction' => $validated['audio_instruction'] ?? null,
                'question_order' => $order,
                'feedback_correct' => $validated['feedback_correct'] ?? 'Bagus sekali! Jawabanmu tepat.',
                'feedback_incorrect' => $validated['feedback_incorrect'] ?? 'Yuk coba lagi, kamu pasti bisa!',
            ]);

            foreach ($validated['options'] as $idx => $opt) {
                QuestionOption::create([
                    'question_id' => $q->id,
                    'option_text' => strip_tags(trim($opt['option_text'])),
                    'option_image' => $opt['option_image'] ?? null,
                    'is_correct' => (bool) $opt['is_correct'],
                    'option_order' => $idx + 1,
                ]);
            }

            return $q->load('options');
        });

        return response()->json([
            'success' => true,
            'message' => 'Pertanyaan berhasil ditambahkan ke materi.',
            'data' => $question,
        ], 201);
    }

    /**
     * Update question and its options.
     */
    public function updateQuestion(Request $request, $questionId): JsonResponse
    {
        /** @var User $teacher */
        $teacher = Auth::user();

        $question = LearningQuestion::whereHas('material', function ($q) use ($teacher) {
            $q->where('teacher_id', $teacher->id);
        })->find($questionId);

        if (!$question) {
            return response()->json([
                'success' => false,
                'message' => 'Pertanyaan tidak ditemukan atau bukan milik Anda.',
            ], 404);
        }

        $validated = $request->validate([
            'question_text' => 'required|string|min:2',
            'question_image' => 'nullable|string',
            'audio_instruction' => 'nullable|string',
            'feedback_correct' => 'nullable|string',
            'feedback_incorrect' => 'nullable|string',
            'options' => 'nullable|array|min:2',
            'options.*.option_text' => 'required_with:options|string',
            'options.*.is_correct' => 'required_with:options|boolean',
        ]);

        DB::transaction(function () use ($question, $validated) {
            $question->update([
                'question_text' => strip_tags(trim($validated['question_text'])),
                'question_image' => $validated['question_image'] ?? $question->question_image,
                'audio_instruction' => $validated['audio_instruction'] ?? $question->audio_instruction,
                'feedback_correct' => $validated['feedback_correct'] ?? $question->feedback_correct,
                'feedback_incorrect' => $validated['feedback_incorrect'] ?? $question->feedback_incorrect,
            ]);

            if (!empty($validated['options'])) {
                $question->options()->delete();
                foreach ($validated['options'] as $idx => $opt) {
                    QuestionOption::create([
                        'question_id' => $question->id,
                        'option_text' => strip_tags(trim($opt['option_text'])),
                        'option_image' => $opt['option_image'] ?? null,
                        'is_correct' => (bool) $opt['is_correct'],
                        'option_order' => $idx + 1,
                    ]);
                }
            }
        });

        return response()->json([
            'success' => true,
            'message' => 'Pertanyaan berhasil diperbarui.',
            'data' => $question->load('options'),
        ]);
    }

    /**
     * Delete question.
     */
    public function destroyQuestion($questionId): JsonResponse
    {
        /** @var User $teacher */
        $teacher = Auth::user();

        $question = LearningQuestion::whereHas('material', function ($q) use ($teacher) {
            $q->where('teacher_id', $teacher->id);
        })->find($questionId);

        if (!$question) {
            return response()->json([
                'success' => false,
                'message' => 'Pertanyaan tidak ditemukan.',
            ], 404);
        }

        $question->delete();

        return response()->json([
            'success' => true,
            'message' => 'Pertanyaan berhasil dihapus.',
        ]);
    }
}
