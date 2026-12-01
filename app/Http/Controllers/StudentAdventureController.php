<?php

namespace App\Http\Controllers;

use App\Models\GameAssignment;
use App\Models\GameSession;
use App\Models\GameSessionLog;
use App\Models\GeneratedGame;
use App\Models\LearningQuestion;
use App\Models\Student;
use App\Models\StudentAdventureProfile;
use App\Models\User;
use Carbon\Carbon;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;

class StudentAdventureController extends Controller
{
    /**
     * Get or create student's Adventure World profile and state.
     */
    protected function getOrCreateAdventureProfile(User $user, ?Student $student): StudentAdventureProfile
    {
        $profile = StudentAdventureProfile::where('user_id', $user->id)->first();

        if (!$profile) {
            $profile = StudentAdventureProfile::create([
                'user_id' => $user->id,
                'student_id' => $student?->id,
                'avatar_id' => 'explorer_leo',
                'avatar_name' => 'Leo si Petualang',
                'total_stars' => 15,
                'total_coins' => 120,
                'current_level' => 1,
                'unlocked_zones' => StudentAdventureProfile::defaultUnlockedZones(),
                'badges' => StudentAdventureProfile::defaultBadges(),
                'inventory' => StudentAdventureProfile::defaultInventory(),
                'preferred_companion' => 'kiko_fox',
            ]);
        }

        return $profile;
    }

    /**
     * Define the 5 Adventure World Islands / Zones.
     */
    protected function getWorldZones(array $unlockedZoneKeys): array
    {
        $zones = [
            [
                'id' => 'pulau_angka',
                'name' => 'Pulau Angka Ceria',
                'subtitle' => 'Logic & Number Isle',
                'theme' => 'Pantai Tropis & Mercusuar',
                'bg_gradient' => 'from-amber-200 via-orange-100 to-yellow-50',
                'accent_color' => '#FFE69A',
                'icon' => '🏝️',
                'guardian' => [
                    'name' => 'Kiko si Rubah Cerdik',
                    'avatar' => '🦊',
                    'role' => 'Penjaga Mercusuar Angka',
                ],
                'description' => 'Susun batu jembatan angka dan temukan kerang berhitung di pesisir ceria!',
                'subject' => 'Matematika & Logika Inklusif',
                'recommended_grade' => 'Fase A / Kelas 1-2',
            ],
            [
                'id' => 'lembah_hewan',
                'name' => 'Lembah Satwa & Habitat',
                'subtitle' => 'Eco Valley & Wildlife Realm',
                'theme' => 'Savana Teduh & Danau Air Jernih',
                'bg_gradient' => 'from-emerald-200 via-teal-100 to-green-50',
                'accent_color' => '#BDE8D3',
                'icon' => '🌿',
                'guardian' => [
                    'name' => 'Timi si Penyu Petualang',
                    'avatar' => '🐢',
                    'role' => 'Penjaga Suaka Satwa',
                ],
                'description' => 'Bantu satwa darat dan air kembali ke habitat aslinya melalui misi petualangan alam!',
                'subject' => 'IPA Tematik & Sains Alam',
                'recommended_grade' => 'Fase A / Kelas 2',
            ],
            [
                'id' => 'hutan_warna',
                'name' => 'Hutan Warna & Bentuk',
                'subtitle' => 'Chroma Shape Canopy',
                'theme' => 'Hutan Ajaib Pelangi',
                'bg_gradient' => 'from-purple-200 via-indigo-100 to-pink-50',
                'accent_color' => '#D8C9F5',
                'icon' => '🍄',
                'guardian' => [
                    'name' => 'Bubu si Burung Hantu Bijak',
                    'avatar' => '🦉',
                    'role' => 'Penjaga Gerbang Pelangi',
                ],
                'description' => 'Buka gerbang batu kuno dengan mencocokkan bentuk dan kristal warna berkilau.',
                'subject' => 'Seni, Bentuk & Persepsi Visual',
                'recommended_grade' => 'Fase A & B',
            ],
            [
                'id' => 'puncak_sains',
                'name' => 'Puncak Sains Bintang',
                'subtitle' => 'Astro Discovery Peak',
                'theme' => 'Observatorium Langit & Awan Halus',
                'bg_gradient' => 'from-sky-200 via-blue-100 to-indigo-50',
                'accent_color' => '#A9D9F5',
                'icon' => '🔭',
                'guardian' => [
                    'name' => 'Lumi si Kunang Bintang',
                    'avatar' => '🌟',
                    'role' => 'Pemandu Konstelasi',
                ],
                'description' => 'Pecahkan teka-teki benda langit dan rahasia sains bersama teropong ajaib!',
                'subject' => 'Eksplorasi Sains & Teknologi',
                'recommended_grade' => 'Fase B / Kelas 3-4',
            ],
            [
                'id' => 'kastil_raja_bintang',
                'name' => 'Kastil Petualang Inklusif',
                'subtitle' => 'Grand Citadel of Champions',
                'theme' => 'Kastil Emas Sahabat Inklusi',
                'bg_gradient' => 'from-indigo-300 via-purple-200 to-amber-100',
                'accent_color' => '#7C83D8',
                'icon' => '🏰',
                'guardian' => [
                    'name' => 'Raja Singa Bijaksana',
                    'avatar' => '🦁',
                    'role' => 'Pelindung MINDCLASS World',
                ],
                'description' => 'Tantangan puncak agung yang menguji keberanian dan seluruh pencapaian petualangmu!',
                'subject' => 'Grand Challenge Multi-Materi',
                'recommended_grade' => 'Semua Tingkat',
            ],
        ];

        return array_map(function ($zone) use ($unlockedZoneKeys) {
            $isUnlocked = in_array($zone['id'], $unlockedZoneKeys);
            $zone['is_unlocked'] = $isUnlocked;
            $zone['status'] = $isUnlocked ? 'ready' : 'locked';
            return $zone;
        }, $zones);
    }

    /**
     * GET /api/student/adventure/overview
     * Adventure World overview, student progression, assignments, and accessible zones.
     */
    public function overview(Request $request): JsonResponse
    {
        /** @var User $user */
        $user = Auth::user();

        // Find or associate student record
        $student = Student::with(['school', 'teacher', 'accessPreferences'])
            ->where('user_id', $user->id)
            ->first();

        // Get or initialize Adventure Profile
        $profile = $this->getOrCreateAdventureProfile($user, $student);

        // Fetch assigned games for this student
        $studentId = $student ? $student->id : 0;
        $assignments = GameAssignment::with([
            'game.material.questions.options',
            'game.template',
            'variant',
            'assignedBy',
        ])
            ->where(function ($q) use ($studentId, $user) {
                if ($studentId > 0) {
                    $q->where('student_id', $studentId);
                }
                $q->orWhere('assigned_by', $user->teacher_id);
            })
            ->latest('assigned_at')
            ->get();

        // Formatted missions list
        $missions = $assignments->map(function ($assignment) {
            $game = $assignment->game;
            $material = $game?->material;
            $questionsCount = $material?->questions?->count() ?? 0;
            $variantConfig = $assignment->variant?->configuration ?? [];

            return [
                'assignment_id' => $assignment->id,
                'game_id' => $game?->id,
                'title' => $game?->title ?? 'Misi Petualangan MINDCLASS',
                'description' => $game?->description ?? 'Jelajahi dunia dan selesaikan tantangan edukatif.',
                'subject' => $material?->subject ?? 'Tematik Inklusif',
                'topic' => $material?->topic ?? 'Petualangan Alam',
                'learning_objective' => $material?->learning_objective ?? 'Meningkatkan pemahaman konsep secara adaptif',
                'grade_level' => $material?->grade_level ?? 'Fase A',
                'questions_count' => $questionsCount,
                'status' => $assignment->status, // assigned, in_progress, completed
                'score' => $assignment->score,
                'assigned_date' => $assignment->assigned_at ? Carbon::parse($assignment->assigned_at)->translatedFormat('d M Y') : '-',
                'assigned_by' => $assignment->assignedBy?->name ?? 'Guru Pembimbing',
                'access_method' => $assignment->variant?->access_method ?? 'standard_touch',
                'access_label' => $variantConfig['label'] ?? 'Standard Touch',
                'template_name' => $game?->template?->name ?? 'Petualangan Interaktif',
                'template_code' => $game?->template?->code ?? 'multiple_choice',
            ];
        });

        // Unlocked zones
        $unlockedZoneKeys = $profile->unlocked_zones ?: StudentAdventureProfile::defaultUnlockedZones();
        $worldZones = $this->getWorldZones($unlockedZoneKeys);

        // Access preferences
        $prefs = $student?->accessPreferences;

        return response()->json([
            'success' => true,
            'student' => [
                'id' => $student?->id,
                'user_id' => $user->id,
                'name' => $user->name,
                'email' => $user->email,
                'student_code' => $student?->student_code ?? 'MC-STUDENT',
                'class_grade' => $student?->class_grade ?? 'Kelas Inklusif',
                'school_name' => $student?->school?->name ?? 'Sekolah Inklusi MINDCLASS',
                'teacher_name' => $student?->teacher?->name ?? 'Guru Pembimbing',
            ],
            'adventure_profile' => [
                'avatar_id' => $profile->avatar_id,
                'avatar_name' => $profile->avatar_name,
                'total_stars' => $profile->total_stars,
                'total_coins' => $profile->total_coins,
                'current_level' => $profile->current_level,
                'unlocked_zones' => $profile->unlocked_zones,
                'badges' => $profile->badges ?? [],
                'inventory' => $profile->inventory ?? [],
                'preferred_companion' => $profile->preferred_companion,
            ],
            'access_preferences' => [
                'primary_access_method' => $prefs?->primary_access_method ?? 'standard_touch',
                'standard_touch' => (bool) ($prefs?->standard_touch ?? true),
                'large_button_touch' => (bool) ($prefs?->large_button_touch ?? true),
                'one_hand_interaction' => (bool) ($prefs?->one_hand_interaction ?? false),
                'hand_gesture_recognition' => (bool) ($prefs?->hand_gesture_recognition ?? false),
                'audio_instruction' => (bool) ($prefs?->audio_instruction ?? true),
            ],
            'world_zones' => $worldZones,
            'missions' => $missions,
            'stats' => [
                'total_assigned' => $missions->count(),
                'completed_count' => $missions->where('status', 'completed')->count(),
                'active_count' => $missions->where('status', '!=', 'completed')->count(),
            ],
        ]);
    }

    /**
     * PUT /api/student/adventure/profile
     * Customize student avatar or preferred companion.
     */
    public function updateProfile(Request $request): JsonResponse
    {
        /** @var User $user */
        $user = Auth::user();
        $student = Student::where('user_id', $user->id)->first();
        $profile = $this->getOrCreateAdventureProfile($user, $student);

        $validated = $request->validate([
            'avatar_id' => 'nullable|string|in:explorer_leo,explorer_mia,robo_buddy,panda_pal',
            'avatar_name' => 'nullable|string|max:50',
            'preferred_companion' => 'nullable|string|in:kiko_fox,bubu_owl,timi_turtle,lumi_star',
        ]);

        if (isset($validated['avatar_id'])) {
            $profile->avatar_id = $validated['avatar_id'];
            if (!isset($validated['avatar_name'])) {
                $avatarNames = [
                    'explorer_leo' => 'Leo si Petualang',
                    'explorer_mia' => 'Mia si Penjelajah',
                    'robo_buddy' => 'Bobi si Robot Inklusif',
                    'panda_pal' => 'Pandi si Sahabat Santai',
                ];
                $profile->avatar_name = $avatarNames[$validated['avatar_id']] ?? $profile->avatar_name;
            }
        }

        if (isset($validated['avatar_name'])) {
            $profile->avatar_name = strip_tags(trim($validated['avatar_name']));
        }

        if (isset($validated['preferred_companion'])) {
            $profile->preferred_companion = $validated['preferred_companion'];
        }

        $profile->save();

        return response()->json([
            'success' => true,
            'message' => 'Profil petualang berhasil diperbarui!',
            'adventure_profile' => $profile,
        ]);
    }

    /**
     * GET /api/student/adventure/game/{assignment_id}
     * Get full mission gameplay data with learning questions mapped into adventure stages.
     */
    public function getMissionGame(Request $request, $assignmentId): JsonResponse
    {
        /** @var User $user */
        $user = Auth::user();
        $student = Student::where('user_id', $user->id)->first();
        $studentId = $student ? $student->id : 0;

        // Fetch assignment
        $assignment = GameAssignment::with([
            'game.material.questions.options',
            'game.template',
            'game.variants',
            'variant',
        ])
            ->where('id', $assignmentId)
            ->first();

        if (!$assignment) {
            return response()->json([
                'success' => false,
                'message' => 'Misi petualangan tidak ditemukan.',
            ], 404);
        }

        // Authorization check: student can only access assigned games
        if ($assignment->student_id !== $studentId && $studentId > 0) {
            return response()->json([
                'success' => false,
                'message' => 'Anda tidak memiliki akses ke misi petualangan ini.',
            ], 403);
        }

        $game = $assignment->game;
        $material = $game->material;
        $questions = $material->questions;

        // Determine active variant configuration
        $variant = $assignment->variant;
        if (!$variant && $game->variants->isNotEmpty()) {
            $variant = $game->variants->first();
        }

        // Available variants for in-game accessibility switching
        $availableVariants = $game->variants->map(function ($v) {
            return [
                'id' => $v->id,
                'access_method' => $v->access_method,
                'configuration' => $v->configuration,
            ];
        });

        // Map learning questions into diverse adventure gameplay challenges!
        $gameplayChallenges = $questions->map(function ($q, $index) use ($material) {
            // Assign varied mission types across questions:
            // 0: exploration, 1: puzzle_bridge / building, 2: treasure_hunt, 3: object_sorting, 4: boss_challenge
            $mechanicTypes = [
                0 => 'exploration',
                1 => 'building_mission',
                2 => 'treasure_hunt',
                3 => 'object_sorting',
                4 => 'boss_challenge',
            ];
            $type = $mechanicTypes[$index % 5] ?? 'puzzle_bridge';

            $mechanicNarratives = [
                'exploration' => [
                    'tag' => 'Misi Jelajah Lingkungan',
                    'instruction' => 'Temukan petunjuk tersembunyi di sekitar pulau!',
                    'icon' => '🔍',
                    'action_label' => 'Periksa Temuan',
                ],
                'building_mission' => [
                    'tag' => 'Misi Pembangunan Jembatan Bintang',
                    'instruction' => 'Pilih balok penyusun yang tepat untuk melengkapi jembatan!',
                    'icon' => '🌉',
                    'action_label' => 'Pasang Balok',
                ],
                'treasure_hunt' => [
                    'tag' => 'Perburuan Peti Harta Karun',
                    'instruction' => 'Pecahkan teka-teki kunci untuk membuka peti misterius!',
                    'icon' => '💎',
                    'action_label' => 'Buka Kunci',
                ],
                'object_sorting' => [
                    'tag' => 'Misi Suaka & Pengelompokan',
                    'instruction' => 'Bantu tempatkan objek ini ke kategori/habitat yang tepat!',
                    'icon' => '🧺',
                    'action_label' => 'Kelompokkan',
                ],
                'boss_challenge' => [
                    'tag' => 'Tantangan Penjaga Gerbang Kristal',
                    'instruction' => 'Tunjukkan pemahaman terbaikmu untuk mengaktifkan kristal pulau!',
                    'icon' => '👑',
                    'action_label' => 'Kunci Kristal',
                ],
            ];

            $narrative = $mechanicNarratives[$type];

            return [
                'question_id' => $q->id,
                'order' => $index + 1,
                'stage_number' => $index + 1,
                'mission_type' => $type,
                'stage_title' => "Tahap {$narrative['icon']} " . ($index + 1) . ": {$narrative['tag']}",
                'stage_instruction' => $narrative['instruction'],
                'action_label' => $narrative['action_label'],
                'question_text' => $q->question_text,
                'audio_prompt' => $q->audio_prompt ?: $q->question_text,
                'image_url' => $q->image_url,
                'points' => $q->points,
                'options' => $q->options->map(function ($opt) {
                    return [
                        'id' => $opt->id,
                        'option_text' => $opt->option_text,
                        'image_url' => $opt->image_url,
                        'is_correct' => (bool) $opt->is_correct,
                    ];
                }),
            ];
        });

        // Mark assignment in_progress if currently assigned
        if ($assignment->status === 'assigned') {
            $assignment->update(['status' => 'in_progress']);
        }

        return response()->json([
            'success' => true,
            'assignment' => [
                'id' => $assignment->id,
                'status' => $assignment->status,
                'assigned_date' => $assignment->assigned_at,
            ],
            'game' => [
                'id' => $game->id,
                'title' => $game->title,
                'description' => $game->description,
                'template_code' => $game->template?->code ?? 'multiple_choice',
                'template_name' => $game->template?->name ?? 'Petualangan Inklusif',
            ],
            'material' => [
                'id' => $material->id,
                'title' => $material->title,
                'subject' => $material->subject,
                'topic' => $material->topic,
                'learning_objective' => $material->learning_objective,
                'grade_level' => $material->grade_level,
                'estimated_duration' => $material->estimated_duration,
            ],
            'active_variant' => $variant ? [
                'id' => $variant->id,
                'access_method' => $variant->access_method,
                'configuration' => $variant->configuration,
            ] : null,
            'available_variants' => $availableVariants,
            'challenges' => $gameplayChallenges,
        ]);
    }

    /**
     * POST /api/student/adventure/game/{assignment_id}/session
     * Save completed game session, telemetry logs, update progression & awards.
     */
    public function saveSession(Request $request, $assignmentId): JsonResponse
    {
        /** @var User $user */
        $user = Auth::user();
        $student = Student::where('user_id', $user->id)->first();
        $studentId = $student ? $student->id : 0;

        $assignment = GameAssignment::with(['game.material', 'variant'])
            ->where('id', $assignmentId)
            ->first();

        if (!$assignment) {
            return response()->json([
                'success' => false,
                'message' => 'Misi penugasan tidak ditemukan.',
            ], 404);
        }

        $validated = $request->validate([
            'duration_seconds' => 'required|integer|min:0',
            'accuracy_score' => 'required|integer|min:0|max:100',
            'stars_earned' => 'nullable|integer|min:0|max:3',
            'coins_earned' => 'nullable|integer|min:0',
            'interaction_errors_total' => 'nullable|integer|min:0',
            'assistance_count' => 'nullable|integer|min:0',
            'access_method_used' => 'nullable|string',
            'mission_type' => 'nullable|string',
            'session_details' => 'nullable|array',
            'logs' => 'nullable|array',
            'logs.*.learning_question_id' => 'nullable|integer',
            'logs.*.mission_type' => 'nullable|string',
            'logs.*.question_prompt' => 'required|string',
            'logs.*.student_answer' => 'nullable|string',
            'logs.*.correct_answer' => 'nullable|string',
            'logs.*.is_correct' => 'required|boolean',
            'logs.*.response_time_ms' => 'nullable|integer',
            'logs.*.interaction_errors_count' => 'nullable|integer',
            'logs.*.assistance_needed' => 'nullable|boolean',
            'logs.*.access_method_used' => 'nullable|string',
        ]);

        $stars = $validated['stars_earned'] ?? ($validated['accuracy_score'] >= 80 ? 3 : ($validated['accuracy_score'] >= 50 ? 2 : 1));
        $coins = $validated['coins_earned'] ?? ($stars * 25 + 10);
        $errorsTotal = $validated['interaction_errors_total'] ?? 0;
        $assistanceTotal = $validated['assistance_count'] ?? 0;
        $accessMethod = $validated['access_method_used'] ?? ($assignment->variant?->access_method ?? 'standard_touch');

        $result = DB::transaction(function () use (
            $validated,
            $user,
            $student,
            $assignment,
            $stars,
            $coins,
            $errorsTotal,
            $assistanceTotal,
            $accessMethod
        ) {
            // 1. Create GameSession record
            $session = GameSession::create([
                'student_id' => $user->id,
                'generated_game_id' => $assignment->generated_game_id,
                'game_assignment_id' => $assignment->id,
                'access_method_used' => $accessMethod,
                'mission_type' => $validated['mission_type'] ?? 'adventure_quest',
                'duration_seconds' => $validated['duration_seconds'],
                'accuracy_score' => $validated['accuracy_score'],
                'stars_earned' => $stars,
                'coins_earned' => $coins,
                'interaction_errors_total' => $errorsTotal,
                'assistance_count' => $assistanceTotal,
                'session_details' => $validated['session_details'] ?? null,
                'completed_at' => now(),
            ]);

            // 2. Create granular Question telemetry logs
            if (!empty($validated['logs'])) {
                foreach ($validated['logs'] as $logItem) {
                    GameSessionLog::create([
                        'game_session_id' => $session->id,
                        'student_id' => $user->id,
                        'learning_question_id' => $logItem['learning_question_id'] ?? null,
                        'mission_type' => $logItem['mission_type'] ?? 'puzzle_bridge',
                        'question_prompt' => $logItem['question_prompt'],
                        'student_answer' => $logItem['student_answer'] ?? '',
                        'correct_answer' => $logItem['correct_answer'] ?? '',
                        'is_correct' => (bool) $logItem['is_correct'],
                        'response_time_ms' => $logItem['response_time_ms'] ?? 2500,
                        'interaction_errors_count' => $logItem['interaction_errors_count'] ?? 0,
                        'assistance_needed' => (bool) ($logItem['assistance_needed'] ?? false),
                        'access_method_used' => $logItem['access_method_used'] ?? $accessMethod,
                    ]);
                }
            }

            // 3. Mark Assignment completed
            $assignment->update([
                'status' => 'completed',
                'score' => $validated['accuracy_score'],
                'completed_at' => now(),
            ]);

            // 4. Update Student Adventure Profile Progression
            $profile = $this->getOrCreateAdventureProfile($user, $student);
            $profile->total_stars += $stars;
            $profile->total_coins += $coins;

            // Level up every 10 stars
            $newLevel = max(1, (int) floor($profile->total_stars / 10) + 1);
            $leveledUp = $newLevel > $profile->current_level;
            $profile->current_level = $newLevel;

            // Check unlockable zones
            $unlockedZones = $profile->unlocked_zones ?: StudentAdventureProfile::defaultUnlockedZones();
            $newZoneUnlocked = null;
            if ($profile->total_stars >= 10 && !in_array('hutan_warna', $unlockedZones)) {
                $unlockedZones[] = 'hutan_warna';
                $newZoneUnlocked = 'Hutan Warna & Bentuk';
            }
            if ($profile->total_stars >= 25 && !in_array('puncak_sains', $unlockedZones)) {
                $unlockedZones[] = 'puncak_sains';
                $newZoneUnlocked = 'Puncak Sains Bintang';
            }
            if ($profile->total_stars >= 40 && !in_array('kastil_raja_bintang', $unlockedZones)) {
                $unlockedZones[] = 'kastil_raja_bintang';
                $newZoneUnlocked = 'Kastil Petualang Inklusif';
            }
            $profile->unlocked_zones = $unlockedZones;

            // Check badge awards
            $badges = $profile->badges ?: StudentAdventureProfile::defaultBadges();
            $newBadge = null;

            // Badge 1: Sahabat Satwa
            $hasAnimalBadge = collect($badges)->contains('id', 'badge_animal_friend');
            if (!$hasAnimalBadge && str_contains(strtolower($assignment->game?->title ?? ''), 'hewan')) {
                $newBadge = [
                    'id' => 'badge_animal_friend',
                    'name' => 'Lencana Sahabat Satwa',
                    'icon' => '🐾',
                    'unlocked_at' => now()->toIso8601String(),
                    'description' => 'Berhasil menyelesaikan misi petualangan dunia hewan dan habitat alami!',
                ];
                $badges[] = $newBadge;
            }

            // Badge 2: Bintang Ketekunan
            $hasPerseverance = collect($badges)->contains('id', 'badge_perseverance');
            if (!$hasPerseverance && $profile->total_stars >= 20) {
                $newBadge = [
                    'id' => 'badge_perseverance',
                    'name' => 'Bintang Ketekunan Inklusif',
                    'icon' => '⭐',
                    'unlocked_at' => now()->toIso8601String(),
                    'description' => 'Mengumpulkan lebih dari 20 bintang petualangan dengan penuh semangat!',
                ];
                $badges[] = $newBadge;
            }

            $profile->badges = $badges;
            $profile->save();

            return [
                'session' => $session,
                'profile' => $profile,
                'stars_earned' => $stars,
                'coins_earned' => $coins,
                'leveled_up' => $leveledUp,
                'new_level' => $newLevel,
                'new_zone_unlocked' => $newZoneUnlocked,
                'new_badge' => $newBadge,
            ];
        });

        return response()->json([
            'success' => true,
            'message' => 'Luar biasa! Misi petualangan berhasil diselesaikan dan dicatat.',
            'data' => $result,
        ]);
    }
}
