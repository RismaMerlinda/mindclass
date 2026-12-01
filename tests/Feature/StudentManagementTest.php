<?php

namespace Tests\Feature;

use App\Models\School;
use App\Models\Student;
use App\Models\StudentAccessPreference;
use App\Models\TeacherNote;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Tests\TestCase;

class StudentManagementTest extends TestCase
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
            'password' => 'TeacherPass123!',
        ]);
    }

    public function test_teacher_can_create_student_with_account_and_access_preferences(): void
    {
        $this->actingAs($this->teacher);

        $payload = [
            'name' => 'Bima Sakti Ramadhan',
            'email' => 'bima.sakti@slbpembina.sch.id',
            'password' => 'BimaPass123!',
            'student_code' => 'STD-2026-001',
            'phone_number' => '081234567890',
            'date_of_birth' => '2016-05-12',
            'gender' => 'Laki-laki',
            'class_grade' => 'Fase A / Kelas 2',
            'learning_notes' => 'Memerlukan tombol berukuran besar untuk koordinasi tangan kanan.',
            'standard_touch' => true,
            'large_button_touch' => true,
            'one_hand_interaction' => false,
            'hand_gesture_recognition' => false,
            'audio_instruction' => true,
            'primary_access_method' => 'large_button_touch',
        ];

        $response = $this->postJson('/api/teacher/students', $payload);

        $response->assertStatus(201)
            ->assertJson([
                'success' => true,
                'data' => [
                    'name' => 'Bima Sakti Ramadhan',
                    'email' => 'bima.sakti@slbpembina.sch.id',
                    'student_code' => 'STD-2026-001',
                    'status' => 'active',
                    'primary_access_method' => 'large_button_touch',
                ],
            ]);

        // Verify User was created
        $this->assertDatabaseHas('users', [
            'email' => 'bima.sakti@slbpembina.sch.id',
            'role' => 'student',
            'teacher_id' => $this->teacher->id,
            'school_id' => $this->school->id,
        ]);

        // Verify Student profile was created
        $this->assertDatabaseHas('students', [
            'student_code' => 'STD-2026-001',
            'teacher_id' => $this->teacher->id,
            'gender' => 'Laki-laki',
            'status' => 'active',
        ]);

        // Verify Access Preferences were stored
        $this->assertDatabaseHas('student_access_preferences', [
            'large_button_touch' => true,
            'audio_instruction' => true,
            'primary_access_method' => 'large_button_touch',
        ]);
    }

    public function test_teacher_can_list_students_with_summary_and_filters(): void
    {
        $this->actingAs($this->teacher);

        // Create student 1 (active, large button)
        $user1 = User::factory()->create([
            'role' => 'student',
            'teacher_id' => $this->teacher->id,
            'school_id' => $this->school->id,
            'name' => 'Citra Lestari',
        ]);
        $student1 = Student::create([
            'user_id' => $user1->id,
            'teacher_id' => $this->teacher->id,
            'school_id' => $this->school->id,
            'student_code' => 'STD-CITRA-01',
            'status' => 'active',
        ]);
        StudentAccessPreference::create([
            'student_id' => $student1->id,
            'standard_touch' => true,
            'large_button_touch' => true,
            'one_hand_interaction' => false,
            'hand_gesture_recognition' => false,
            'audio_instruction' => false,
            'primary_access_method' => 'large_button_touch',
        ]);

        // Create student 2 (inactive)
        $user2 = User::factory()->create([
            'role' => 'student',
            'teacher_id' => $this->teacher->id,
            'school_id' => $this->school->id,
            'name' => 'Doni Setiawan',
        ]);
        $student2 = Student::create([
            'user_id' => $user2->id,
            'teacher_id' => $this->teacher->id,
            'school_id' => $this->school->id,
            'student_code' => 'STD-DONI-02',
            'status' => 'inactive',
        ]);
        StudentAccessPreference::create([
            'student_id' => $student2->id,
            'standard_touch' => true,
            'large_button_touch' => false,
            'one_hand_interaction' => true,
            'hand_gesture_recognition' => false,
            'audio_instruction' => false,
            'primary_access_method' => 'one_hand_interaction',
        ]);

        // Request without filter
        $response = $this->getJson('/api/teacher/students');
        $response->assertStatus(200)
            ->assertJson([
                'success' => true,
                'count' => 2,
                'summary' => [
                    'total_students' => 2,
                    'active_students' => 1,
                    'with_preferences' => 2,
                ],
            ]);

        // Request with search
        $searchRes = $this->getJson('/api/teacher/students?search=Citra');
        $searchRes->assertStatus(200)
            ->assertJson(['count' => 1]);

        // Request with status filter
        $activeRes = $this->getJson('/api/teacher/students?status=active');
        $activeRes->assertStatus(200)
            ->assertJson(['count' => 1]);

        // Request with access_method filter
        $methodRes = $this->getJson('/api/teacher/students?access_method=large_button_touch');
        $methodRes->assertStatus(200)
            ->assertJson(['count' => 1]);
    }

    public function test_teacher_can_view_student_details(): void
    {
        $this->actingAs($this->teacher);

        $user = User::factory()->create([
            'role' => 'student',
            'teacher_id' => $this->teacher->id,
            'school_id' => $this->school->id,
            'name' => 'Eka Pratama',
        ]);
        $student = Student::create([
            'user_id' => $user->id,
            'teacher_id' => $this->teacher->id,
            'school_id' => $this->school->id,
            'student_code' => 'STD-EKA-01',
            'status' => 'active',
        ]);
        StudentAccessPreference::create([
            'student_id' => $student->id,
            'standard_touch' => true,
            'large_button_touch' => false,
            'one_hand_interaction' => false,
            'hand_gesture_recognition' => true,
            'audio_instruction' => true,
            'primary_access_method' => 'hand_gesture_recognition',
        ]);

        $response = $this->getJson("/api/teacher/students/{$student->id}");
        $response->assertStatus(200)
            ->assertJson([
                'success' => true,
                'data' => [
                    'id' => $student->id,
                    'name' => 'Eka Pratama',
                    'student_code' => 'STD-EKA-01',
                    'primary_access_method' => 'hand_gesture_recognition',
                ],
            ]);
    }

    public function test_teacher_can_update_student_details(): void
    {
        $this->actingAs($this->teacher);

        $user = User::factory()->create([
            'role' => 'student',
            'teacher_id' => $this->teacher->id,
            'name' => 'Fani Safira',
            'email' => 'fani@slb.sch.id',
        ]);
        $student = Student::create([
            'user_id' => $user->id,
            'teacher_id' => $this->teacher->id,
            'student_code' => 'STD-FANI-01',
            'status' => 'active',
        ]);

        $response = $this->putJson("/api/teacher/students/{$student->id}", [
            'name' => 'Fani Safira Updated',
            'email' => 'fani.updated@slb.sch.id',
            'class_grade' => 'Fase B / Kelas 4',
            'status' => 'inactive',
        ]);

        $response->assertStatus(200)
            ->assertJson([
                'success' => true,
                'data' => [
                    'name' => 'Fani Safira Updated',
                    'status' => 'inactive',
                    'class_grade' => 'Fase B / Kelas 4',
                ],
            ]);

        $this->assertDatabaseHas('users', ['email' => 'fani.updated@slb.sch.id']);
        $this->assertDatabaseHas('students', ['status' => 'inactive', 'class_grade' => 'Fase B / Kelas 4']);
    }

    public function test_teacher_can_update_five_access_preferences(): void
    {
        $this->actingAs($this->teacher);

        $user = User::factory()->create([
            'role' => 'student',
            'teacher_id' => $this->teacher->id,
        ]);
        $student = Student::create([
            'user_id' => $user->id,
            'teacher_id' => $this->teacher->id,
            'student_code' => 'STD-PREF-01',
            'status' => 'active',
        ]);

        $response = $this->putJson("/api/teacher/students/{$student->id}/access-preferences", [
            'standard_touch' => false,
            'large_button_touch' => true,
            'one_hand_interaction' => true,
            'hand_gesture_recognition' => false,
            'audio_instruction' => true,
            'primary_access_method' => 'one_hand_interaction',
        ]);

        $response->assertStatus(200)
            ->assertJson([
                'success' => true,
                'data' => [
                    'standard_touch' => false,
                    'large_button_touch' => true,
                    'one_hand_interaction' => true,
                    'hand_gesture_recognition' => false,
                    'audio_instruction' => true,
                    'primary_access_method' => 'one_hand_interaction',
                ],
            ]);

        $this->assertDatabaseHas('student_access_preferences', [
            'student_id' => $student->id,
            'large_button_touch' => true,
            'one_hand_interaction' => true,
            'primary_access_method' => 'one_hand_interaction',
        ]);
    }

    public function test_teacher_can_add_and_get_notes(): void
    {
        $this->actingAs($this->teacher);

        $user = User::factory()->create(['role' => 'student', 'teacher_id' => $this->teacher->id]);
        $student = Student::create([
            'user_id' => $user->id,
            'teacher_id' => $this->teacher->id,
            'student_code' => 'STD-NOTE-01',
            'status' => 'active',
        ]);

        // Add note
        $postRes = $this->postJson("/api/teacher/students/{$student->id}/notes", [
            'note' => 'Siswa merespons instruksi audio dengan sangat baik.',
        ]);
        $postRes->assertStatus(201)
            ->assertJson(['success' => true]);

        // Get notes
        $getRes = $this->getJson("/api/teacher/students/{$student->id}/notes");
        $getRes->assertStatus(200)
            ->assertJson(['count' => 1]);
    }

    public function test_teacher_cannot_access_another_teachers_student(): void
    {
        $otherTeacher = User::factory()->create(['role' => 'teacher']);
        $otherUser = User::factory()->create(['role' => 'student', 'teacher_id' => $otherTeacher->id]);
        $otherStudent = Student::create([
            'user_id' => $otherUser->id,
            'teacher_id' => $otherTeacher->id,
            'student_code' => 'STD-OTHER-01',
            'status' => 'active',
        ]);

        $this->actingAs($this->teacher);

        $response = $this->getJson("/api/teacher/students/{$otherStudent->id}");
        $response->assertStatus(404);

        $updateRes = $this->putJson("/api/teacher/students/{$otherStudent->id}", [
            'name' => 'Hacked Name',
        ]);
        $updateRes->assertStatus(404);
    }

    public function test_student_cannot_access_teacher_endpoints(): void
    {
        $studentUser = User::factory()->create(['role' => 'student']);
        $this->actingAs($studentUser);

        $response = $this->getJson('/api/teacher/students');
        $response->assertStatus(403);
    }
}
