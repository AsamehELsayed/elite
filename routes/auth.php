<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

/*
|--------------------------------------------------------------------------
| Authenticated Routes
|--------------------------------------------------------------------------
|
| Routes that require user authentication. All routes here are wrapped
| in the 'auth' and 'verified' middleware.
|
*/

Route::middleware(['auth', 'verified'])->group(function () {
        Route::get('/dashboard', function () {
            return Inertia::render('admin-dashboard');
        })->name('dashboard');


});

