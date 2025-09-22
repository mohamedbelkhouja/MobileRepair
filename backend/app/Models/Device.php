<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use App\Models\User;

class Device extends Model
{
    protected $fillable = [
        'type',
        'name',
        'description',
        'cost',
        'under_warranty',
        'status',
        'image',
        'client_id',
        'drop_off_date',
        'delivery_date',
        'paye',
    ];

    // Relations

    // Le client concerné par l'appareil
    public function client()
    {
        return $this->belongsTo(User::class, 'client_id');
    }

    // Si tu veux garder la relation "user" générique
    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
