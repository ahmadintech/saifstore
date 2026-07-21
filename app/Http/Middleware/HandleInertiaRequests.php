<?php

namespace App\Http\Middleware;

use Illuminate\Http\Request;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    /**
     * The root template that is loaded on the first page visit.
     *
     * @var string
     */
    protected $rootView = 'app';

    /**
     * Determine the current asset version.
     */
    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    /**
     * Define the props that are shared by default.
     *
     * @return array<string, mixed>
     */
    public function share(Request $request): array
    {
        return [
            ...parent::share($request),
            'auth' => [
                'user' => $request->user() ? array_merge($request->user()->toArray(), [
                    'roles' => $request->user()->roles,
                    'notifications' => \App\Models\Notification::where('user_id', $request->user()->id)->latest()->get(),
                    'unreadNotificationsCount' => \App\Models\Notification::where('user_id', $request->user()->id)->where('is_read', false)->count(),
                ]) : null,
            ],
            'globalCategories' => \App\Models\Category::all(),
            'globalSettings' => \App\Models\Setting::pluck('value', 'key')->toArray()
        ];
    }
}
