import { ArrowLeft, Save, User as UserIcon, Shield } from "lucide-react";
import { Link, useForm } from "@inertiajs/react";
import toast from "react-hot-toast";
import { cn } from "@/lib/utils";

export default function CustomerEdit({ customer = null, roles = [] }: { customer?: any, roles?: any[] }) {
  const { data, setData, post, processing, errors } = useForm({
    name: customer?.name || "",
    email: customer?.email || "",
    phone: customer?.phone || "",
    role: customer?.roles?.[0]?.name || "Customer",
    password: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const url = customer ? `/dashboard/customers/${customer.id}` : '/dashboard/customers';
    post(url, {
      onSuccess: () => toast.success(customer ? "Customer updated successfully!" : "Customer created successfully!"),
      onError: () => toast.error(`Failed to ${customer ? 'update' : 'create'} customer. Check fields.`),
    });
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 w-full max-w-4xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <Link href="/dashboard/customers" className="p-2 hover:bg-gray-100 rounded-full transition-colors">
              <ArrowLeft className="w-5 h-5 text-gray-500" />
            </Link>
            <h1 className="text-3xl font-bold tracking-tight text-gray-900">{customer ? "Edit Customer" : "Add Customer"}</h1>
          </div>
          <p className="text-gray-500 mt-1 ml-10">
            {customer ? `Update details, contact information, and roles for ${customer.name}.` : "Create a new customer or admin profile."}
          </p>
        </div>
        <div className="flex gap-3">
          <button 
            type="button"
            onClick={handleSubmit}
            disabled={processing}
            className="flex items-center gap-2 bg-primary text-white px-6 py-2.5 rounded-xl font-medium hover:bg-primary/90 transition-colors shadow-sm disabled:opacity-50"
          >
            <Save className="w-4 h-4" /> Save Changes
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden p-6 sm:p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-bold text-gray-900 mb-2">Full Name</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <UserIcon className="h-5 w-5 text-gray-400" />
                </div>
                <input 
                  type="text" 
                  value={data.name}
                  onChange={(e) => setData('name', e.target.value)}
                  className={cn("w-full bg-gray-50 border border-gray-200 rounded-xl pl-10 pr-4 py-3 text-sm focus:ring-2 focus:ring-primary outline-none transition-all", errors.name && "border-red-500")}
                />
              </div>
              {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-900 mb-2">Email Address</label>
              <input 
                type="email" 
                value={data.email}
                onChange={(e) => setData('email', e.target.value)}
                className={cn("w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-primary outline-none transition-all", errors.email && "border-red-500")}
              />
              {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-bold text-gray-900 mb-2">Phone Number</label>
              <input 
                type="text" 
                placeholder="e.g. +234 800 000 0000"
                value={data.phone || ""}
                onChange={(e) => setData('phone', e.target.value)}
                className={cn("w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-primary outline-none transition-all", errors.phone && "border-red-500")}
              />
              {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-900 mb-2">Account Role</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Shield className="h-5 w-5 text-gray-400" />
                </div>
                <select 
                  value={data.role}
                  onChange={(e) => setData('role', e.target.value)}
                  className={cn("w-full bg-gray-50 border border-gray-200 rounded-xl pl-10 pr-4 py-3 text-sm focus:ring-2 focus:ring-primary outline-none transition-all appearance-none cursor-pointer", errors.role && "border-red-500")}
                >
                  <option value="">Select Role</option>
                  {roles.map((role) => (
                    <option key={role.id} value={role.name}>{role.name}</option>
                  ))}
                </select>
              </div>
              {errors.role && <p className="text-red-500 text-xs mt-1">{errors.role}</p>}
              <p className="text-xs text-gray-500 mt-2">Changing roles will immediately affect the user's access privileges.</p>
            </div>
            
            {!customer && (
              <div className="sm:col-span-2">
                <label className="block text-sm font-bold text-gray-900 mb-2">Password</label>
                <input 
                  type="password" 
                  value={data.password}
                  onChange={(e) => setData('password', e.target.value)}
                  className={cn("w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-primary outline-none transition-all", errors.password && "border-red-500")}
                />
                {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
                <p className="text-xs text-gray-500 mt-2">Must be at least 8 characters long.</p>
              </div>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
