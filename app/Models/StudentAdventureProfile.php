<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class StudentAdventureProfile extends Model
{
    use HasFactory;

    protected $table = 'student_adventure_profiles';

    protected $fillable = [
        'user_id',
        'student_id',
        'avatar_id',
        'avatar_name',
        'total_stars',
        'total_coins',
        'current_level',
        'unlocked_zones',
        'badges',
        'inventory',
        'preferred_companion',
    ];

    protected $casts = [
        'total_stars' => 'integer',
        'total_coins' => 'integer',
        'current_level' => 'integer',
        'unlocked_zones' => 'array',
        'badges' => 'array',
        'inventory' => 'array',
    ];

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class, 'user_id');
    }

    public function student(): BelongsTo
    {
        return $this->belongsTo(Student::class, 'student_id');
    }

    /**
     * Get default initial zones for a student explorer.
     */
    public static function defaultUnlockedZones(): array
    {
        return [
            'pulau_angka',
            'lembah_hewan',
        ];
    }

    /**
     * Get default initial inventory.
     */
    public static function defaultInventory(): array
    {
        return [
            ['id' => 'compass_star', 'name' => 'Kompas Bintang Ajaib', 'type' => 'tool', 'icon' => '🧭', 'quantity' => 1, 'desc' => 'Menunjukkan arah pulau petualangan selanjutnya.'],
            ['id' => 'water_flask', 'name' => 'Botol Embun Segar', 'type' => 'vitality', 'icon' => '🧪', 'quantity' => 2, 'desc' => 'Memberikan kesegaran saat berpetualang.'],
        ];
    }

    /**
     * Get default initial badges.
     */
    public static function defaultBadges(): array
    {
        return [
            ['id' => 'badge_welcome', 'name' => 'Lencana Penjelajah Pemula', 'icon' => '🎒', 'unlocked_at' => now()->toIso8601String(), 'description' => 'Mulai petualangan pertamamu di MINDCLASS Adventure World!'],
        ];
    }
}
