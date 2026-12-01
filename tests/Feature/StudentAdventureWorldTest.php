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
use App\Models\StudentAdventureProfile;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class StudentAdventureWorldTest extends TestCase
{
    use RefreshDatabase;

    protected User $teacher;
    protected User $studentUser;
    protected Student $student;
    protected School $school;
    protected GeneratedGame $game;
    protected GameAssignment $assignment;

    protected function setUp(): void
    {
        parent::setUp();

        $this->school = School::create([
            'name' => 'SLB Inklusi Mandiri',
            'address' => 'Jl. Pendidikan No. 10',
            'phone' => '021-5551234',
        ]);

        $this->teacher = User::create([
            'name' => 'Guru Inklusif',
            'email' => 'guru.inklusif@mindclass.test',
            'password' => 'password123',
            'role' => 'teacher',
            'school_id' => $this->school->id,
        ]);

        $this->studentUser = User::create([
            'name' => 'Bima Sakti Petualang',
            'email' => 'bima.petualang@mindclass.test',
            'password' => 'password123',
            'role' => 'student',
            'school_id' => $this->school->id,
            'teacher_id' => $this->teacher->id,
        ]);

        $this->student = Student::create([
            'user_id' => $this->studentUser->id,
            'teacher_id' => $this->teacher->id,
            'school_id' => $this->school->id,
            'student_code' => 'MC-ADV-001',
            'class_grade' => 'Kelas 2 Inklusif',
            'status' => 'active',
        ]);

        StudentAccessPreference::create([
            'student_id' => $this->student->id,
            'standard_touch' => true,
            'large_button_touch' => true,
            'one_hand_interaction' => true,
            'hand_gesture_recognition' => false,
            'audio_instruction' => true,
            'primary_access_method' => 'one_hand_interaction',
        ]);

        $template = GameTemplate::firstOrCreate(
            ['template_type' => 'multiple_choice'],
            [
                'name' => 'Pilihan Ganda Inklusif',
                'description' => 'Format tanya jawab adaptif petualangan.',
                'icon_name' => 'CheckCircle2',
                'supported_access_methods' => ['standard_touch', 'large_button_touch', 'one_hand_interaction', 'audio_instruction'],
                'is_active' => true,
            ]
        );

        $material = LearningMaterial::create([
            'teacher_id' => $this->teacher->id,
            'title' => 'Petualangan Satwa Alam',
            'subject' => 'IPA Tematik',
            'topic' => 'Hewan Darat dan Air',
            'learning_objective' => 'Siswa dapat membedakan hewan darat dan air dalam petualangan pulau',
            'grade_level' => 'Fase A',
            'estimated_duration' => 15,
            'description' => 'Materi petualangan satwa inklusif.',
        ]);

        // Create 3 questions
        for ($i = 1; $i <= 3; $i++) {
            $q = LearningQuestion::create([
                'learning_material_id' => $material->id,
                'question_text' => "Tantangan Hewan {$i}: Manakah hewan yang hidup di air?",
                'audio_prompt' => "Dengarkan petunjuk hewan nomor {$i}.",
                'points' => 10,
                'order_num' => $i,
            ]);

            QuestionOption::create([
                'question_id' => $q->id,
                'option_text' => 'Ikan Mas 🐟',
                'is_correct' => true,
                'order_num' => 1,
            ]);
            QuestionOption::create([
                'question_id' => $q->id,
                'option_text' => 'Kelinci 🐇',
                'is_correct' => false,
                'order_num' => 2,
            ]);
        }

        $this->game = GeneratedGame::create([
            'teacher_id' => $this->teacher->id,
            'learning_material_id' => $material->id,
            'game_template_id' => $template->id,
            'title' => 'Eksplorasi Satwa Inklusif',
            'description' => 'Petualangan seru mengenal hewan.',
            'game_template' => 'multiple_choice',
            'access_methods' => ['standard_touch', 'one_hand_interaction', 'large_button_touch'],
            'status' => 'published',
            'published_at' => now(),
        ]);

        $variant = GameVariant::create([
            'generated_game_id' => $this->game->id,
            'access_method' => 'one_hand_interaction',
            'configuration' => [
                'access_method' => 'one_hand_interaction',
                'button_min_height' => '64px',
                'layout_type' => 'bottom_thumb_arc',
            ],
        ]);

        $this->assignment = GameAssignment::create([
            'generated_game_id' => $this->game->id,
            'game_variant_id' => $variant->id,
            'student_id' => $this->student->id,
            'assigned_by' => $this->teacher->id,
            'status' => 'assigned',
            'assigned_at' => now(),
        ]);
    }

    public function test_student_can_fetch_adventure_world_overview(): void
    {
        $response = $this->actingAs($this->studentUser)->getJson('/api/student/adventure/overview');

        $response->assertStatus(200)
            ->assertJson([
                'success' => true,
                'student' => [
                    'name' => 'Bima Sakti Petualang',
                    'student_code' => 'MC-ADV-001',
                ],
                'adventure_profile' => [
                    'avatar_id' => 'explorer_leo',
                ],
            ])
            ->assertJsonStructure([
                'success',
                'student',
                'adventure_profile' => [
                    'avatar_id',
                    'avatar_name',
                    'total_stars',
                    'total_coins',
                    'unlocked_zones',
                    'badges',
                    'inventory',
                ],
                'world_zones',
                'missions',
                'access_preferences',
            ]);

        $this->assertDatabaseHas('student_adventure_profiles', [
            'user_id' => $this->studentUser->id,
            'avatar_id' => 'explorer_leo',
        ]);
    }

    public function test_student_can_customize_adventure_profile_avatar(): void
    {
        $response = $this->actingAs($this->studentUser)->putJson('/api/student/adventure/profile', [
            'avatar_id' => 'robo_buddy',
            'avatar_name' => 'Bobi si Robot Tangguh',
            'preferred_companion' => 'bubu_owl',
        ]);

        $response->assertStatus(200)
            ->assertJson([
                'success' => true,
                'adventure_profile' => [
                    'avatar_id' => 'robo_buddy',
                    'avatar_name' => 'Bobi si Robot Tangguh',
                    'preferred_companion' => 'bubu_owl',
                ],
            ]);

        $this->assertDatabaseHas('student_adventure_profiles', [
            'user_id' => $this->studentUser->id,
            'avatar_id' => 'robo_buddy',
            'avatar_name' => 'Bobi si Robot Tangguh',
        ]);
    }

    public function test_student_can_fetch_mission_gameplay_challenges(): void
    {
        $response = $this->actingAs($this->studentUser)->getJson("/api/student/adventure/game/{$this->assignment->id}");

        $response->assertStatus(200)
            ->assertJson([
                'success' => true,
                'assignment' => [
                    'id' => $this->assignment->id,
                ],
                'game' => [
                    'title' => 'Eksplorasi Satwa Inklusif',
                ],
            ])
            ->assertJsonStructure([
                'challenges' => [
                    '*' => [
                        'question_id',
                        'order',
                        'stage_number',
                        'mission_type',
                        'stage_title',
                        'stage_instruction',
                        'question_text',
                        'options',
                    ],
                ],
                'active_variant',
                'available_variants',
            ]);

        // Status should transition from assigned to in_progress
        $this->assertEquals('in_progress', $this->assignment->fresh()->status);
    }

    public function test_student_cannot_access_unassigned_mission_of_another_student(): void
    {
        // Create another student
        $otherUser = User::create([
            'name' => 'Siswa Lain',
            'email' => 'siswa.lain@mindclass.test',
            'password' => 'password123',
            'role' => 'student',
            'school_id' => $this->school->id,
        ]);
        $otherStudent = Student::create([
            'user_id' => $otherUser->id,
            'teacher_id' => $this->teacher->id,
            'school_id' => $this->school->id,
            'student_code' => 'MC-ADV-002',
            'status' => 'active',
        ]);

        // Log in as other student trying to access Bima's assignment
        $response = $this->actingAs($otherUser)->getJson("/api/student/adventure/game/{$this->assignment->id}");
        $response->assertStatus(403);
    }

    public function test_student_can_complete_mission_and_save_session_telemetry(): void
    {
        $payload = [
            'duration_seconds' => 120,
            'accuracy_score' => 100,
            'stars_earned' => 3,
            'coins_earned' => 85,
            'interaction_errors_total' => 1,
            'assistance_count' => 0,
            'access_method_used' => 'one_hand_interaction',
            'mission_type' => 'adventure_quest',
            'session_details' => [
                'zone_name' => 'Lembah Satwa & Habitat',
                'companion' => 'kiko_fox',
            ],
            'logs' => [
                [
                    'learning_question_id' => 1,
                    'mission_type' => 'exploration',
                    'question_prompt' => 'Tantangan Hewan 1: Manakah hewan yang hidup di air?',
                    'student_answer' => 'Ikan Mas 🐟',
                    'correct_answer' => 'Ikan Mas 🐟',
                    'is_correct' => true,
                    'response_time_ms' => 2400,
                    'interaction_errors_count' => 0,
                    'assistance_needed' => false,
                    'access_method_used' => 'one_hand_interaction',
                ],
                [
                    'learning_question_id' => 2,
                    'mission_type' => 'building_mission',
                    'question_prompt' => 'Tantangan Hewan 2: Manakah hewan yang hidup di air?',
                    'student_answer' => 'Ikan Mas 🐟',
                    'correct_answer' => 'Ikan Mas 🐟',
                    'is_correct' => true,
                    'response_time_ms' => 3100,
                    'interaction_errors_count' => 1,
                    'assistance_needed' => false,
                    'access_method_used' => 'one_hand_interaction',
                ],
            ],
        ];

        $response = $this->actingAs($this->studentUser)->postJson("/api/student/adventure/game/{$this->assignment->id}/session", $payload);

        $response->assertStatus(200)
            ->assertJson([
                'success' => true,
                'data' => [
                    'stars_earned' => 3,
                    'coins_earned' => 85,
                ],
            ]);

        // Verify assignment marked completed
        $this->assertEquals('completed', $this->assignment->fresh()->status);
        $this->assertEquals(100, $this->assignment->fresh()->score);

        // Verify GameSession created
        $this->assertDatabaseHas('game_sessions', [
            'student_id' => $this->studentUser->id,
            'generated_game_id' => $this->game->id,
            'game_assignment_id' => $this->assignment->id,
            'stars_earned' => 3,
            'coins_earned' => 85,
            'accuracy_score' => 100,
            'access_method_used' => 'one_hand_interaction',
        ]);

        // Verify GameSessionLogs created
        $this->assertDatabaseHas('game_session_logs', [
            'student_id' => $this->studentUser->id,
            'mission_type' => 'exploration',
            'is_correct' => true,
        ]);
        $this->assertDatabaseHas('game_session_logs', [
            'student_id' => $this->studentUser->id,
            'mission_type' => 'building_mission',
            'interaction_errors_count' => 1,
        ]);

        // Verify adventure profile stats incremented
        $profile = StudentAdventureProfile::where('user_id', $this->studentUser->id)->first();
        $this->assertGreaterThanOrEqual(18, $profile->total_stars);
        $this->assertGreaterThanOrEqual(200, $profile->total_coins);
    }
}
