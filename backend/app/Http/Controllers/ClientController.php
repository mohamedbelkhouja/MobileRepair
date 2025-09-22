<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;

class ClientController extends Controller
{
    public function index()
    {
        // Get users with role 'client', selecting id, nom, prenom only
        $clients = User::where('role', 'client')
            ->select('id', 'nom', 'prenom')
            ->get();

        return response()->json($clients);
    }
}
