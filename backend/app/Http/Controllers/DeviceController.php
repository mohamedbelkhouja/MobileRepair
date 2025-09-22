<?php

namespace App\Http\Controllers;
use Illuminate\Support\Facades\Auth;
use Illuminate\Http\Request;
use App\Models\Device;

class DeviceController extends Controller
{
    public function index(Request $request)
    {
        $user = Auth::user();

        if (!$user) {
            return response()->json(['error' => 'Unauthorized'], 401);
        }

        // Admin ou employé → tous les appareils
        if ($user->role === 'admin' || $user->role === 'employe') {
            $devices = Device::with('client')->get();
        } 
        // Client → uniquement ses propres appareils
        else {
            $devices = Device::with('client')
                ->where('client_id', $user->id)
                ->get();
        }

        return response()->json($devices);
    }

    // Créer un nouvel appareil
    public function store(Request $request)
    {
        $validated = $request->validate([
            'type' => 'required|string|max:255',
            'name' => 'required|string|max:255',
            'client_id' => 'required|exists:users,id',
            'description' => 'nullable|string',
            'cost' => 'nullable|numeric',
            'under_warranty' => 'boolean',
            'status' => 'required|in:in_progress,fixable,unfixable',
            'drop_off_date' => 'nullable|date',
            'delivery_date' => 'nullable|date',
            'image' => 'nullable|image|max:2048',
            'paye' => 'boolean',
        ]);

        $device = new Device($validated);

        if ($request->hasFile('image')) {
            $device->image = $request->file('image')->store('devices_images', 'public');
        }

        $device->save();

        return response()->json([
            'message' => 'Appareil ajouté avec succès',
            'device' => $device,
        ], 201);
    }

    // Mettre à jour un appareil existant
    public function update(Request $request, $id)
    {
        $device = Device::findOrFail($id);

        $validated = $request->validate([
            'type' => 'sometimes|string|max:255',
            'name' => 'sometimes|string|max:255',
            'client_id' => 'sometimes|exists:users,id',
            'description' => 'nullable|string',
            'cost' => 'nullable|numeric',
            'under_warranty' => 'boolean',
            'status' => 'in:in_progress,fixable,unfixable',
            'drop_off_date' => 'nullable|date',
            'delivery_date' => 'nullable|date',
            'image' => 'nullable|image|max:2048',
            'paye' => 'boolean',
        ]);

        if ($request->hasFile('image')) {
            $validated['image'] = $request->file('image')->store('devices_images', 'public');
        }

        $device->fill($validated);
        $device->save();

        return response()->json([
            'message' => 'Appareil mis à jour avec succès',
            'device' => $device
        ]);
    }

    // Supprimer un appareil
    public function destroy($id)
    {
        $device = Device::findOrFail($id);
        $device->delete();

        return response()->json([
            'message' => 'Appareil supprimé avec succès'
        ]);
    }

    // Afficher un appareil spécifique
    public function show($id)
    {
        $device = Device::with(['client'])->findOrFail($id);

        return response()->json([
            'device' => $device
        ]);
    }
}
