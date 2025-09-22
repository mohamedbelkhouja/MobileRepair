<?php

namespace App\Http\Controllers;

use App\Models\Review;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class ReviewController extends Controller
{
    public function __construct()
    {
        $this->middleware('auth:sanctum'); // seuls les utilisateurs connectés
    }

public function index()
{
    $reviews = Review::with('user')->get(); // récupère les avis avec l'utilisateur
    return response()->json($reviews);
}


    public function store(Request $request)
    {
        $validated = $request->validate([
            'message' => 'required|string',
            'rating' => 'required|integer|min:1|max:5',
        ]);

        $review = $request->user()->reviews()->create($validated);

        return response()->json([
            'message' => 'Avis ajouté avec succès',
            'review' => $review->load('user')
        ]);
    }
    public function update(Request $request, $id)
    {
        $review = Review::findOrFail($id);

        // Vérifier que seul l’auteur peut modifier
        if ($review->user_id !== Auth::id()) {
            return response()->json(['message' => 'Non autorisé'], 403);
        }

        $validated = $request->validate([
            'message' => 'required|string|max:1000',
            'rating' => 'required|integer|min:1|max:5',
        ]);

        $review->update($validated);

        return response()->json($review);
    }

public function destroy($id)
{
    $review = Review::findOrFail($id);

    if ($review->user_id !== Auth::id()) {
        return response()->json(['message' => 'Non autorisé'], 403);
    }

    $review->delete();

    return response()->json(['message' => 'Avis supprimé avec succès']);
}



}
