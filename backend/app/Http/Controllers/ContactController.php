<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\ContactMessage;

class ContactController extends Controller
{
    public function store(Request $request)
    {
        // Validate Contact Form Data
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|max:255',
            'phone' => 'nullable|string|max:20',
            'country' => 'nullable|string|max:100',
            'program' => 'nullable|string|max:255',
            'message' => 'required|string',
        ]);

        // Save Data in Database
        $contact = ContactMessage::create($validated);

        return response()->json([
            'success' => true,
            'message' => 'Your message has been submitted successfully!',
            'data' => $contact
        ], 201);
    }
}