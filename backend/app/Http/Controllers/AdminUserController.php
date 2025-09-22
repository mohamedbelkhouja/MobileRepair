<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\User;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Str;
use App\Mail\UserCreated;

class AdminUserController extends Controller
{
    public function store(Request $request)
    {
        $request->validate([
            'nom' => 'required',
            'prenom' => 'required',
            'email' => 'required|email|unique:users',
            'telephone' => 'required',
            'adresse' => 'required',
            'description' => 'nullable',
            'role' => 'required|in:client,employe',
        ]);

        $password = Str::random(10);

        $user = User::create([
            'nom' => $request->nom,
            'prenom' => $request->prenom,
            'email' => $request->email,
            'telephone' => $request->telephone,
            'adresse' => $request->adresse,
            'description' => $request->description,
            'role' => $request->role,
            'password' => Hash::make($password),
        ]);

        Mail::to($user->email)->send(new UserCreated($user, $password));

        return response()->json(['message' => 'Utilisateur ajouté avec succès']);
    }
}

