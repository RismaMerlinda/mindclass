<?php

namespace App\Services;

use App\Models\GameTemplate;
use App\Models\GameVariant;
use App\Models\GeneratedGame;
use App\Models\LearningMaterial;

class AdaptiveGameGeneratorService
{
    /**
     * Generate adaptive game variants for a given GeneratedGame and selected access methods.
     *
     * Core Principle: "One Learning Material -> Multiple Adaptive Game Variants".
     * Content remains strictly identical across variants; only the interaction parameters,
     * target sizes, ergonomics, layout placement, and sensory feedback are adapted.
     *
     * @param GeneratedGame $game
     * @param array $accessMethods List of access methods to generate (e.g. ['standard_touch', 'large_button_touch', ...])
     * @return array List of generated/updated GameVariant models
     */
    public function generateVariants(GeneratedGame $game, array $accessMethods): array
    {
        $material = $game->material;
        $template = $game->template;
        $templateType = $template?->template_type ?? $game->game_template ?? 'multiple_choice';

        $generatedVariants = [];

        foreach ($accessMethods as $method) {
            $config = $this->buildVariantConfiguration($method, $templateType, $material);

            $variant = GameVariant::updateOrCreate(
                [
                    'generated_game_id' => $game->id,
                    'access_method' => $method,
                ],
                [
                    'configuration' => $config,
                ]
            );

            $generatedVariants[] = $variant;
        }

        // Update access_methods on game
        $game->update([
            'access_methods' => $accessMethods,
        ]);

        return $generatedVariants;
    }

    /**
     * Build the ergonomic & interaction configuration for a specific access method.
     */
    public function buildVariantConfiguration(string $accessMethod, string $templateType, ?LearningMaterial $material): array
    {
        // Base structure common to all variants
        $base = [
            'access_method' => $accessMethod,
            'template_type' => $templateType,
            'material_topic' => $material?->topic ?? $material?->title,
            'feedback_enabled' => true,
        ];

        switch ($accessMethod) {
            case 'standard_touch':
                return array_merge($base, [
                    'label' => 'Standard Touch',
                    'tagline' => 'Sentuhan Standar Simetris',
                    'button_size' => 'standard',
                    'target_touch_area_px' => 52,
                    'button_min_height' => '52px',
                    'button_spacing_px' => 12,
                    'layout_type' => 'grid_2col',
                    'interaction_mode' => 'touch_click',
                    'debounce_delay_ms' => 150,
                    'animation_style' => 'subtle_bounce',
                    'audio_auto_play' => false,
                    'mediapipe_tracking' => false,
                    'thumb_reach_zone' => 'full_screen',
                    'instructions' => 'Sentuh salah satu pilihan jawaban yang benar di layar.',
                ]);

            case 'large_button_touch':
                return array_merge($base, [
                    'label' => 'Large Button Touch',
                    'tagline' => 'Tombol Ekstra Besar & Jarak Luas (Anti-Tremor)',
                    'button_size' => 'large',
                    'target_touch_area_px' => 84,
                    'button_min_height' => '84px',
                    'button_spacing_px' => 28,
                    'layout_type' => 'spacious_stack_vertical',
                    'interaction_mode' => 'touch_large_target',
                    'debounce_delay_ms' => 600, // Long debounce prevents accidental repeated clicks from spasticity
                    'animation_style' => 'high_contrast_outline',
                    'audio_auto_play' => false,
                    'mediapipe_tracking' => false,
                    'thumb_reach_zone' => 'center_expanded',
                    'instructions' => 'Tombol dirancang berukuran besar dengan jeda waktu sentuh untuk kemudahan kontrol motorik.',
                ]);

            case 'one_hand_interaction':
                return array_merge($base, [
                    'label' => 'One-Hand Interaction',
                    'tagline' => 'Ergonomi Jangkauan Satu Tangan Dominan',
                    'button_size' => 'medium_large',
                    'target_touch_area_px' => 64,
                    'button_min_height' => '64px',
                    'button_spacing_px' => 16,
                    'layout_type' => 'bottom_thumb_arc',
                    'interaction_mode' => 'one_hand_thumb_friendly',
                    'hand_orientation' => 'right', // Can be toggled to 'left' by student
                    'debounce_delay_ms' => 300,
                    'animation_style' => 'thumb_ripple',
                    'audio_auto_play' => false,
                    'mediapipe_tracking' => false,
                    'thumb_reach_zone' => 'bottom_55_percent',
                    'instructions' => 'Semua pilihan dipusatkan pada area bawah layar yang dapat dijangkau oleh satu tangan tanpa perlu menjangkau ke atas.',
                ]);

            case 'hand_gesture_recognition':
                return array_merge($base, [
                    'label' => 'Hand Gesture Recognition',
                    'tagline' => 'Sensor Gerak Tangan MediaPipe dengan Cadangan Tombol',
                    'button_size' => 'large_spatial_quadrant',
                    'target_touch_area_px' => 88,
                    'button_min_height' => '88px',
                    'button_spacing_px' => 32,
                    'layout_type' => 'separated_gesture_zones',
                    'interaction_mode' => 'gesture_with_touch_fallback',
                    'mediapipe_tracking' => true,
                    'gesture_hover_confirm_ms' => 1200, // 1.2s dwelling gesture to select
                    'camera_permission_required' => true,
                    'camera_feed_preview' => 'pip_top_right',
                    'fallback_button_enabled' => true,
                    'debounce_delay_ms' => 400,
                    'animation_style' => 'progress_circle_hover',
                    'instructions' => 'Arahkan tangan di depan kamera atau gunakan tombol sentuh besar jika gestur sulit terdeteksi.',
                ]);

            case 'audio_instruction':
                return array_merge($base, [
                    'label' => 'Audio Instruction',
                    'tagline' => 'Panduan Instruksi Suara Text-to-Speech (TTS)',
                    'button_size' => 'audio_accessible_large',
                    'target_touch_area_px' => 68,
                    'button_min_height' => '68px',
                    'button_spacing_px' => 20,
                    'layout_type' => 'audio_prominent_flow',
                    'interaction_mode' => 'speech_guided_touch',
                    'audio_auto_play' => true,
                    'audio_repeat_button' => true,
                    'speech_synthesis_lang' => 'id-ID',
                    'speech_synthesis_rate' => 0.9, // Slightly slower, clearer tempo for inclusive students
                    'debounce_delay_ms' => 250,
                    'animation_style' => 'speaking_soundwave_pulse',
                    'mediapipe_tracking' => false,
                    'instructions' => 'Dengarkan instruksi suara yang dibacakan secara otomatis dan tekan tombol putar suara jika ingin mengulang.',
                ]);

            default:
                return array_merge($base, [
                    'label' => ucwords(str_replace('_', ' ', $accessMethod)),
                    'button_size' => 'standard',
                    'target_touch_area_px' => 52,
                    'layout_type' => 'grid_2col',
                    'interaction_mode' => 'touch_click',
                    'debounce_delay_ms' => 200,
                ]);
        }
    }
}
