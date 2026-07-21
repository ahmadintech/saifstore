<?php

namespace App\Http\Controllers;

use App\Models\ShippingLocation;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ShippingLocationController extends Controller
{
    public function index()
    {
        return response()->json(ShippingLocation::where('is_active', true)->get());
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'state' => 'required|string|unique:shipping_locations',
            'price' => 'required|numeric|min:0',
        ]);

        ShippingLocation::create([
            'state' => $validated['state'],
            'price' => $validated['price'],
            'is_active' => true,
        ]);

        return redirect()->back()->with('success', 'Shipping location added.');
    }

    public function update(Request $request, ShippingLocation $shippingLocation)
    {
        $validated = $request->validate([
            'state' => 'required|string|unique:shipping_locations,state,' . $shippingLocation->id,
            'price' => 'required|numeric|min:0',
            'is_active' => 'boolean',
        ]);

        $shippingLocation->update($validated);

        return redirect()->back()->with('success', 'Shipping location updated.');
    }

    public function destroy(ShippingLocation $shippingLocation)
    {
        $shippingLocation->delete();
        return redirect()->back()->with('success', 'Shipping location deleted.');
    }
}
