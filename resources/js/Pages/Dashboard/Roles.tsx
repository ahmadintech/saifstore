import { useState } from "react";
import { Plus, X, Trash2, ShieldCheck, AlertTriangle, Lock } from "lucide-react";
import { useForm, router } from "@inertiajs/react";
import toast from "react-hot-toast";

type Permission = { id: string; name: string };
type Role = { id: string; name: string; permissions: Permission[] };

export default function RolesPage({ roles = [], permissions = [], protectedRoles = [] }: { roles?: Role[]; permissions?: Permission[]; protectedRoles?: string[] }) {
  const [showRoleForm, setShowRoleForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [deleteModal, setDeleteModal] = useState<Role | null>(null);
  const [newPermission, setNewPermission] = useState("");

  const { data, setData, post, processing, reset, errors, clearErrors } = useForm<{ name: string; permissions: string[] }>({
    name: "",
    permissions: [],
  });

  const isProtected = (role: Role) => protectedRoles.includes(role.name);

  const handleAdd = () => {
    setEditingId(null);
    reset();
    clearErrors();
    setShowRoleForm(true);
  };

  const handleEdit = (role: Role) => {
    setEditingId(role.id);
    setData({ name: role.name, permissions: role.permissions.map(p => p.id) });
    clearErrors();
    setShowRoleForm(true);
  };

  const togglePermission = (permId: string) => {
    setData("permissions", data.permissions.includes(permId)
      ? data.permissions.filter(id => id !== permId)
      : [...data.permissions, permId]);
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const url = editingId ? `/dashboard/roles/${editingId}` : "/dashboard/roles";
    post(url, {
      preserveScroll: true,
      onSuccess: () => {
        reset();
        setShowRoleForm(false);
        setEditingId(null);
        toast.success(editingId ? "Role updated successfully!" : "Role created successfully!");
      },
      onError: () => toast.error("Please check the form for errors."),
    });
  };

  const confirmDelete = () => {
    if (deleteModal) {
      router.delete(`/dashboard/roles/${deleteModal.id}`, {
        onSuccess: () => {
          setDeleteModal(null);
          toast.success("Role deleted successfully!");
        },
        onError: () => {
          setDeleteModal(null);
          toast.error("Unable to delete this role.");
        },
      });
    }
  };

  const addPermission = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPermission.trim()) return;
    router.post("/dashboard/permissions", { name: newPermission.trim() }, {
      preserveScroll: true,
      onSuccess: () => {
        setNewPermission("");
        toast.success("Permission created successfully!");
      },
    });
  };

  const removePermission = (permId: string) => {
    router.delete(`/dashboard/permissions/${permId}`, {
      preserveScroll: true,
      onSuccess: () => toast.success("Permission removed."),
    });
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 w-full">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">Roles & Permissions</h1>
          <p className="text-gray-500 mt-1">Control what each role can access across the dashboard. Super Admin only.</p>
        </div>
        <button onClick={() => (showRoleForm ? setShowRoleForm(false) : handleAdd())} className="flex items-center gap-2 bg-primary text-white px-5 py-2.5 rounded-xl font-medium hover:bg-primary/90 transition-colors shadow-sm">
          <Plus className="w-4 h-4" /> {showRoleForm ? "Cancel" : "Add New Role"}
        </button>
      </div>

      {/* Manage Permissions */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
        <h3 className="font-bold text-lg text-gray-900 mb-1">Permissions</h3>
        <p className="text-sm text-gray-500 mb-4">Create granular permission strings that roles can be given.</p>
        <form onSubmit={addPermission} className="flex flex-col sm:flex-row gap-3 mb-4">
          <input
            type="text"
            value={newPermission}
            onChange={(e) => setNewPermission(e.target.value)}
            placeholder="e.g. manage products"
            className="flex-1 px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-primary outline-none transition-all"
          />
          <button type="submit" className="px-5 py-2.5 rounded-xl font-medium bg-gray-900 text-white hover:bg-gray-800 transition-colors shrink-0">Add Permission</button>
        </form>
        <div className="flex flex-wrap gap-2">
          {permissions.length === 0 && <p className="text-sm text-gray-400">No permissions created yet.</p>}
          {permissions.map((perm) => (
            <span key={perm.id} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-gray-50 border border-gray-200 text-xs font-medium text-gray-700">
              {perm.name}
              <button onClick={() => removePermission(perm.id)} className="text-gray-400 hover:text-red-600 transition-colors">
                <X className="w-3 h-3" />
              </button>
            </span>
          ))}
        </div>
      </div>

      {/* Role Form */}
      {showRoleForm && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl animate-in zoom-in-95 duration-200 flex flex-col max-h-[90vh]">
            <div className="flex justify-between items-center p-6 border-b border-gray-100">
              <h3 className="font-bold text-xl text-gray-900">{editingId ? "Edit Role" : "Add New Role"}</h3>
              <button onClick={() => setShowRoleForm(false)} className="text-gray-400 hover:text-gray-600 transition-colors">
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="p-6 overflow-y-auto">
              <form id="roleForm" onSubmit={submit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Role Name</label>
                  <input
                    type="text"
                    value={data.name}
                    onChange={(e) => setData("name", e.target.value)}
                    required
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary outline-none transition-all"
                    placeholder="e.g. Support Agent"
                  />
                  {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Permissions</label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-64 overflow-y-auto p-3 bg-gray-50 rounded-xl border border-gray-100">
                    {permissions.length === 0 && <p className="text-sm text-gray-400 col-span-2">Create a permission above first.</p>}
                    {permissions.map((perm) => (
                      <label key={perm.id} className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={data.permissions.includes(perm.id)}
                          onChange={() => togglePermission(perm.id)}
                          className="rounded border-gray-300 text-primary focus:ring-primary"
                        />
                        {perm.name}
                      </label>
                    ))}
                  </div>
                </div>
              </form>
            </div>
            <div className="p-6 border-t border-gray-100 bg-gray-50 flex justify-end gap-3">
              <button type="button" onClick={() => setShowRoleForm(false)} className="px-6 py-2.5 rounded-xl font-medium text-gray-700 bg-white border border-gray-200 hover:bg-gray-50 transition-colors">
                Cancel
              </button>
              <button type="submit" form="roleForm" disabled={processing} className="bg-primary text-white px-8 py-2.5 rounded-xl font-bold hover:bg-primary/90 disabled:opacity-50 transition-colors shadow-sm">
                {processing ? "Saving..." : "Save Role"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Roles List */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {roles.map((role) => (
          <div key={role.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden p-5">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-primary" />
                <h3 className="font-bold text-gray-900">{role.name}</h3>
              </div>
              {isProtected(role) && (
                <span className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-[10px] uppercase font-bold tracking-wider bg-gray-100 text-gray-500">
                  <Lock className="w-3 h-3" /> System
                </span>
              )}
            </div>
            <div className="flex flex-wrap gap-1.5 mb-4 min-h-[1.5rem]">
              {role.permissions.length === 0 ? (
                <span className="text-xs text-gray-400">No permissions assigned</span>
              ) : (
                role.permissions.map((perm) => (
                  <span key={perm.id} className="text-[10px] font-medium px-2 py-1 rounded-md bg-primary/10 text-primary">{perm.name}</span>
                ))
              )}
            </div>
            <div className="flex items-center gap-2">
              <button onClick={() => handleEdit(role)} className="flex-1 bg-gray-50 text-gray-700 py-2 rounded-lg text-sm font-medium hover:bg-gray-100 border border-gray-200 transition-colors">Edit</button>
              <button
                onClick={() => !isProtected(role) && setDeleteModal(role)}
                disabled={isProtected(role)}
                className="flex-1 text-red-600 hover:bg-red-50 py-2 rounded-lg text-sm font-medium transition-colors border border-transparent disabled:opacity-30 disabled:cursor-not-allowed"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Delete Confirmation Modal */}
      {deleteModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-sm overflow-hidden shadow-2xl animate-in zoom-in-95 duration-200">
            <div className="p-6 text-center">
              <div className="w-16 h-16 bg-red-100 text-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <AlertTriangle className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Delete Role?</h3>
              <p className="text-sm text-gray-500">
                Are you sure you want to delete <span className="font-bold text-gray-900">"{deleteModal.name}"</span>? Users with this role will lose its permissions.
              </p>
            </div>
            <div className="bg-gray-50 px-6 py-4 flex gap-3 justify-end">
              <button onClick={() => setDeleteModal(null)} className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                Cancel
              </button>
              <button onClick={confirmDelete} className="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-lg hover:bg-red-700 transition-colors">
                Delete Forever
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
