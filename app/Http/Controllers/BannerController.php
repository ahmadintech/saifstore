<?php

namespace App\Http\Controllers;

use App\Models\Banner;
use Inertia\Inertia;

class BannerController extends Controller
{
    public function index()
    {
        return Inertia::render('Dashboard/Banners', [
            'banners' => Banner::all()
        ]);
    }

    public function store(\Illuminate\Http\Request $request)
    {
        $request->validate([
            'title' => 'required|string|max:255',
            'position' => 'required|string|max:255',
            'image' => 'required|image|max:2048',
        ]);

        $path = $request->file('image')->store('banners', 'public');

        Banner::create([
            'title' => $request->title,
            'position' => $request->position,
            'image_path' => '/storage/' . $path,
            'status' => 'Active',
        ]);

        return redirect()->back()->with('success', 'Banner created successfully.');
    }

    public function update(\Illuminate\Http\Request $request, Banner $banner)
    {
        $request->validate([
            'title' => 'required|string|max:255',
            'position' => 'required|string|max:255',
            'image' => 'nullable|image|max:2048',
        ]);

        if ($request->hasFile('image')) {
            $path = $request->file('image')->store('banners', 'public');
            $banner->image_path = '/storage/' . $path;
        }

        $banner->title = $request->title;
        $banner->position = $request->position;
        $banner->save();

        return redirect()->back()->with('success', 'Banner updated successfully.');
    }

    public function destroy(Banner $banner)
    {
        $banner->delete();
        return redirect()->back()->with('success', 'Banner deleted successfully.');
    }
}
