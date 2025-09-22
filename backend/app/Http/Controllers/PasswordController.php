<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\ValidationException;

class PasswordController extends Controller
{
public function change(Request $request)
{
    $user = $request->user();

    if (!$user) {
        return response()->json(['message' => 'Utilisateur non authentifié.'], 401);
    }

    $request->validate([
        'current_password' => 'required',
        'new_password' => 'required|min:8|confirmed',
    ]);

    if (!\Hash::check($request->current_password, $user->password)) {
        return response()->json([
            'errors' => ['current_password' => ['Le mot de passe actuel est incorrect.']]
        ], 422);
    }

    $user->update([
        'password' => \Hash::make($request->new_password),
    ]);

    return response()->json(['message' => 'Mot de passe changé avec succès.']);
}

}
