import { Bell, Globe, Lock, CreditCard, Palette } from "lucide-react";

export default function SettingsPage() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 w-full">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white">Settings</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Manage your dashboard preferences and configurations.</p>
        </div>
      </div>

      <div className="bg-white dark:bg-[#161b22] rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm overflow-hidden flex flex-col md:flex-row">
        {/* Settings Navigation */}
        <div className="w-full md:w-64 border-b md:border-b-0 md:border-r border-gray-100 dark:border-gray-800 p-4">
          <nav className="flex flex-row md:flex-col gap-2 overflow-x-auto md:overflow-visible pb-2 md:pb-0">
            {[
              { icon: Palette, label: "Appearance", active: true },
              { icon: Bell, label: "Notifications", active: false },
              { icon: Globe, label: "Language & Region", active: false },
              { icon: Lock, label: "Privacy", active: false },
              { icon: CreditCard, label: "Billing", active: false },
            ].map((item, idx) => (
              <button 
                key={idx} 
                className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-colors whitespace-nowrap ${
                  item.active 
                    ? "bg-primary/10 text-primary dark:bg-primary/20" 
                    : "text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800"
                }`}
              >
                <item.icon className={`w-4 h-4 ${item.active ? "text-primary" : "text-gray-400"}`} />
                {item.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Settings Content */}
        <div className="flex-1 p-6 sm:p-8">
          <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-6">Appearance</h2>
          
          <div className="space-y-6">
            <div>
              <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">Theme Preference</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <button className="border-2 border-primary rounded-xl p-4 text-center">
                  <div className="w-full h-20 bg-gray-100 rounded-lg mb-3 flex items-center justify-center">
                    <span className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center text-yellow-500">☀️</span>
                  </div>
                  <span className="text-sm font-medium text-gray-900 dark:text-white">Light Mode</span>
                </button>
                <button className="border-2 border-transparent hover:border-gray-200 dark:hover:border-gray-700 bg-white dark:bg-[#0f1115] rounded-xl p-4 text-center transition-all">
                  <div className="w-full h-20 bg-gray-900 rounded-lg mb-3 flex items-center justify-center">
                    <span className="w-10 h-10 rounded-full bg-gray-800 shadow-sm flex items-center justify-center text-gray-400">🌙</span>
                  </div>
                  <span className="text-sm font-medium text-gray-900 dark:text-white">Dark Mode</span>
                </button>
                <button className="border-2 border-transparent hover:border-gray-200 dark:hover:border-gray-700 bg-white dark:bg-[#0f1115] rounded-xl p-4 text-center transition-all">
                  <div className="w-full h-20 bg-gradient-to-r from-gray-100 to-gray-900 rounded-lg mb-3 flex items-center justify-center">
                    <span className="w-10 h-10 rounded-full bg-white/50 backdrop-blur-sm shadow-sm flex items-center justify-center text-primary">⚙️</span>
                  </div>
                  <span className="text-sm font-medium text-gray-900 dark:text-white">System</span>
                </button>
              </div>
            </div>

            <div className="pt-6 border-t border-gray-100 dark:border-gray-800">
              <div className="flex items-center justify-between mb-2">
                <div>
                  <h3 className="text-sm font-semibold text-gray-900 dark:text-white">Compact Mode</h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Decrease the padding and size of elements.</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" value="" className="sr-only peer" />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-primary"></div>
                </label>
              </div>
            </div>

            <div className="pt-6 border-t border-gray-100 dark:border-gray-800">
              <button className="bg-primary text-white px-6 py-2.5 rounded-lg font-medium hover:bg-primary/90 transition-colors">
                Save Preferences
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
