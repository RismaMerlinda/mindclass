<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class GameAssignment extends Model
{
    use HasFactory;

    protected $fillable = [
        'generated_game_id',
        'game_variant_id',
        'student_id',
        'assigned_by',
        'status',
        'assigned_at',
        'completed_at',
        'score',
    ];

    protected $casts = [
        'assigned_at' => 'datetime',
        'completed_at' => 'datetime',
        'score' => 'integer',
    ];

    public function game(): BelongsTo
    {
        return $this->belongsTo(GeneratedGame::class, 'generated_game_id');
    }

    public function variant(): BelongsTo
    {
        return $this->belongsTo(GameVariant::class, 'game_variant_id');
    }

    public function student(): BelongsTo
    {
        return $this->belongsTo(Student::class, 'student_id');
    }

    public function assignedBy(): BelongsTo
    {
        return $this->belongsTo(User::class, 'assigned_by');
    }
}
