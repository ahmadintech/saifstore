<?php

namespace App\Http\Controllers;

use App\Models\Notification;
use Inertia\Inertia;

class NotificationController extends Controller
{
    public function index()
    {
        return Inertia::render('Dashboard/Notifications', [
            'notifications' => Notification::where('user_id', auth()->id())->get()
        ]);
    }
}
