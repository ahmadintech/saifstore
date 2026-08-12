
import { useState, useEffect, useRef } from "react";
import { Link } from "@inertiajs/react";
import { usePage } from "@inertiajs/react";
import { 
  LayoutDashboard, ShoppingBag, Users, Settings, 
  Menu, Bell, Sun, Moon, Search, User, LogOut, ChevronLeft, ChevronRight,
  PackageSearch, Star, Image as ImageIcon, BarChart3, CreditCard, LayoutList, Heart, Truck,
  ShieldCheck, Mail
} from "lucide-react";
import { cn } from "@/lib/utils";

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

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isDark, setIsDark] = useState(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const { url, props } = usePage<any>();
  const pathname = url;
  const user = props.auth?.user;

  const notificationRef = useRef<HTMLDivElement>(null);
  const userMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (notificationRef.current && !notificationRef.current.contains(event.target as Node)) {
        setIsNotificationOpen(false);
      }
      if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
        setIsUserMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Handle Dark Mode toggle
  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDark]);

  // Close mobile sidebar on route change
  useEffect(() => {
    setIsMobileSidebarOpen(false);
  }, [pathname]);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);
  const toggleMobileSidebar = () => setIsMobileSidebarOpen(!isMobileSidebarOpen);

  const isAdmin = user?.roles?.[0]?.name === 'Super Admin' || user?.roles?.[0]?.name === 'Manager';
  const isSuperAdmin = user?.roles?.[0]?.name === 'Super Admin';

  const menuItems = [
    { icon: LayoutDashboard, label: "Overview", href: "/dashboard", show: true },
    { icon: PackageSearch, label: "Products", href: "/dashboard/products", show: isAdmin },
    { icon: LayoutList, label: "Categories", href: "/dashboard/categories", show: isAdmin },
    { icon: ShoppingBag, label: "Orders", href: "/dashboard/orders", show: true },
    { icon: Users, label: "Customers", href: "/dashboard/customers", show: isAdmin },
    { icon: CreditCard, label: isAdmin ? "Transactions" : "Payments", href: "/dashboard/transactions", show: true },
    { icon: Star, label: "Reviews", href: "/dashboard/reviews", show: isAdmin },
    { icon: ImageIcon, label: "Banners", href: "/dashboard/banners", show: isAdmin },
    { icon: Mail, label: "Contact Messages", href: "/dashboard/contact-messages", show: isAdmin },
    { icon: BarChart3, label: "Analytics", href: "/dashboard/analytics", show: isAdmin },
    { icon: ShieldCheck, label: "Roles & Permissions", href: "/dashboard/roles", show: isSuperAdmin },
    { icon: Bell, label: "Notifications", href: "/dashboard/notifications", show: true },
    { icon: Heart, label: "Wishlist", href: "/wishlist", show: true },
    { icon: Truck, label: "Track Order", href: "/track-order", show: true },
    { icon: User, label: "Profile", href: "/dashboard/profile", show: true },
    { icon: Settings, label: "Settings", href: "/dashboard/settings", show: isAdmin },
  ].filter(item => item.show);

  const SidebarContent = () => (
    <>
      <div className="h-16 flex items-center justify-between px-4 border-b border-gray-200">
        {(isSidebarOpen || isMobileSidebarOpen) && (
          <Link href="/" className="flex items-center gap-2">
            <img src="/images/logo-icon.png" alt="Alhakeem Bookstore Logo" className="h-9 w-auto object-contain rounded-lg" />
            <span className="text-base font-black text-gray-900 tracking-tight">ALHAKEEM<span className="text-primary">BOOKS</span></span>
          </Link>
        )}
        <button 
          onClick={isMobileSidebarOpen ? toggleMobileSidebar : toggleSidebar} 
          className="p-2 rounded-lg hover:bg-gray-100 hidden md:block"
        >
          {isSidebarOpen ? <ChevronLeft className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
        </button>
        <button 
          onClick={toggleMobileSidebar} 
          className="p-2 rounded-lg hover:bg-gray-100 md:hidden"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
      </div>

      <nav className="flex-1 py-6 flex flex-col gap-2 px-3 overflow-y-auto scrollbar-none">
        {menuItems.map((item) => (
          <Link 
            key={item.href} 
            href={item.href}
            className={cn(
              "flex items-center px-3 py-3 rounded-xl transition-all duration-200 group relative",
              pathname === item.href 
                ? "bg-primary text-white shadow-md shadow-primary/20" 
                : "hover:bg-gray-100 text-gray-600",
              (!isSidebarOpen && !isMobileSidebarOpen) && "justify-center"
            )}
            title={(!isSidebarOpen && !isMobileSidebarOpen) ? item.label : undefined}
          >
            <item.icon className={cn("w-5 h-5 shrink-0", pathname === item.href ? "text-white" : "text-gray-500 group-hover:text-primary")} />
            {(isSidebarOpen || isMobileSidebarOpen) && <span className="ml-3 font-medium">{item.label}</span>}
          </Link>
        ))}
      </nav>

      <div className="p-4 border-t border-gray-200">
        <Link href="/" className={cn(
          "flex items-center w-full px-3 py-3 rounded-xl text-red-600 hover:bg-red-50 transition-colors group",
          (!isSidebarOpen && !isMobileSidebarOpen) && "justify-center"
        )}>
          <LogOut className="w-5 h-5 shrink-0 group-hover:scale-110 transition-transform" />
          {(isSidebarOpen || isMobileSidebarOpen) && <span className="ml-3 font-medium">Exit Dashboard</span>}
        </Link>
      </div>
    </>
  );

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 flex transition-colors duration-200 font-sans">
      
      {/* Desktop Sidebar */}
      <aside 
        className={cn(
          "fixed inset-y-0 left-0 z-50 bg-white border-r border-gray-200 transition-all duration-300 flex flex-col hidden md:flex",
          isSidebarOpen ? "w-64" : "w-20"
        )}
      >
        <SidebarContent />
      </aside>

      {/* Mobile Sidebar Overlay */}
      {isMobileSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden backdrop-blur-sm"
          onClick={toggleMobileSidebar}
        />
      )}

      {/* Mobile Sidebar */}
      <aside 
        className={cn(
          "fixed inset-y-0 left-0 z-50 bg-white w-64 border-r border-gray-200 transition-transform duration-300 flex flex-col md:hidden",
          isMobileSidebarOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <SidebarContent />
      </aside>

      {/* Main Content Wrapper */}
      <div className={cn(
        "flex-1 flex flex-col min-h-screen transition-all duration-300 w-full",
        isSidebarOpen ? "md:ml-64" : "md:ml-20"
      )}>
        
        {/* Top Header */}
        <header className="h-16 bg-white/80 backdrop-blur-md border-b border-gray-200 flex items-center justify-between px-4 sm:px-8 z-30 sticky top-0">
          <div className="flex items-center gap-4">
            <button 
              onClick={toggleMobileSidebar}
              className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="relative hidden sm:block">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input 
                type="text" 
                placeholder="Search anything..." 
                className="pl-10 pr-4 py-2 bg-gray-100 border border-transparent rounded-full text-sm focus:ring-2 focus:ring-primary focus:border-transparent w-64 outline-none transition-all"
              />
            </div>
          </div>
          
          <div className="flex items-center gap-2 sm:gap-4">
            <button 
              onClick={() => setIsDark(!isDark)}
              className="p-2 rounded-full hover:bg-gray-100 transition-colors"
            >
              {isDark ? <Sun className="w-5 h-5 text-yellow-500" /> : <Moon className="w-5 h-5 text-gray-600" />}
            </button>
            <div className="relative" ref={notificationRef}>
              <button 
                onClick={() => setIsNotificationOpen(!isNotificationOpen)}
                className="p-2 rounded-full hover:bg-gray-100 transition-colors relative"
              >
                <Bell className="w-5 h-5 text-gray-600" />
                {user?.unreadNotificationsCount > 0 && (
                  <span className="absolute top-1.5 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
                )}
              </button>
              
              {isNotificationOpen && (
                  <div className="absolute right-0 mt-2 w-80 bg-white border border-gray-100 rounded-xl shadow-lg py-2 z-[70] animate-in fade-in slide-in-from-top-2 duration-200">
                    <div className="px-4 py-2 border-b border-gray-100 mb-2 flex items-center justify-between">
                      <p className="text-sm font-semibold text-gray-900">Notifications</p>
                      <button className="text-xs text-primary hover:underline">Mark all as read</button>
                    </div>
                    
                    <div className="max-h-[300px] overflow-y-auto">
                      {user?.notifications?.length > 0 ? (
                        user.notifications.slice(0, 5).map((notif: any) => {
                          const isUnread = notif.is_read === 0 || notif.is_read === false;
                          return (
                            <Link href="/dashboard/notifications" key={notif.id} className="w-full flex items-start px-4 py-3 hover:bg-gray-50 transition-colors text-left border-b border-gray-50 last:border-0">
                              <div className={cn("w-2 h-2 rounded-full mt-1.5 shrink-0", isUnread ? "bg-primary" : "bg-transparent")} />
                              <div className="ml-3">
                                <p className={cn("text-sm", isUnread ? "font-semibold text-gray-900" : "font-medium text-gray-600")}>{notif.title || 'Notification'}</p>
                                <p className="text-xs text-gray-500 mt-0.5">{timeAgo(notif.created_at)}</p>
                              </div>
                            </Link>
                          );
                        })
                      ) : (
                        <div className="px-4 py-6 text-center text-gray-500 text-sm">
                          No recent notifications
                        </div>
                      )}
                    </div>
                    
                    <div className="border-t border-gray-100 mt-2 pt-2 px-4">
                      <Link href="/dashboard/notifications" onClick={() => setIsNotificationOpen(false)} className="block w-full text-center text-sm font-medium text-gray-600 hover:text-primary transition-colors py-1">View All</Link>
                    </div>
                  </div>
              )}
            </div>
            <div className="h-8 w-px bg-gray-200 mx-2 hidden sm:block"></div>
            <div className="relative" ref={userMenuRef}>
              <button 
                onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                className="flex items-center gap-3 hover:bg-gray-50 p-1.5 rounded-full sm:rounded-xl transition-colors pr-3 cursor-pointer"
              >
                <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white font-bold text-sm shadow-sm overflow-hidden border border-gray-200">
                  {user?.avatar ? (
                    <img src={`/storage/${user.avatar}`} alt="Avatar" className="w-full h-full object-cover" />
                  ) : (
                    user?.name?.charAt(0)?.toUpperCase() || 'U'
                  )}
                </div>
                <div className="hidden sm:block text-left">
                  <p className="text-sm font-semibold leading-none text-gray-900">{user?.name || 'Guest User'}</p>
                  <p className="text-xs text-gray-500 mt-1">{user?.roles?.[0]?.name || 'Customer'}</p>
                </div>
              </button>

              {isUserMenuOpen && (
                  <div className="absolute right-0 mt-2 w-56 bg-white border border-gray-100 rounded-xl shadow-lg py-2 z-[70] animate-in fade-in slide-in-from-top-2 duration-200">
                    <div className="px-4 py-3 border-b border-gray-100 mb-2">
                      <p className="text-sm font-semibold text-gray-900">{user?.name || 'Guest User'}</p>
                      <p className="text-xs text-gray-500 mt-0.5">{user?.email || 'No email'}</p>
                    </div>
                    
                    <Link href="/dashboard/profile" onClick={() => setIsUserMenuOpen(false)} className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-primary transition-colors">
                      <User className="w-4 h-4 mr-3" /> Account
                    </Link>
                    {isAdmin && (
                      <Link href="/dashboard/settings" onClick={() => setIsUserMenuOpen(false)} className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-primary transition-colors">
                        <Settings className="w-4 h-4 mr-3" /> Settings
                      </Link>
                    )}
                    <Link href="/dashboard/notifications" onClick={() => setIsUserMenuOpen(false)} className="w-full flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-primary transition-colors text-left">
                      <Bell className="w-4 h-4 mr-3" /> Notifications
                    </Link>
                    
                    <div className="border-t border-gray-100 mt-2 pt-2">
                      <Link href="/logout" method="post" as="button" className="w-full flex items-center px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors text-left">
                        <LogOut className="w-4 h-4 mr-3" /> Logout
                      </Link>
                    </div>
                  </div>
              )}
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-4 sm:p-8 overflow-x-hidden">
          <div className="w-full max-w-[1800px] mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
