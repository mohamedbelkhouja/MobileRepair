<?php

use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
|
| Here is where you can register web routes for your application. These
| routes are loaded by the RouteServiceProvider and all of them will
| be assigned to the "web" middleware group. Make something great!
|
*/

use Illuminate\Support\Facades\Mail;

Route::get('/test-email', function () {
    Mail::raw('Ceci est un test Mailtrap', function ($message) {
        $message->to('test@example.com')
                ->subject('Test Mailtrap');
    });

    return 'Email envoyé';
});
