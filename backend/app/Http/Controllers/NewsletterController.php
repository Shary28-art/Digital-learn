<?php

namespace App\Http\Controllers;

use App\Models\NewsletterSubscriber;
use Illuminate\Http\Request;

class NewsletterController extends Controller
{
    public function store(Request $request)
    {
        $validated = $request->validate([
            'email' => 'required|email|max:255',
        ]);

        $subscriber = NewsletterSubscriber::firstOrCreate([
            'email' => strtolower(trim($validated['email'])),
        ]);

        if (!$subscriber->wasRecentlyCreated) {
            return response()->json([
                'ok' => false,
                'message' => 'This email is already subscribed.',
            ], 409);
        }

        return response()->json([
            'ok' => true,
            'message' => 'Successfully subscribed to our newsletter!',
        ], 201);
    }
}