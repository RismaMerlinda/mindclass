<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations for Feature 6: MINDCLASS Adventure World.
     */
    public function up(): void
    {
        // 1. Student Adventure Profiles (Avatars, Progression, Stars, Coins, Badges, Inventory)
        if (!Schema::hasTable('student_adventure_profiles')) {
            Schema::create('student_adventure_profiles', function (Blueprint $table) {
                $table->id();
                $table->foreignId('user_id')->constrained('users')->onDelete('cascade');
                $table->foreignId('student_id')->nullable()->constrained('students')->onDelete('cascade');
                $table->string('avatar_id')->default('explorer_leo'); // explorer_leo, explorer_mia, robo_buddy, panda_pal
                $table->string('avatar_name')->default('Leo si Petualang');
                $table->unsignedInteger('total_stars')->default(0);
                $table->unsignedInteger('total_coins')->default(100); // Starter coins
                $table->unsignedInteger('current_level')->default(1);
                $table->json('unlocked_zones')->nullable(); // ['pulau_angka', 'hutan_warna', 'lembah_hewan']
                $table->json('badges')->nullable(); // [{id, name, icon, unlocked_at}]
                $table->json('inventory')->nullable(); // [{id, name, type, icon, quantity}]
                $table->string('preferred_companion')->default('kiko_fox'); // kiko_fox, bubu_owl, timi_turtle
                $table->timestamps();
            });
        }

        // 2. Add detailed analytics & adventure metrics to game_sessions
        Schema::table('game_sessions', function (Blueprint $table) {
            if (!Schema::hasColumn('game_sessions', 'game_assignment_id')) {
                $table->foreignId('game_assignment_id')->nullable()->after('generated_game_id')->constrained('game_assignments')->onDelete('set null');
            }
            if (!Schema::hasColumn('game_sessions', 'stars_earned')) {
                $table->unsignedInteger('stars_earned')->default(0)->after('accuracy_score');
            }
            if (!Schema::hasColumn('game_sessions', 'coins_earned')) {
                $table->unsignedInteger('coins_earned')->default(0)->after('stars_earned');
            }
            if (!Schema::hasColumn('game_sessions', 'interaction_errors_total')) {
                $table->unsignedInteger('interaction_errors_total')->default(0)->after('coins_earned');
            }
            if (!Schema::hasColumn('game_sessions', 'assistance_count')) {
                $table->unsignedInteger('assistance_count')->default(0)->after('interaction_errors_total');
            }
            if (!Schema::hasColumn('game_sessions', 'mission_type')) {
                $table->string('mission_type')->default('adventure_quest')->after('access_method_used');
            }
            if (!Schema::hasColumn('game_sessions', 'session_details')) {
                $table->json('session_details')->nullable()->after('assistance_count');
            }
        });

        // 3. Game Session Detailed Action Logs (Granular per-challenge / per-question telemetry for Feature 7)
        if (!Schema::hasTable('game_session_logs')) {
            Schema::create('game_session_logs', function (Blueprint $table) {
                $table->id();
                $table->foreignId('game_session_id')->constrained('game_sessions')->onDelete('cascade');
                $table->foreignId('student_id')->constrained('users')->onDelete('cascade');
                $table->foreignId('learning_question_id')->nullable()->constrained('learning_questions')->onDelete('set null');
                $table->string('mission_type')->default('exploration'); // exploration, treasure_hunt, puzzle_bridge, building_mission, object_sorting, quiz_challenge, boss_challenge
                $table->text('question_prompt');
                $table->text('student_answer')->nullable();
                $table->text('correct_answer')->nullable();
                $table->boolean('is_correct')->default(false);
                $table->unsignedInteger('response_time_ms')->default(0);
                $table->unsignedInteger('interaction_errors_count')->default(0);
                $table->boolean('assistance_needed')->default(false);
                $table->string('access_method_used')->default('standard_touch');
                $table->timestamps();
            });
        }
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('game_session_logs');

        Schema::table('game_sessions', function (Blueprint $table) {
            $table->dropForeign(['game_assignment_id']);
            $table->dropColumn([
                'game_assignment_id',
                'stars_earned',
                'coins_earned',
                'interaction_errors_total',
                'assistance_count',
                'mission_type',
                'session_details',
            ]);
        });

        Schema::dropIfExists('student_adventure_profiles');
    }
};
