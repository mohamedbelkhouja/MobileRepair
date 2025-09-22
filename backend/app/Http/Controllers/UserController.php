<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\User;
use Illuminate\Support\Facades\Hash;
use App\Notifications\UserRegistered;
use Illuminate\Support\Str;  // Pour générer le mot de passe aléatoire

class UserController extends Controller
{
public function register(Request $request)
{
    $data = $request->validate([
        'nom' => 'required|string|max:255',
        'prenom' => 'required|string|max:255',
        'email' => 'required|email|unique:users,email',
        'telephone' => 'required|string|max:255',
        'adresse' => 'nullable|string|max:255',
        'description' => 'nullable|string',
        'role' => 'required|in:client,employe,admin',
    ]);

    // Générer un mot de passe aléatoire
    $password = Str::random(10);
    $data['password'] = Hash::make($password);

    $user = User::create($data);
    $user->notify(new UserRegistered($password));

    return response()->json([
        'message' => 'Utilisateur créé',
        'password' => $password
    ], 201);
}

    public function store(Request $request)
{
    $request->validate([
        'nom' => 'required|string',
        'prenom' => 'required|string',
        'email' => 'required|email|unique:users,email',
        'telephone' => 'required|string',
        'adresse' => 'required|string',
        'description' => 'nullable|string',
        'role' => 'required|in:admin,employe,client',
        'password' => 'required|string|min:6',
    ]);

    $user = new User();
    $user->nom = $request->nom;
    $user->prenom = $request->prenom;
    $user->email = $request->email;
    $user->telephone = $request->telephone;
    $user->adresse = $request->adresse;
    $user->description = $request->description;
    $user->role = $request->role;
    $user->password = bcrypt($request->password);

    $user->save();

    return response()->json(['message' => 'Utilisateur créé avec succès'], 201);
}
public function show($id)
{
    $user = \App\Models\User::find($id);

    if (!$user) {
        return response()->json(['error' => 'Utilisateur non trouvé'], 404);
    }

    return response()->json([
        'nom' => $user->nom,
        'prenom' => $user->prenom,
    ]);
}

public function uploadProfilePicture(Request $request)
{
    $request->validate([
        'profile_picture' => 'nullable|image|mimes:jpg,jpeg,png,gif|max:2048',
    ]);

    $user = $request->user();

    if ($request->hasFile('profile_picture')) {
        $file = $request->file('profile_picture');
        $path = $file->store('profile_pictures', 'public'); // dossier storage/app/public/profile_pictures
        $user->profile_picture = $path;
        $user->save();
    }

    return response()->json([
        'message' => 'Photo de profil mise à jour avec succès',
        'profile_picture' => $user->profile_picture
    ]);
}


}
