<?php

namespace App\Http\Controllers;

use App\Models\Permission;
use App\Models\Role;
use Illuminate\Http\Request;
use Inertia\Inertia;

class RoleController extends Controller
{
    protected array $protectedRoles = ['Super Admin', 'Manager', 'Customer'];

    public function index()
    {
        return Inertia::render('Dashboard/Roles', [
            'roles' => Role::with('permissions')->get(),
            'permissions' => Permission::all(),
            'protectedRoles' => $this->protectedRoles,
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255|unique:roles,name',
            'permissions' => 'array',
            'permissions.*' => 'exists:permissions,id',
        ]);

        $role = Role::create(['name' => $validated['name'], 'guard_name' => 'web']);
        $role->syncPermissions($validated['permissions'] ?? []);

        return redirect()->back()->with('success', 'Role created successfully.');
    }

    public function update(Request $request, Role $role)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255|unique:roles,name,' . $role->id,
            'permissions' => 'array',
            'permissions.*' => 'exists:permissions,id',
        ]);

        if (in_array($role->name, $this->protectedRoles) && $validated['name'] !== $role->name) {
            abort(403, 'Cannot rename a core system role.');
        }

        $role->update(['name' => $validated['name']]);
        $role->syncPermissions($validated['permissions'] ?? []);

        return redirect()->back()->with('success', 'Role updated successfully.');
    }

    public function destroy(Role $role)
    {
        abort_if(in_array($role->name, $this->protectedRoles), 403, 'Cannot delete a core system role.');

        $role->delete();

        return redirect()->back()->with('success', 'Role deleted successfully.');
    }
}
