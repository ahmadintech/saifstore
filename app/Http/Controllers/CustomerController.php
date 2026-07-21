<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Spatie\Permission\Models\Role;

class CustomerController extends Controller
{
    public function index()
    {
        return Inertia::render('Dashboard/Customers', [
            'customers' => User::with('roles')->withCount('orders')->paginate(10)
        ]);
    }

    public function create()
    {
        return Inertia::render('Dashboard/CustomerEdit', [
            'roles' => Role::all(),
            'customer' => null
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:users',
            'password' => 'required|string|min:8',
            'role' => 'required|exists:roles,name',
            'phone' => 'nullable|string|max:255',
        ]);

        $user = User::create([
            'name' => $validated['name'],
            'email' => $validated['email'],
            'password' => \Illuminate\Support\Facades\Hash::make($validated['password']),
            'phone' => $validated['phone'] ?? null,
        ]);

        $user->assignRole($validated['role']);

        return redirect()->route('dashboard.customers')->with('success', 'User created successfully.');
    }

    public function edit(User $customer)
    {
        $customer->load(['roles', 'orders']);
        return Inertia::render('Dashboard/CustomerEdit', [
            'customer' => $customer,
            'roles' => Role::all()
        ]);
    }

    public function update(Request $request, User $customer)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:users,email,'.$customer->id,
            'role' => 'required|exists:roles,name',
            'phone' => 'nullable|string|max:255',
        ]);

        $customer->update([
            'name' => $validated['name'],
            'email' => $validated['email'],
            'phone' => $validated['phone'] ?? null,
        ]);

        $customer->syncRoles([$validated['role']]);

        return redirect()->route('dashboard.customers')->with('success', 'User updated successfully.');
    }

    public function destroy(User $customer)
    {
        $customer->delete();
        return redirect()->back()->with('success', 'User deleted successfully.');
    }
}
