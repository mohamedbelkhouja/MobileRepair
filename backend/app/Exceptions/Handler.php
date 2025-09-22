<?php

namespace App\Exceptions;

use Throwable;
use Illuminate\Auth\AuthenticationException;
use Illuminate\Session\TokenMismatchException;
use Illuminate\Foundation\Exceptions\Handler as ExceptionHandler;

class Handler extends ExceptionHandler
{
    public function render($request, Throwable $exception)
{
    if ($exception instanceof AuthenticationException) {
        if ($request->expectsJson()) {
            return response()->json(['message' => 'Unauthenticated.'], 401);
        }
    }

    if ($exception instanceof TokenMismatchException) {
        if ($request->expectsJson()) {
            return response()->json(['message' => 'CSRF token mismatch.'], 419);
        }
    }

    return parent::render($request, $exception);
}
}