import { Search, Plus, Image as ImageIcon, CheckCircle, Clock } from "lucide-react";

export default function BannersPage() {
  const banners = [
    { id: 1, title: "New Releases Hero Banner", location: "Home - Top", dimensions: "1920x800", status: "Active" },
    { id: 2, title: "New Arrivals Sidebar", location: "Shop - Aside", dimensions: "300x600", status: "Active" },
    { id: 3, title: "Stationery Promo", location: "Category - Stationery", dimensions: "1200x400", status: "Scheduled" },
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 w-full">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white">Banners</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Manage promotional banners and hero images across the store.</p>
        </div>
        <button className="flex items-center gap-2 bg-primary text-white px-5 py-2.5 rounded-xl font-medium hover:bg-primary/90 transition-colors shadow-sm">
          <Plus className="w-4 h-4" /> Add New Banner
        </button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {banners.map((banner, idx) => (
          <div key={idx} className="bg-white dark:bg-[#161b22] rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm overflow-hidden group">
            <div className="h-40 bg-gray-100 dark:bg-[#0f1115] flex flex-col items-center justify-center text-gray-400 border-b border-gray-100 dark:border-gray-800 relative group-hover:bg-gray-200 dark:group-hover:bg-gray-800 transition-colors cursor-pointer">
              <ImageIcon className="w-8 h-8 mb-2" />
              <span className="text-xs font-bold tracking-widest">{banner.dimensions}</span>
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                <span className="text-white font-medium text-sm px-4 py-2 bg-black/50 rounded-lg backdrop-blur-sm">Click to Replace</span>
              </div>
            </div>
            <div className="p-5">
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-bold text-gray-900 dark:text-white">{banner.title}</h3>
                {banner.status === "Active" ? (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[10px] uppercase font-bold tracking-wider bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400">Active</span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[10px] uppercase font-bold tracking-wider bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400">Scheduled</span>
                )}
              </div>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">Location: {banner.location}</p>
              <div className="flex items-center gap-2">
                <button className="flex-1 bg-gray-50 dark:bg-[#0f1115] text-gray-700 dark:text-gray-300 py-2 rounded-lg text-sm font-medium hover:bg-gray-100 dark:hover:bg-gray-800 border border-gray-200 dark:border-gray-700 transition-colors">Edit</button>
                <button className="flex-1 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/10 py-2 rounded-lg text-sm font-medium transition-colors border border-transparent">Delete</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
