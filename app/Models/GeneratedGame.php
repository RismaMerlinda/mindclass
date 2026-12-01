<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class GeneratedGame extends Model
{
    use HasFactory;

    protected $table = 'generated_games';

    protected $fillable = [
        'teacher_id',
        'learning_material_id',
        'game_template_id',
        'title',
        'description',
        'game_template',
        'access_methods',
        'status',
        'published_at',
    ];

    protected $casts = [
        'access_methods' => 'array',
        'published_at' => 'datetime',
    ];

    public function teacher(): BelongsTo
    {
        return $this->belongsTo(User::class, 'teacher_id');
    }

    public function material(): BelongsTo
    {
        return $this->belongsTo(LearningMaterial::class, 'learning_material_id');
    }

    public function template(): BelongsTo
    {
        return $this->belongsTo(GameTemplate::class, 'game_template_id');
    }

    public function variants(): HasMany
    {
        return $this->hasMany(GameVariant::class, 'generated_game_id');
    }

    public function assignments(): HasMany
    {
        return $this->hasMany(GameAssignment::class, 'generated_game_id');
    }

    public function sessions(): HasMany
    {
        return $this->hasMany(GameSession::class, 'generated_game_id');
    }
}
