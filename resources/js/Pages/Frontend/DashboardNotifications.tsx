import { Bell, Trash2, CheckCircle2, AlertCircle } from "lucide-react";

export default function NotificationsPage() {
  const notifications = [
    { id: 1, title: "New Order Received", message: "Order #ORD-7352 has been placed successfully by Olivia Martin.", time: "10 minutes ago", type: "success", isRead: false },
    { id: 2, title: "Low Stock Alert", message: "Product 'Classic Cotton T-Shirt' is running low on stock (12 items left).", time: "2 hours ago", type: "warning", isRead: false },
    { id: 3, title: "System Update", message: "The store backend has been successfully updated to v2.4.1.", time: "Yesterday", type: "info", isRead: true },
    { id: 4, title: "Payment Failed", message: "A payment of ₦45.00 for order #ORD-7345 failed processing.", time: "Yesterday", type: "error", isRead: true },
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 w-full max-w-5xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white">Notifications</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">View and manage all system and store alerts.</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 bg-gray-50 dark:bg-[#161b22] border border-gray-200 dark:border-gray-800 text-gray-700 dark:text-gray-300 px-5 py-2.5 rounded-xl font-medium hover:bg-gray-100 dark:hover:bg-gray-800 shadow-sm transition-colors">
            <CheckCircle2 className="w-4 h-4" /> Mark all as read
          </button>
        </div>
      </div>

      <div className="bg-white dark:bg-[#161b22] rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm overflow-hidden">
        <div className="divide-y divide-gray-100 dark:divide-gray-800">
          {notifications.map((notif) => (
            <div key={notif.id} className={`p-6 flex items-start gap-4 transition-colors hover:bg-gray-50 dark:hover:bg-gray-800/30 ${!notif.isRead ? 'bg-primary/5 dark:bg-primary/5' : ''}`}>
              <div className="mt-1">
                {notif.type === 'success' && <div className="p-2 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-full"><CheckCircle2 className="w-5 h-5" /></div>}
                {notif.type === 'warning' && <div className="p-2 bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 rounded-full"><AlertCircle className="w-5 h-5" /></div>}
                {notif.type === 'info' && <div className="p-2 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-full"><Bell className="w-5 h-5" /></div>}
                {notif.type === 'error' && <div className="p-2 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 rounded-full"><AlertCircle className="w-5 h-5" /></div>}
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <h3 className={`font-bold text-gray-900 dark:text-white ${!notif.isRead ? 'text-primary dark:text-primary' : ''}`}>{notif.title}</h3>
                  <span className="text-xs text-gray-500">{notif.time}</span>
                </div>
                <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">{notif.message}</p>
                {!notif.isRead && (
                  <button className="text-xs font-bold text-primary hover:underline mt-2">Mark as read</button>
                )}
              </div>
              <button className="p-2 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-900/20 text-gray-400 rounded-lg transition-colors">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
