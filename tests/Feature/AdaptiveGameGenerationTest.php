<?php

namespace Tests\Feature;

use App\Models\GameAssignment;
use App\Models\GameTemplate;
use App\Models\GameVariant;
use App\Models\GeneratedGame;
use App\Models\LearningMaterial;
use App\Models\LearningQuestion;
use App\Models\QuestionOption;
use App\Models\School;
use App\Models\Student;
use App\Models\StudentAccessPreference;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class AdaptiveGameGenerationTest extends TestCase
{
    use RefreshDatabase;

    protected User $teacher;
    protected School $school;

    protected function setUp(): void
    {
        parent::setUp();

        $this->school = School::create(['name' => 'SLB Pembina Inklusi']);
        $this->teacher = User::factory()->create([
            'role' => 'teacher',
            'school_id' => $this->school->id,
        ]);

        // Seed templates if not seeded
        $templates = [
            ['name' => 'Number Matching', 'template_type' => 'number_matching', 'description' => 'Mencocokkan angka'],
            ['name' => 'Image Matching', 'template_type' => 'image_matching', 'description' => 'Mencocokkan gambar'],
            ['name' => 'Multiple Choice', 'template_type' => 'multiple_choice', 'description' => 'Pilihan ganda'],
            ['name' => 'Number Recognition', 'template_type' => 'number_recognition', 'description' => 'Mengenal angka'],
            ['name' => 'Object Sorting', 'template_type' => 'object_sorting', 'description' => 'Mengelompokkan objek'],
        ];
        foreach ($templates as $t) {
            GameTemplate::updateOrCreate(['template_type' => $t['template_type']], $t);
        }
    }

    public function test_teacher_can_fetch_game_templates(): void
    {
        $this->actingAs($this->teacher);

        $response = $this->getJson('/api/teacher/game-templates');

        $response->assertStatus(200)
            ->assertJson([
                'success' => true,
                'count' => 5,
            ]);
    }

    public function test_teacher_can_create_learning_material_and_questions(): void
    {
        $this->actingAs($this->teacher);

        // 1. Create material
        $matRes = $this->postJson('/api/teacher/learning-materials', [
            'title' => 'Mengenal Buah & Sayuran Inklusif',
            'subject' => 'Tematik IPA',
            'topic' => 'Klasifikasi Makanan Sehat',
            'learning_objective' => 'Siswa dapat membedakan buah dan sayur melalui stimulus visual.',
            'grade_level' => 'Fase A / Kelas 1',
            'estimated_duration' => '10 Menit',
            'description' => 'Materi pengenalan buah dan sayuran untuk anak dengan Cerebral Palsy.',
        ]);

        $matRes->assertStatus(201)
            ->assertJson(['success' => true]);

        $materialId = $matRes->json('data.id');

        // 2. Add question to material
        $qRes = $this->postJson("/api/teacher/learning-materials/{$materialId}/questions", [
            'question_text' => 'Manakah di bawah ini yang merupakan buah berwarna merah?',
            'audio_instruction' => 'Pilihlah gambar buah apel berwarna merah.',
            'options' => [
                ['option_text' => 'Apel Merah', 'is_correct' => true],
                ['option_text' => 'Bayam Hijau', 'is_correct' => false],
                ['option_text' => 'Wortel Oranye', 'is_correct' => false],
            ],
        ]);

        $qRes->assertStatus(201)
            ->assertJson(['success' => true]);

        $this->assertDatabaseHas('learning_questions', [
            'learning_material_id' => $materialId,
            'question_text' => 'Manakah di bawah ini yang merupakan buah berwarna merah?',
        ]);
        $this->assertDatabaseHas('question_options', [
            'option_text' => 'Apel Merah',
            'is_correct' => true,
        ]);
    }

    public function test_adaptive_game_generation_produces_multiple_variants_from_one_material(): void
    {
        $this->actingAs($this->teacher);

        // Setup student with Large Button Touch primary preference
        $studentUser = User::factory()->create(['role' => 'student', 'teacher_id' => $this->teacher->id]);
        $student = Student::create([
            'user_id' => $studentUser->id,
            'teacher_id' => $this->teacher->id,
            'student_code' => 'STD-TEST-01',
            'status' => 'active',
        ]);
        StudentAccessPreference::create([
            'student_id' => $student->id,
            'standard_touch' => true,
            'large_button_touch' => true,
            'one_hand_interaction' => true,
            'hand_gesture_recognition' => false,
            'audio_instruction' => true,
            'primary_access_method' => 'large_button_touch',
        ]);

        // Generate game with minimum 3 questions
        $payload = [
            'title' => 'Mengenal Angka 1-10 Adaptif',
            'description' => 'Game mencocokkan dan mengenal angka dengan beragam variasi akses.',
            'game_template_id' => 'multiple_choice',
            'material' => [
                'title' => 'Matematika Angka Dasar',
                'subject' => 'Matematika',
                'topic' => 'Bilangan 1-10',
                'learning_objective' => 'Siswa mengenali simbol angka 1 sampai 10.',
                'grade_level' => 'Fase A',
            ],
            'questions' => [
                [
                    'question_text' => 'Berapa jumlah apel berikut: 🍎🍎🍎 ?',
                    'audio_instruction' => 'Hitung jumlah apel merah.',
                    'options' => [
                        ['option_text' => '2', 'is_correct' => false],
                        ['option_text' => '3', 'is_correct' => true],
                        ['option_text' => '4', 'is_correct' => false],
                    ],
                ],
                [
                    'question_text' => 'Pilih simbol angka lima:',
                    'audio_instruction' => 'Pilih angka lima.',
                    'options' => [
                        ['option_text' => '5', 'is_correct' => true],
                        ['option_text' => '6', 'is_correct' => false],
                        ['option_text' => '3', 'is_correct' => false],
                    ],
                ],
                [
                    'question_text' => 'Manakah yang nilainya paling besar?',
                    'audio_instruction' => 'Pilih angka terbesar.',
                    'options' => [
                        ['option_text' => '1', 'is_correct' => false],
                        ['option_text' => '8', 'is_correct' => true],
                        ['option_text' => '4', 'is_correct' => false],
                    ],
                ],
            ],
            // 4 Adaptive Access Methods Selected
            'access_methods' => [
                'standard_touch',
                'large_button_touch',
                'one_hand_interaction',
                'audio_instruction',
            ],
            'student_ids' => [$student->id],
            'status' => 'published',
        ];

        $response = $this->postJson('/api/teacher/games', $payload);

        $response->assertStatus(201)
            ->assertJson([
                'success' => true,
                'data' => [
                    'title' => 'Mengenal Angka 1-10 Adaptif',
                    'status' => 'published',
                ],
            ]);

        $gameId = $response->json('data.id');

        // Verify 4 variants were generated in MySQL
        $this->assertEquals(4, GameVariant::where('generated_game_id', $gameId)->count());

        // Verify configuration differences
        $standardVariant = GameVariant::where('generated_game_id', $gameId)
            ->where('access_method', 'standard_touch')
            ->first();
        $largeVariant = GameVariant::where('generated_game_id', $gameId)
            ->where('access_method', 'large_button_touch')
            ->first();
        $oneHandVariant = GameVariant::where('generated_game_id', $gameId)
            ->where('access_method', 'one_hand_interaction')
            ->first();
        $audioVariant = GameVariant::where('generated_game_id', $gameId)
            ->where('access_method', 'audio_instruction')
            ->first();

        // Standard: 52px target
        $this->assertEquals('standard', $standardVariant->configuration['button_size']);
        $this->assertEquals(52, $standardVariant->configuration['target_touch_area_px']);

        // Large Button Touch: 84px target, 600ms debounce
        $this->assertEquals('large', $largeVariant->configuration['button_size']);
        $this->assertEquals(84, $largeVariant->configuration['target_touch_area_px']);
        $this->assertEquals(600, $largeVariant->configuration['debounce_delay_ms']);

        // One-Hand: bottom thumb arc layout
        $this->assertEquals('bottom_thumb_arc', $oneHandVariant->configuration['layout_type']);

        // Audio: audio auto play true, id-ID speech synthesis
        $this->assertTrue($audioVariant->configuration['audio_auto_play']);

        // Verify student assignment: matched with large_button_touch variant!
        $this->assertDatabaseHas('game_assignments', [
            'generated_game_id' => $gameId,
            'student_id' => $student->id,
            'game_variant_id' => $largeVariant->id,
            'status' => 'assigned',
        ]);
    }

    public function test_generation_fails_when_less_than_three_questions(): void
    {
        $this->actingAs($this->teacher);

        $payload = [
            'title' => 'Game Kurang Pertanyaan',
            'game_template_id' => 'multiple_choice',
            'questions' => [
                [
                    'question_text' => 'Satu-satunya pertanyaan',
                    'options' => [
                        ['option_text' => 'A', 'is_correct' => true],
                        ['option_text' => 'B', 'is_correct' => false],
                    ],
                ],
            ],
            'access_methods' => ['standard_touch'],
        ];

        $response = $this->postJson('/api/teacher/games', $payload);
        $response->assertStatus(422)
            ->assertJsonValidationErrors(['questions']);
    }

    public function test_teacher_can_preview_and_get_variants(): void
    {
        $this->actingAs($this->teacher);

        $material = LearningMaterial::create([
            'teacher_id' => $this->teacher->id,
            'title' => 'Materi Sains Inklusif',
            'subject' => 'IPA',
            'status' => 'published',
        ]);
        $game = GeneratedGame::create([
            'teacher_id' => $this->teacher->id,
            'learning_material_id' => $material->id,
            'title' => 'Preview Game Sains',
            'game_template' => 'multiple_choice',
            'access_methods' => ['standard_touch', 'audio_instruction'],
            'status' => 'published',
        ]);

        GameVariant::create([
            'generated_game_id' => $game->id,
            'access_method' => 'standard_touch',
            'configuration' => ['button_size' => 'standard'],
        ]);

        $response = $this->getJson("/api/teacher/games/{$game->id}");
        $response->assertStatus(200)
            ->assertJson([
                'success' => true,
                'data' => [
                    'id' => $game->id,
                    'title' => 'Preview Game Sains',
                ],
            ]);

        $varRes = $this->getJson("/api/teacher/games/{$game->id}/variants");
        $varRes->assertStatus(200)
            ->assertJson(['count' => 1]);
    }

    public function test_teacher_cannot_access_another_teachers_game(): void
    {
        $otherTeacher = User::factory()->create(['role' => 'teacher']);
        $material = LearningMaterial::create([
            'teacher_id' => $otherTeacher->id,
            'title' => 'Materi Guru Lain',
            'subject' => 'IPS',
            'status' => 'published',
        ]);
        $otherGame = GeneratedGame::create([
            'teacher_id' => $otherTeacher->id,
            'learning_material_id' => $material->id,
            'title' => 'Game Rahasia Guru Lain',
            'game_template' => 'multiple_choice',
            'status' => 'published',
        ]);

        $this->actingAs($this->teacher);

        $response = $this->getJson("/api/teacher/games/{$otherGame->id}");
        $response->assertStatus(404);

        $delRes = $this->deleteJson("/api/teacher/games/{$otherGame->id}");
        $delRes->assertStatus(404);
    }
}
