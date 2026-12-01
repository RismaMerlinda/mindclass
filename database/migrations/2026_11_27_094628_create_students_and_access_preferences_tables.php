<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        // 1. Table `students`
        Schema::create('students', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained('users')->cascadeOnDelete();
            $table->foreignId('teacher_id')->constrained('users')->cascadeOnDelete();
            $table->foreignId('school_id')->nullable()->constrained('schools')->nullOnDelete();
            $table->string('student_code', 50)->unique();
            $table->date('date_of_birth')->nullable();
            $table->string('gender', 20)->nullable();
            $table->string('class_grade', 100)->nullable();
            $table->string('profile_photo')->nullable();
            $table->text('learning_notes')->nullable();
            $table->string('status', 20)->default('active'); // active / inactive
            $table->timestamps();
            $table->softDeletes();
        });

        // 2. Table `student_access_preferences` (5 Access Methods)
        Schema::create('student_access_preferences', function (Blueprint $table) {
            $table->id();
            $table->foreignId('student_id')->constrained('students')->cascadeOnDelete();
            $table->boolean('standard_touch')->default(true);
            $table->boolean('large_button_touch')->default(false);
            $table->boolean('one_hand_interaction')->default(false);
            $table->boolean('hand_gesture_recognition')->default(false);
            $table->boolean('audio_instruction')->default(false);
            $table->string('primary_access_method', 50)->nullable()->default('standard_touch');
            $table->timestamps();
        });

        // 3. Table `teacher_notes`
        Schema::create('teacher_notes', function (Blueprint $table) {
            $table->id();
            $table->foreignId('student_id')->constrained('students')->cascadeOnDelete();
            $table->foreignId('teacher_id')->constrained('users')->cascadeOnDelete();
            $table->text('note');
            $table->timestamps();
        });

        // 4. Backfill existing student users into `students` table
        try {
            $studentUsers = DB::table('users')->where('role', 'student')->get();
            foreach ($studentUsers as $u) {
                // Determine teacher: check $u->teacher_id or find teacher from same school
                $teacherId = $u->teacher_id;
                if (!$teacherId && $u->school_id) {
                    $teacherId = DB::table('users')
                        ->where('role', 'teacher')
                        ->where('school_id', $u->school_id)
                        ->value('id');
                }
                if (!$teacherId) {
                    $teacherId = DB::table('users')->where('role', 'teacher')->value('id');
                }

                if ($teacherId) {
                    $studentCode = 'MC-' . date('Y') . '-' . str_pad($u->id, 4, '0', STR_PAD_LEFT);
                    $existing = DB::table('students')->where('user_id', $u->id)->first();
                    if (!$existing) {
                        $studentId = DB::table('students')->insertGetId([
                            'user_id' => $u->id,
                            'teacher_id' => $teacherId,
                            'school_id' => $u->school_id,
                            'student_code' => $studentCode,
                            'status' => 'active',
                            'class_grade' => 'Fase A (Inklusif)',
                            'created_at' => $u->created_at ?: now(),
                            'updated_at' => $u->updated_at ?: now(),
                        ]);

                        DB::table('student_access_preferences')->insert([
                            'student_id' => $studentId,
                            'standard_touch' => true,
                            'large_button_touch' => true,
                            'one_hand_interaction' => false,
                            'hand_gesture_recognition' => false,
                            'audio_instruction' => true,
                            'primary_access_method' => 'standard_touch',
                            'created_at' => now(),
                            'updated_at' => now(),
                        ]);
                    }
                }
            }
        } catch (\Throwable $e) {
            // Ignore if in fresh test environment
        }
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('teacher_notes');
        Schema::dropIfExists('student_access_preferences');
        Schema::dropIfExists('students');
    }
};
