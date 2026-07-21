
import { useState, useRef } from "react";
import { User, Mail, Shield, Smartphone, Key, Save, Camera, Lock } from "lucide-react";
import { usePage, useForm, Link } from "@inertiajs/react";
import { cn } from "@/lib/utils";

export default function ProfilePage() {
  const { user } = usePage<any>().props;
  const [isEditing, setIsEditing] = useState(false);
  const [isEditingPassword, setIsEditingPassword] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const { data, setData, post, processing, errors, recentlySuccessful } = useForm({
    name: user?.name || "",
    email: user?.email || "",
    phone: user?.phone || "",
    avatar: null as File | null,
    _method: 'POST' // Actually we can just use POST directly
  });

  const [preview, setPreview] = useState<string | null>(
    user?.avatar ? `/storage/${user.avatar}` : null
  );

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setData("avatar", file);
      setPreview(URL.createObjectURL(file));
      setIsEditing(true);
    }
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    post('/dashboard/profile', {
      preserveScroll: true,
      onSuccess: () => setIsEditing(false)
    });
  };

  const passwordForm = useForm({
    current_password: '',
    password: '',
    password_confirmation: '',
  });

  const updatePassword = (e: React.FormEvent) => {
    e.preventDefault();
    passwordForm.put('/password', {
      preserveScroll: true,
      onSuccess: () => {
        setIsEditingPassword(false);
        passwordForm.reset();
      },
    });
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 w-full">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">Account Profile</h1>
          <p className="text-gray-500 mt-1">Manage your personal information and security settings.</p>
        </div>
      </div>

      {/* Header Card */}
      <div className="bg-white p-6 sm:p-8 rounded-2xl border border-gray-100 shadow-sm flex flex-col sm:flex-row items-center sm:items-start gap-6">
        <div 
          onClick={() => fileInputRef.current?.click()}
          className="w-24 h-24 sm:w-32 sm:h-32 rounded-full bg-gradient-to-br from-primary to-orange-400 flex items-center justify-center text-white text-3xl sm:text-4xl font-bold shadow-lg shrink-0 relative group cursor-pointer overflow-hidden border-4 border-white"
        >
          {preview ? (
            <img src={preview} alt="Profile" className="w-full h-full object-cover" />
          ) : (
            user?.name?.charAt(0)?.toUpperCase() || 'U'
          )}
          <div className="absolute inset-0 bg-black/40 rounded-full opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
            <Camera className="w-6 h-6 text-white" />
          </div>
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleImageChange} 
            className="hidden" 
            accept="image/*" 
          />
        </div>
        <div className="flex-1 text-center sm:text-left mt-2 sm:mt-4">
          <h2 className="text-2xl font-bold text-gray-900">{user?.name}</h2>
          <p className="text-gray-500 mb-4">{user?.roles?.[0]?.name || 'Customer'} &bull; Joined {new Date(user?.created_at).toLocaleDateString()}</p>
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
              Active Account
            </span>
          </div>
        </div>
        <div className="mt-4 sm:mt-0 w-full sm:w-auto">
          <button 
            onClick={() => {
              if (isEditing) {
                // reset changes
                setData({
                  name: user?.name || "",
                  email: user?.email || "",
                  phone: user?.phone || "",
                  avatar: null,
                  _method: 'POST'
                });
                setPreview(user?.avatar ? `/storage/${user.avatar}` : null);
              }
              setIsEditing(!isEditing);
            }}
            className={cn("w-full sm:w-auto px-6 py-2.5 font-medium rounded-xl transition-colors", isEditing ? "bg-red-50 text-red-600 hover:bg-red-100" : "bg-gray-100 text-gray-900 hover:bg-gray-200")}
          >
            {isEditing ? "Cancel Edit" : "Edit Profile"}
          </button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Personal Info */}
        <form onSubmit={submit} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="px-6 py-5 border-b border-gray-100 bg-gray-50/50 flex justify-between items-center">
            <h3 className="font-bold text-gray-900 flex items-center gap-2">
              <User className="w-5 h-5 text-primary" /> Personal Information
            </h3>
            {recentlySuccessful && <span className="text-sm font-medium text-green-600">Saved successfully!</span>}
          </div>
          <div className="p-6 space-y-4">
            <div className="grid grid-cols-1 gap-1">
              <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">Full Name</label>
              {isEditing ? (
                <div>
                  <input type="text" value={data.name} onChange={e => setData('name', e.target.value)} className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary outline-none" />
                  {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
                </div>
              ) : (
                <p className="text-gray-900 font-medium">{user?.name}</p>
              )}
            </div>
            
            <div className="grid grid-cols-1 gap-1">
              <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">Email Address</label>
              {isEditing ? (
                <div>
                  <input type="email" value={data.email} onChange={e => setData('email', e.target.value)} className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary outline-none" />
                  {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
                </div>
              ) : (
                <p className="text-gray-900 font-medium">{user?.email}</p>
              )}
            </div>

            <div className="grid grid-cols-1 gap-1">
              <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">Phone Number</label>
              {isEditing ? (
                <div>
                  <input type="tel" value={data.phone} onChange={e => setData('phone', e.target.value)} placeholder="+1 (555) 123-4567" className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary outline-none" />
                  {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone}</p>}
                </div>
              ) : (
                <p className="text-gray-900 font-medium">{user?.phone || 'Not provided'}</p>
              )}
            </div>

            {isEditing && (
              <div className="pt-4">
                <button type="submit" disabled={processing} className="flex items-center gap-2 bg-primary text-white px-5 py-2.5 rounded-lg font-medium hover:bg-primary/90 transition-colors w-full justify-center disabled:opacity-70">
                  <Save className="w-4 h-4" /> {processing ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            )}
          </div>
        </form>

        {/* Security */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="px-6 py-5 border-b border-gray-100 bg-gray-50/50">
            <h3 className="font-bold text-gray-900 flex items-center gap-2">
              <Shield className="w-5 h-5 text-primary" /> Security & Privacy
            </h3>
          </div>
          <div className="p-6 space-y-6">
            {isEditingPassword ? (
              <form onSubmit={updatePassword} className="space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="font-medium text-gray-900 text-sm flex items-center gap-2">
                    <Lock className="w-4 h-4 text-primary" /> Update Password
                  </h4>
                  <button type="button" onClick={() => setIsEditingPassword(false)} className="text-sm font-medium text-gray-500 hover:text-gray-900">Cancel</button>
                </div>
                
                <div className="space-y-3">
                  <div>
                    <input 
                      type="password" 
                      placeholder="Current Password" 
                      value={passwordForm.data.current_password}
                      onChange={e => passwordForm.setData('current_password', e.target.value)}
                      className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary outline-none" 
                    />
                    {passwordForm.errors.current_password && <p className="text-xs text-red-500 mt-1">{passwordForm.errors.current_password}</p>}
                  </div>
                  <div>
                    <input 
                      type="password" 
                      placeholder="New Password" 
                      value={passwordForm.data.password}
                      onChange={e => passwordForm.setData('password', e.target.value)}
                      className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary outline-none" 
                    />
                    {passwordForm.errors.password && <p className="text-xs text-red-500 mt-1">{passwordForm.errors.password}</p>}
                  </div>
                  <div>
                    <input 
                      type="password" 
                      placeholder="Confirm New Password" 
                      value={passwordForm.data.password_confirmation}
                      onChange={e => passwordForm.setData('password_confirmation', e.target.value)}
                      className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary outline-none" 
                    />
                    {passwordForm.errors.password_confirmation && <p className="text-xs text-red-500 mt-1">{passwordForm.errors.password_confirmation}</p>}
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2">
                  <Link href="/forgot-password" className="text-sm font-medium text-primary hover:underline">
                    Forgot your password?
                  </Link>
                  <button type="submit" disabled={passwordForm.processing} className="bg-primary text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors disabled:opacity-70">
                    {passwordForm.processing ? 'Saving...' : 'Save Password'}
                  </button>
                </div>
                {passwordForm.recentlySuccessful && <p className="text-sm font-medium text-green-600">Password updated successfully!</p>}
              </form>
            ) : (
              <div className="flex items-center justify-between">
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-gray-100 rounded-lg text-gray-500">
                    <Key className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900 text-sm">Password</h4>
                    <p className="text-xs text-gray-500 mt-1">Keep your password secure</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <Link href="/forgot-password" className="text-sm font-medium text-gray-500 hover:text-primary transition-colors hidden sm:block">
                    Forgot your password?
                  </Link>
                  <button onClick={() => setIsEditingPassword(true)} className="text-sm font-medium text-primary hover:underline">Update</button>
                </div>
              </div>
            )}

            <div className="flex items-center justify-between">
              <div className="flex items-start gap-3">
                <div className="p-2 bg-gray-100 rounded-lg text-gray-500">
                  <Smartphone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-medium text-gray-900 text-sm">Two-Factor Auth</h4>
                  <p className="text-xs text-gray-500 mt-1">Secure your account</p>
                </div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" value="" className="sr-only peer" defaultChecked />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
              </label>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
