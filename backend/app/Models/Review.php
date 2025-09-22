<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Review extends Model
{
    use HasFactory;

    protected $fillable = ['user_id', 'message', 'rating'];

    // Relation : un avis appartient à un user
    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
