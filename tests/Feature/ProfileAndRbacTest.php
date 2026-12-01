<?php

namespace Tests\Feature;

use App\Models\School;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Storage;
use Tests\TestCase;

class ProfileAndRbacTest extends TestCase
{
    use RefreshDatabase;

    public function test_authenticated_user_can_view_profile(): void
    {
        $school = School::create(['name' => 'SLB Negeri Unggulan']);
        $user = User::factory()->create([
            'name' => 'Guru Dewi',
            'role' => 'teacher',
            'school_id' => $school->id,
        ]);

        $this->actingAs($user);

        $response = $this->getJson('/api/user/profile');

        $response->assertStatus(200)
            ->assertJson([
                'success' => true,
                'data' => [
                    'name' => 'Guru Dewi',
                    'role' => 'teacher',
                    'school' => [
                        'name' => 'SLB Negeri Unggulan',
                    ],
                ],
            ]);
    }

    public function test_user_can_update_profile_details(): void
    {
        $user = User::factory()->create([
            'name' => 'Nama Lama',
            'role' => 'teacher',
        ]);

        $this->actingAs($user);

        $response = $this->putJson('/api/user/profile', [
            'name' => 'Nama Baru Diperbarui',
            'phone_number' => '0899998888',
            'school_name' => 'SLB Kasih Bunda',
            'role' => 'student', // Attempting to change role through profile
        ]);

        $response->assertStatus(200)
            ->assertJson([
                'success' => true,
            ]);

        $user->refresh();
        $this->assertEquals('Nama Baru Diperbarui', $user->name);
        $this->assertEquals('0899998888', $user->phone_number);
        // Crucial security check: Role must NOT have changed!
        $this->assertEquals('teacher', $user->role);
    }

    public function test_user_can_change_password(): void
    {
        $user = User::factory()->create([
            'password' => 'OldSecret123!',
        ]);

        $this->actingAs($user);

        $response = $this->putJson('/api/user/profile/password', [
            'current_password' => 'OldSecret123!',
            'password' => 'BrandNewPassword999!',
            'password_confirmation' => 'BrandNewPassword999!',
        ]);

        $response->assertStatus(200)
            ->assertJson(['success' => true]);

        $user->refresh();
        $this->assertTrue(Hash::check('BrandNewPassword999!', $user->password));
    }

    public function test_user_cannot_change_password_with_wrong_current_password(): void
    {
        $user = User::factory()->create([
            'password' => 'OldSecret123!',
        ]);

        $this->actingAs($user);

        $response = $this->putJson('/api/user/profile/password', [
            'current_password' => 'WrongCurrentPassword',
            'password' => 'BrandNewPassword999!',
            'password_confirmation' => 'BrandNewPassword999!',
        ]);

        $response->assertStatus(422)
            ->assertJsonValidationErrors(['current_password']);
    }

    public function test_teacher_can_create_student_account(): void
    {
        $school = School::create(['name' => 'SLB Ceria']);
        $teacher = User::factory()->create([
            'role' => 'teacher',
            'school_id' => $school->id,
        ]);

        $this->actingAs($teacher);

        $response = $this->postJson('/api/teacher/students', [
            'name' => 'Bima Sakti',
            'email' => 'bima@slbceria.sch.id',
            'password' => 'StudentPass123',
            'phone_number' => '08111222333',
        ]);

        $response->assertStatus(201)
            ->assertJson([
                'success' => true,
                'data' => [
                    'name' => 'Bima Sakti',
                    'role' => 'student',
                    'school_id' => $school->id,
                ],
            ]);

        $this->assertDatabaseHas('users', [
            'email' => 'bima@slbceria.sch.id',
            'role' => 'student',
            'school_id' => $school->id,
        ]);
    }

    public function test_student_cannot_access_teacher_endpoints_rbac(): void
    {
        $student = User::factory()->create([
            'role' => 'student',
        ]);

        $this->actingAs($student);

        // Student tries to access teacher-only endpoint
        $response = $this->getJson('/api/teacher/students');

        // Must be forbidden (403)
        $response->assertStatus(403)
            ->assertJson([
                'success' => false,
            ]);
    }

    public function test_teacher_cannot_access_student_endpoints_rbac(): void
    {
        $teacher = User::factory()->create([
            'role' => 'teacher',
        ]);

        $this->actingAs($teacher);

        // Teacher tries to access student-only endpoint
        $response = $this->getJson('/api/student/learning-overview');

        // Must be forbidden (403)
        $response->assertStatus(403);
    }

    public function test_unauthenticated_request_to_profile_is_rejected(): void
    {
        $response = $this->getJson('/api/user/profile');
        $response->assertStatus(401);
    }
}
