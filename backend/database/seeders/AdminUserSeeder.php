<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;
use Illuminate\Support\Facades\Hash;

class AdminUserSeeder extends Seeder
{
    public function run()
    {
        User::firstOrCreate(
            ['email' => 'admin@mobileexpress.com'],
            [
                'nom' => 'Admin',
                'prenom' => 'Super',
                'telephone' => '00000000',
                'adresse' => 'Siège',
                'description' => 'Administrateur du système',
                'role' => 'admin',
                'password' => Hash::make('admin123'),
            ]
        );
    }
}
