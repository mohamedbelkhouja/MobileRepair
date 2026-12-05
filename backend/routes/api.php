<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

use App\Http\Controllers\AuthController;
use App\Http\Controllers\UserController;
use App\Http\Controllers\PasswordController;
use App\Http\Controllers\ClientController;
use App\Http\Controllers\DeviceController;
use App\Http\Controllers\ProductController;
use App\Http\Controllers\TicketController;
use App\Http\Controllers\ReviewController;
use App\Exports\TicketsExport;
use Maatwebsite\Excel\Facades\Excel;



/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
*/

Route::middleware('api')->group(function () {

    // Test CORS & healthcheck
    Route::get('/test-cors', function () {
        return response()->json(['message' => 'OK']);
    });

    Route::get('/health', function () {
        return response()->json(['status' => 'ok']);
    });

    // Auth publiques
    Route::post('/login', [AuthController::class, 'login']);
    Route::post('/register', [UserController::class, 'register']);

    // Routes protégées par Sanctum
    Route::middleware('auth:sanctum')->group(function () {

        // Changement de mot de passe
        Route::post('/change-password', [PasswordController::class, 'change']);

        // Devices
        Route::get('/devices', [DeviceController::class, 'index']);
        Route::get('/devices/{id}', [DeviceController::class, 'show']);
        Route::post('/devices', [DeviceController::class, 'store']);
        Route::put('/devices/{id}', [DeviceController::class, 'update']);
        Route::delete('/devices/{id}', [DeviceController::class, 'destroy']);

        // Reviews
        Route::get('/reviews', [ReviewController::class, 'index']);
        Route::post('/reviews', [ReviewController::class, 'store']);
        Route::put('/reviews/{id}', [ReviewController::class, 'update']); 
        Route::delete('/reviews/{id}', [ReviewController::class, 'destroy']);

        // Récupérer l'utilisateur connecté
        Route::get('/me', function (Request $request) {
            return $request->user();
        });
    });

    // Routes publiques
    Route::get('/clients', [ClientController::class, 'index']);
    Route::get('/products', [ProductController::class, 'index']);
    Route::get('/products/{id}', [ProductController::class, 'show']);

    // Products CRUD (protégé si nécessaire, sinon laisser public)
    Route::middleware('auth:sanctum')->group(function () {
        Route::post('/products', [ProductController::class, 'store']); 
        Route::put('/products/{id}', [ProductController::class, 'update']);
        Route::delete('/products/{id}', [ProductController::class, 'destroy']);
    });

    // Users
    Route::middleware('auth:sanctum')->get('/users/{id}', [UserController::class, 'show']);
    Route::post('/upload-profile-picture', [UserController::class, 'uploadProfilePicture'])
    ->middleware('auth:sanctum');


    // Tickets
    Route::middleware('auth:sanctum')->post('/tickets', [TicketController::class, 'store']);

    
Route::middleware('auth:sanctum')->get('/tickets/export', function () {
    return Excel::download(new TicketsExport, 'tickets.xlsx');
});


});
