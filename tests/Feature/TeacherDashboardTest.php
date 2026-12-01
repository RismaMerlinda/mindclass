<?php

namespace Tests\Feature;

use App\Models\GameSession;
use App\Models\GeneratedGame;
use App\Models\LearningMaterial;
use App\Models\School;
use App\Models\User;
use Carbon\Carbon;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class TeacherDashboardTest extends TestCase
{
    use RefreshDatabase;

    public function test_unauthenticated_user_cannot_access_dashboard_overview(): void
    {
        $response = $this->getJson('/api/teacher/dashboard/overview');
        $response->assertStatus(401);
    }

    public function test_student_cannot_access_teacher_dashboard_overview(): void
    {
        $student = User::factory()->create([
            'role' => 'student',
        ]);

        $this->actingAs($student);

        $response = $this->getJson('/api/teacher/dashboard/overview');
        $response->assertStatus(403);
    }

    public function test_teacher_can_access_dashboard_overview_with_real_database_counts(): void
    {
        $school = School::create(['name' => 'SLB Harapan Bangsa']);
        $teacher = User::factory()->create([
            'name' => 'Pak Budi Hartono, S.Pd.',
            'role' => 'teacher',
            'school_id' => $school->id,
        ]);

        // Add 2 students
        $student1 = User::factory()->create([
            'role' => 'student',
            'school_id' => $school->id,
            'teacher_id' => $teacher->id,
        ]);
        $student2 = User::factory()->create([
            'role' => 'student',
            'school_id' => $school->id,
            'teacher_id' => $teacher->id,
        ]);

        // Add 1 learning material
        $material = LearningMaterial::create([
            'teacher_id' => $teacher->id,
            'title' => 'Mengenal Angka dan Berhitung Inklusif',
            'subject' => 'Matematika Dasar',
            'status' => 'published',
        ]);

        // Add 1 generated game
        $game = GeneratedGame::create([
            'teacher_id' => $teacher->id,
            'learning_material_id' => $material->id,
            'title' => 'Tebak Jumlah Buah',
            'game_template' => 'multiple_choice_visual',
            'access_methods' => ['large_button', 'audio'],
            'status' => 'ready',
        ]);

        // Add 2 game sessions for student 1
        GameSession::create([
            'student_id' => $student1->id,
            'generated_game_id' => $game->id,
            'access_method_used' => 'large_button',
            'duration_seconds' => 120,
            'accuracy_score' => 90,
            'completed_at' => Carbon::now(),
        ]);
        GameSession::create([
            'student_id' => $student2->id,
            'generated_game_id' => $game->id,
            'access_method_used' => 'audio',
            'duration_seconds' => 150,
            'accuracy_score' => 85,
            'completed_at' => Carbon::now(),
        ]);

        $this->actingAs($teacher);

        $response = $this->getJson('/api/teacher/dashboard/overview');

        $response->assertStatus(200)
            ->assertJson([
                'success' => true,
                'data' => [
                    'teacher' => [
                        'name' => 'Pak Budi Hartono, S.Pd.',
                        'role' => 'teacher',
                        'school_name' => 'SLB Harapan Bangsa',
                    ],
                    'stats' => [
                        'total_students' => 2,
                        'total_materials' => 1,
                        'total_games' => 1,
                        'total_activities' => 2,
                    ],
                ],
            ]);
    }

    public function test_teacher_cannot_see_other_teachers_data(): void
    {
        $school1 = School::create(['name' => 'SLB Negeri 1']);
        $teacher1 = User::factory()->create([
            'role' => 'teacher',
            'school_id' => $school1->id,
        ]);

        $school2 = School::create(['name' => 'SLB Swasta 2']);
        $otherTeacher = User::factory()->create([
            'role' => 'teacher',
            'school_id' => $school2->id,
        ]);

        // Create 3 students & 2 materials for other teacher
        User::factory()->count(3)->create([
            'role' => 'student',
            'school_id' => $school2->id,
            'teacher_id' => $otherTeacher->id,
        ]);
        LearningMaterial::create([
            'teacher_id' => $otherTeacher->id,
            'title' => 'Materi Milik Guru Lain',
            'subject' => 'IPA',
        ]);

        // Teacher 1 accesses dashboard
        $this->actingAs($teacher1);

        $response = $this->getJson('/api/teacher/dashboard/overview');

        // Teacher 1 must see 0, not teacher 2's data
        $response->assertStatus(200)
            ->assertJsonPath('data.stats.total_students', 0)
            ->assertJsonPath('data.stats.total_materials', 0)
            ->assertJsonPath('data.stats.total_games', 0)
            ->assertJsonPath('data.stats.total_activities', 0);
    }

    public function test_activity_trend_returns_seven_days_data(): void
    {
        $teacher = User::factory()->create([
            'role' => 'teacher',
        ]);

        $this->actingAs($teacher);

        $response = $this->getJson('/api/teacher/dashboard/activity');

        $response->assertStatus(200)
            ->assertJson([
                'success' => true,
                'data' => [
                    'period' => '7 Hari Terakhir',
                ],
            ])
            ->assertJsonCount(7, 'data.trend');
    }

    public function test_recent_students_and_recent_materials(): void
    {
        $teacher = User::factory()->create([
            'role' => 'teacher',
        ]);

        User::factory()->create([
            'name' => 'Siswa Baru A',
            'role' => 'student',
            'teacher_id' => $teacher->id,
        ]);

        LearningMaterial::create([
            'teacher_id' => $teacher->id,
            'title' => 'Pengenalan Huruf Vokal',
            'subject' => 'Bahasa Indonesia',
        ]);

        $this->actingAs($teacher);

        $studentsRes = $this->getJson('/api/teacher/dashboard/recent-students');
        $studentsRes->assertStatus(200)
            ->assertJsonCount(1, 'data')
            ->assertJsonPath('data.0.name', 'Siswa Baru A');

        $materialsRes = $this->getJson('/api/teacher/dashboard/recent-materials');
        $materialsRes->assertStatus(200)
            ->assertJsonCount(1, 'data')
            ->assertJsonPath('data.0.title', 'Pengenalan Huruf Vokal');
    }

    public function test_teacher_can_create_learning_material(): void
    {
        $teacher = User::factory()->create([
            'role' => 'teacher',
        ]);

        $this->actingAs($teacher);

        $response = $this->postJson('/api/teacher/materials', [
            'title' => 'Pengenalan Warna Primer',
            'subject' => 'Seni & Motorik Halus',
            'description' => 'Materi melatih visual koordinasi mata dan sentuhan.',
        ]);

        $response->assertStatus(201)
            ->assertJson([
                'success' => true,
                'data' => [
                    'title' => 'Pengenalan Warna Primer',
                    'subject' => 'Seni & Motorik Halus',
                    'teacher_id' => $teacher->id,
                ],
            ]);

        $this->assertDatabaseHas('learning_materials', [
            'title' => 'Pengenalan Warna Primer',
            'teacher_id' => $teacher->id,
        ]);
    }
}
