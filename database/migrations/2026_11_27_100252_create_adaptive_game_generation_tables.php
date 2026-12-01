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
        // 1. Add fields to `learning_materials` if not exists
        Schema::table('learning_materials', function (Blueprint $table) {
            if (!Schema::hasColumn('learning_materials', 'topic')) {
                $table->string('topic', 150)->nullable()->after('subject');
            }
            if (!Schema::hasColumn('learning_materials', 'learning_objective')) {
                $table->text('learning_objective')->nullable()->after('topic');
            }
            if (!Schema::hasColumn('learning_materials', 'estimated_duration')) {
                $table->string('estimated_duration', 50)->nullable()->after('grade_level');
            }
        });

        // 2. Table `game_templates`
        if (!Schema::hasTable('game_templates')) {
            Schema::create('game_templates', function (Blueprint $table) {
                $table->id();
                $table->string('name', 100);
                $table->string('template_type', 50)->unique();
                $table->text('description');
                $table->string('icon', 50)->nullable();
                $table->timestamps();
            });
        }

        // 3. Table `learning_questions`
        if (!Schema::hasTable('learning_questions')) {
            Schema::create('learning_questions', function (Blueprint $table) {
                $table->id();
                $table->foreignId('learning_material_id')->constrained('learning_materials')->cascadeOnDelete();
                $table->text('question_text');
                $table->string('question_image')->nullable();
                $table->string('audio_instruction')->nullable();
                $table->integer('question_order')->default(1);
                $table->text('feedback_correct')->nullable();
                $table->text('feedback_incorrect')->nullable();
                $table->json('metadata')->nullable();
                $table->timestamps();
            });
        }

        // 4. Table `question_options`
        if (!Schema::hasTable('question_options')) {
            Schema::create('question_options', function (Blueprint $table) {
                $table->id();
                $table->foreignId('question_id')->constrained('learning_questions')->cascadeOnDelete();
                $table->text('option_text');
                $table->string('option_image')->nullable();
                $table->boolean('is_correct')->default(false);
                $table->integer('option_order')->default(1);
                $table->timestamps();
            });
        }

        // 5. Update `generated_games` table
        Schema::table('generated_games', function (Blueprint $table) {
            if (!Schema::hasColumn('generated_games', 'game_template_id')) {
                $table->foreignId('game_template_id')->nullable()->after('learning_material_id')->constrained('game_templates')->nullOnDelete();
            }
            if (!Schema::hasColumn('generated_games', 'description')) {
                $table->text('description')->nullable()->after('title');
            }
            if (!Schema::hasColumn('generated_games', 'published_at')) {
                $table->timestamp('published_at')->nullable()->after('status');
            }
        });

        // 6. Table `game_variants` (Multiple Variants from One Learning Material)
        if (!Schema::hasTable('game_variants')) {
            Schema::create('game_variants', function (Blueprint $table) {
                $table->id();
                $table->foreignId('generated_game_id')->constrained('generated_games')->cascadeOnDelete();
                $table->string('access_method', 50); // standard_touch, large_button_touch, one_hand_interaction, hand_gesture_recognition, audio_instruction
                $table->json('configuration');
                $table->timestamps();
            });
        }

        // 7. Table `game_assignments`
        if (!Schema::hasTable('game_assignments')) {
            Schema::create('game_assignments', function (Blueprint $table) {
                $table->id();
                $table->foreignId('generated_game_id')->constrained('generated_games')->cascadeOnDelete();
                $table->foreignId('game_variant_id')->nullable()->constrained('game_variants')->nullOnDelete();
                $table->foreignId('student_id')->constrained('students')->cascadeOnDelete();
                $table->foreignId('assigned_by')->constrained('users')->cascadeOnDelete();
                $table->string('status', 30)->default('assigned'); // assigned, in_progress, completed
                $table->timestamp('assigned_at')->nullable();
                $table->timestamp('completed_at')->nullable();
                $table->integer('score')->nullable();
                $table->timestamps();
            });
        }

        // 8. Seed initial 5 game templates
        $templates = [
            [
                'name' => 'Number Matching',
                'template_type' => 'number_matching',
                'description' => 'Siswa mencocokkan angka dengan jumlah gambar atau konsep bilangan yang sesuai.',
                'icon' => 'Hash',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'name' => 'Image Matching',
                'template_type' => 'image_matching',
                'description' => 'Siswa mencocokkan gambar dengan gambar identik atau pasangan konsep yang tepat.',
                'icon' => 'Image',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'name' => 'Multiple Choice',
                'template_type' => 'multiple_choice',
                'description' => 'Siswa memilih satu jawaban yang benar dari beberapa pilihan interaktif yang adaptif.',
                'icon' => 'CheckSquare',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'name' => 'Number Recognition',
                'template_type' => 'number_recognition',
                'description' => 'Siswa mengenali angka yang ditampilkan melalui visual, teks, atau instruksi suara.',
                'icon' => 'Sparkles',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'name' => 'Object Sorting',
                'template_type' => 'object_sorting',
                'description' => 'Siswa mengelompokkan objek dan benda ke dalam kategori yang benar secara terstruktur.',
                'icon' => 'FolderTree',
                'created_at' => now(),
                'updated_at' => now(),
            ],
        ];

        foreach ($templates as $t) {
            DB::table('game_templates')->updateOrInsert(
                ['template_type' => $t['template_type']],
                $t
            );
        }
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('game_assignments');
        Schema::dropIfExists('game_variants');
        Schema::dropIfExists('question_options');
        Schema::dropIfExists('learning_questions');
        Schema::dropIfExists('game_templates');
    }
};
