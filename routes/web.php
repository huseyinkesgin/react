<?php

use App\Http\Controllers\Lokasyon\SehirController;
use App\Http\Controllers\Lokasyon\IlceController;
use App\Http\Controllers\Lokasyon\MahalleController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Laravel\Fortify\Features;

Route::get('/', function () {
    return Inertia::render('welcome', [
        'canRegister' => Features::enabled(Features::registration()),
    ]);
})->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', function () {
        return Inertia::render('dashboard');
    })->name('dashboard');

    Route::resource('sehir', SehirController::class);
    Route::resource('ilce', IlceController::class);
    Route::resource('mahalle', MahalleController::class);
});

require __DIR__ . '/settings.php';
