<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class GameTemplate extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'template_type',
        'description',
        'icon',
    ];

    public function games(): HasMany
    {
        return $this->hasMany(GeneratedGame::class, 'game_template_id');
    }
}
