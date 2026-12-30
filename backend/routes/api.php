<?php

use App\Http\Controllers\ContactController;
use App\Http\Controllers\NewsletterController;
use App\Models\Enrollment;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

// Enrollment API
Route::post('/enroll', function (Request $request) {
    $data = $request->validate([
        'subject' => 'required|string|max:100',
        'name' => 'required|string|min:2|max:100',
        'email' => 'required|email|max:150',
        'country' => 'nullable|string|max:100',
        'phone' => 'nullable|string|max:20',
        'interestedProgram' => 'nullable|string|max:150',
        'goal' => 'nullable|string|max:1000',
    ]);

    $enrollment = Enrollment::create($data);

    return response()->json([
        'ok' => true,
        'message' => 'Enrollment submitted successfully.',
        'enrollment_id' => $enrollment->id,
    ], 201);
})->middleware('throttle:10,1');

// Contact and Career Support API
Route::post('/contact', [ContactController::class, 'store'])
    ->middleware('throttle:10,1');

// Newsletter API
Route::post('/newsletter/subscribe', [NewsletterController::class, 'store'])
    ->middleware('throttle:10,1');