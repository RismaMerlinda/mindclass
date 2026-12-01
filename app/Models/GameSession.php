<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class GameSession extends Model
{
    use HasFactory;

    protected $table = 'game_sessions';

    protected $fillable = [
        'student_id',
        'generated_game_id',
        'game_assignment_id',
        'access_method_used',
        'mission_type',
        'duration_seconds',
        'accuracy_score',
        'stars_earned',
        'coins_earned',
        'interaction_errors_total',
        'assistance_count',
        'session_details',
        'completed_at',
    ];

    protected $casts = [
        'completed_at' => 'datetime',
        'session_details' => 'array',
        'duration_seconds' => 'integer',
        'accuracy_score' => 'integer',
        'stars_earned' => 'integer',
        'coins_earned' => 'integer',
        'interaction_errors_total' => 'integer',
        'assistance_count' => 'integer',
    ];

    public function student(): BelongsTo
    {
        return $this->belongsTo(User::class, 'student_id');
    }

    public function game(): BelongsTo
    {
        return $this->belongsTo(GeneratedGame::class, 'generated_game_id');
    }

    public function assignment(): BelongsTo
    {
        return $this->belongsTo(GameAssignment::class, 'game_assignment_id');
    }

    public function logs(): HasMany
    {
        return $this->hasMany(GameSessionLog::class, 'game_session_id');
    }
}
