<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class GameVariant extends Model
{
    use HasFactory;

    protected $fillable = [
        'generated_game_id',
        'access_method',
        'configuration',
    ];

    protected $casts = [
        'configuration' => 'array',
    ];

    public function game(): BelongsTo
    {
        return $this->belongsTo(GeneratedGame::class, 'generated_game_id');
    }

    public function assignments(): HasMany
    {
        return $this->hasMany(GameAssignment::class, 'game_variant_id');
    }
}
