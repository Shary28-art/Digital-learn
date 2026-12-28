<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Enrollment extends Model
{
    protected $fillable = ['subject', 'name', 'email', 'country', 'phone', 'interestedProgram', 'goal'];
}
