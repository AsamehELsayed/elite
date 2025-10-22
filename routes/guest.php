<?php

use App\Http\Controllers\GuestController;
use Illuminate\Support\Facades\Route;

Route::get('/', [GuestController::class, 'index'])->name('home');
Route::get('/products', [GuestController::class, 'products'])->name('guest.products');
Route::get('/categories', [GuestController::class, 'categories'])->name('guest.categories');
Route::get('/category/{slug}', [GuestController::class, 'categoryProducts'])->name('guest.category.products');
Route::get('/product/{slug}', [GuestController::class, 'showProduct'])->name('guest.product.show');

