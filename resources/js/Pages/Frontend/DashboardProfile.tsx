import { useState } from "react";
import { User, Mail, Shield, Smartphone, Key, Save } from "lucide-react";

export default function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false);

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 w-full">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white">Account Profile</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Manage your personal information and security settings.</p>
        </div>
      </div>

      {/* Header Card */}
      <div className="bg-white dark:bg-[#161b22] p-6 sm:p-8 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm flex flex-col sm:flex-row items-center sm:items-start gap-6">
        <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-full bg-gradient-to-br from-primary to-orange-400 flex items-center justify-center text-white text-3xl sm:text-4xl font-bold shadow-lg shrink-0 relative group cursor-pointer">
          JD
          <div className="absolute inset-0 bg-black/40 rounded-full opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
            <span className="text-xs uppercase font-bold tracking-wider">Change</span>
          </div>
        </div>
        <div className="flex-1 text-center sm:text-left mt-2 sm:mt-4">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">John Doe</h2>
          <p className="text-gray-500 dark:text-gray-400 mb-4">Administrator &bull; Joined July 2026</p>
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400">
              Active Account
            </span>
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400">
              Pro Member
            </span>
          </div>
        </div>
        <div className="mt-4 sm:mt-0 w-full sm:w-auto">
          <button 
            onClick={() => setIsEditing(!isEditing)}
            className="w-full sm:w-auto px-6 py-2.5 bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white font-medium rounded-xl hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
          >
            {isEditing ? "Cancel" : "Edit Profile"}
          </button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Personal Info */}
        <div className="bg-white dark:bg-[#161b22] rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm overflow-hidden">
          <div className="px-6 py-5 border-b border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-[#0f1115]/50">
            <h3 className="font-bold text-gray-900 dark:text-white flex items-center gap-2">
              <User className="w-5 h-5 text-primary" /> Personal Information
            </h3>
          </div>
          <div className="p-6 space-y-4">
            <div className="grid grid-cols-1 gap-1">
              <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Full Name</label>
              {isEditing ? (
                <input type="text" defaultValue="John Doe" className="w-full bg-gray-50 dark:bg-[#0f1115] border border-gray-200 dark:border-gray-700 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary outline-none" />
              ) : (
                <p className="text-gray-900 dark:text-white font-medium">John Doe</p>
              )}
            </div>
            
            <div className="grid grid-cols-1 gap-1">
              <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Email Address</label>
              {isEditing ? (
                <input type="email" defaultValue="john.doe@example.com" className="w-full bg-gray-50 dark:bg-[#0f1115] border border-gray-200 dark:border-gray-700 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary outline-none" />
              ) : (
                <p className="text-gray-900 dark:text-white font-medium">john.doe@example.com</p>
              )}
            </div>

            <div className="grid grid-cols-1 gap-1">
              <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Phone Number</label>
              {isEditing ? (
                <input type="tel" defaultValue="+1 (555) 123-4567" className="w-full bg-gray-50 dark:bg-[#0f1115] border border-gray-200 dark:border-gray-700 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary outline-none" />
              ) : (
                <p className="text-gray-900 dark:text-white font-medium">+1 (555) 123-4567</p>
              )}
            </div>

            {isEditing && (
              <div className="pt-4">
                <button className="flex items-center gap-2 bg-primary text-white px-5 py-2.5 rounded-lg font-medium hover:bg-primary/90 transition-colors w-full justify-center">
                  <Save className="w-4 h-4" /> Save Changes
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Security */}
        <div className="bg-white dark:bg-[#161b22] rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm overflow-hidden">
          <div className="px-6 py-5 border-b border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-[#0f1115]/50">
            <h3 className="font-bold text-gray-900 dark:text-white flex items-center gap-2">
              <Shield className="w-5 h-5 text-primary" /> Security & Privacy
            </h3>
          </div>
          <div className="p-6 space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-start gap-3">
                <div className="p-2 bg-gray-100 dark:bg-gray-800 rounded-lg text-gray-500 dark:text-gray-400">
                  <Key className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-medium text-gray-900 dark:text-white text-sm">Password</h4>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Last changed 3 months ago</p>
                </div>
              </div>
              <button className="text-sm font-medium text-primary hover:underline">Update</button>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-start gap-3">
                <div className="p-2 bg-gray-100 dark:bg-gray-800 rounded-lg text-gray-500 dark:text-gray-400">
                  <Smartphone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-medium text-gray-900 dark:text-white text-sm">Two-Factor Auth</h4>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Secure your account</p>
                </div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" value="" className="sr-only peer" defaultChecked />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-primary"></div>
              </label>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
