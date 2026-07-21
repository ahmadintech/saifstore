import React from "react";
import { Head, router } from "@inertiajs/react";
import { Bell, Package, CheckCircle2, AlertCircle, Settings } from "lucide-react";

const timeAgo = (dateStr: string) => {
  if (!dateStr) return '';
  const date = new Date(dateStr);
  const now = new Date();
  const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);
  
  if (diffInSeconds < 60) return `${diffInSeconds}s ago`;
  if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`;
  if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`;
  return `${Math.floor(diffInSeconds / 86400)}d ago`;
};

export default function Notifications({ notifications = [] }: { notifications: any[] }) {
  const handleMarkAsRead = () => {
    router.post('/dashboard/notifications/mark-read', {}, { preserveScroll: true });
  };
  
  const unreadCount = notifications.filter(n => n.is_read === 0 || n.is_read === false).length;

  return (
    <>
      <Head title="Notifications" />
      <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-4xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-gray-900">Notifications</h1>
            <p className="text-gray-500 mt-1">Stay updated with your account activity and orders.</p>
          </div>
          <div className="flex gap-3">
            <button onClick={handleMarkAsRead} disabled={unreadCount === 0} className="flex items-center gap-2 px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm font-medium hover:bg-gray-100 transition-colors disabled:opacity-50">
              <CheckCircle2 className="w-4 h-4 text-gray-500" /> Mark all as read
            </button>
            <button className="p-2 bg-gray-50 border border-gray-200 rounded-xl hover:bg-gray-100 transition-colors">
              <Settings className="w-5 h-5 text-gray-600" />
            </button>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="p-4 sm:p-6 border-b border-gray-100 bg-gray-50/50 flex justify-between items-center">
            <h2 className="text-lg font-bold text-gray-900">Recent Activity</h2>
            <span className="text-sm font-medium bg-primary/10 text-primary px-3 py-1 rounded-full">{unreadCount} Unread</span>
          </div>
          
          <div className="divide-y divide-gray-100">
            {notifications.length > 0 ? (
              notifications.map((notif) => {
                const isUnread = notif.is_read === 0 || notif.is_read === false;
                const type = 'info'; // Fallback type since custom table doesn't have it
                
                return (
                  <div 
                    key={notif.id} 
                    className={`p-4 sm:p-6 transition-colors hover:bg-gray-50 flex gap-4 sm:gap-6 ${isUnread ? 'bg-primary/5' : ''}`}
                  >
                    <div className={`shrink-0 w-12 h-12 rounded-full flex items-center justify-center ${
                      type === 'success' ? 'bg-green-100 text-green-600' :
                      type === 'info' ? 'bg-blue-100 text-blue-600' :
                      'bg-orange-100 text-orange-600'
                    }`}>
                      {type === 'success' ? <CheckCircle2 className="w-6 h-6" /> :
                       type === 'info' ? <Package className="w-6 h-6" /> :
                       <Bell className="w-6 h-6" />}
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4 mb-1">
                        <h3 className={`font-semibold ${isUnread ? 'text-gray-900' : 'text-gray-700'}`}>
                          {notif.title || 'Notification'}
                        </h3>
                        <span className="text-xs font-medium text-gray-500 whitespace-nowrap">{timeAgo(notif.created_at)}</span>
                      </div>
                      <p className={`text-sm ${isUnread ? 'text-gray-700' : 'text-gray-500'}`}>
                        {notif.message || ''}
                      </p>
                    </div>
                    
                    {isUnread && (
                      <div className="shrink-0 flex items-center">
                        <div className="w-2.5 h-2.5 bg-primary rounded-full shadow-sm shadow-primary/40"></div>
                      </div>
                    )}
                  </div>
                );
              })
            ) : (
              <div className="p-12 text-center flex flex-col items-center">
                <Bell className="w-12 h-12 text-gray-200 mb-4" />
                <p className="text-lg font-medium text-gray-900">No notifications yet</p>
                <p className="text-gray-500 mt-1">When you get notifications, they'll show up here.</p>
              </div>
            )}
          </div>
          
          {notifications.length > 0 && (
            <div className="p-4 sm:p-6 border-t border-gray-100 text-center">
              <button className="text-primary font-medium hover:underline text-sm">
                Load older notifications
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
