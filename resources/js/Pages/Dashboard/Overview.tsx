import { DollarSign, ShoppingBag, Users, TrendingUp, ArrowUpRight, ArrowDownRight, MoreHorizontal, Package, Clock, CheckCircle2, Heart, Bell, ShieldCheck } from "lucide-react";
import DashboardLayout from '@/Layouts/DashboardLayout';
import { Head, Link } from '@inertiajs/react';
import { useWishlist } from '@/context/WishlistContext';

export default function DashboardHome({ isAdmin, stats, recentSales = [], topProducts = [], recentOrders = [] }: { isAdmin?: boolean, stats?: any, recentSales?: any[], topProducts?: any[], recentOrders?: any[] }) {
  const { wishlist } = useWishlist();
  
  if (isAdmin === false) {
    return (
      <>
        <Head title="My Dashboard" />
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-gradient-to-r from-primary/10 to-transparent p-6 rounded-2xl border border-primary/20">
            <div>
              <h1 className="text-3xl font-bold tracking-tight text-gray-900 flex items-center gap-2">
                Welcome back! <span className="text-2xl">👋</span>
              </h1>
              <p className="text-gray-600 mt-2">Here is a summary of your recent shopping activity and account status.</p>
              <div className="flex items-center gap-4 mt-4 text-sm font-medium text-gray-500">
                <span className="flex items-center gap-1.5"><ShieldCheck className="w-4 h-4 text-green-500" /> Account Secure</span>
                <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" /> Last login: Just now</span>
              </div>
            </div>
            <Link href="/shop" className="bg-primary text-white px-6 py-3 rounded-xl font-medium shadow-md hover:bg-primary/90 transition-all hover:-translate-y-0.5 whitespace-nowrap">
              Continue Shopping
            </Link>
          </div>

          {/* Customer Stats Grid */}
          <div className="grid gap-4 sm:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm transition-all hover:shadow-md hover:border-primary/20">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-medium text-gray-500 text-sm">Total Spent</h3>
                <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center">
                  <DollarSign className="w-5 h-5 text-blue-600" />
                </div>
              </div>
              <div className="text-3xl font-bold text-gray-900">{stats?.totalSpent || "₦0.00"}</div>
              <p className="mt-2 text-xs text-gray-400">Lifetime purchases</p>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm transition-all hover:shadow-md hover:border-primary/20">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-medium text-gray-500 text-sm">Total Orders</h3>
                <div className="w-10 h-10 rounded-full bg-purple-500/10 flex items-center justify-center">
                  <ShoppingBag className="w-5 h-5 text-purple-600" />
                </div>
              </div>
              <div className="text-3xl font-bold text-gray-900">{stats?.totalOrders || "0"}</div>
              <p className="mt-2 text-xs text-gray-400">Successfully placed orders</p>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm transition-all hover:shadow-md hover:border-primary/20">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-medium text-gray-500 text-sm">Active & Pending</h3>
                <div className="w-10 h-10 rounded-full bg-orange-500/10 flex items-center justify-center">
                  <Clock className="w-5 h-5 text-orange-600" />
                </div>
              </div>
              <div className="text-3xl font-bold text-gray-900">{stats?.pendingOrders || "0"}</div>
              <p className="mt-2 text-xs text-gray-400">Orders currently processing</p>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm transition-all hover:shadow-md hover:border-primary/20">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-medium text-gray-500 text-sm">Wishlist Items</h3>
                <div className="w-10 h-10 rounded-full bg-red-500/10 flex items-center justify-center">
                  <Heart className="w-5 h-5 text-red-600" />
                </div>
              </div>
              <div className="text-3xl font-bold text-gray-900">{wishlist.length}</div>
              <p className="mt-2 text-xs text-gray-400">Saved for later</p>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {/* Recent Orders List */}
            <div className="lg:col-span-2 bg-white p-6 sm:p-8 rounded-2xl border border-gray-100 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="font-bold text-lg text-gray-900">Recent Orders</h3>
                  <p className="text-sm text-gray-500 mt-1">Track the status of your latest purchases.</p>
                </div>
                <Link href="/dashboard/orders" className="text-sm font-medium text-primary hover:underline">
                  View All
                </Link>
              </div>

              {recentOrders.length > 0 ? (
                <div className="space-y-4">
                  {recentOrders.map((order, i) => (
                    <Link key={i} href={`/dashboard/orders/${order.id}`} className="flex items-center justify-between p-4 rounded-xl border border-gray-100 hover:border-primary/30 hover:bg-gray-50 transition-all group">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-lg bg-gray-100 flex items-center justify-center">
                          <Package className="w-6 h-6 text-gray-400 group-hover:text-primary transition-colors" />
                        </div>
                        <div>
                          <p className="font-bold text-gray-900 group-hover:text-primary transition-colors">Order #{order.id.substring(0,8).toUpperCase()}</p>
                          <p className="text-xs text-gray-500">{order.items_count} items • {order.date}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-gray-900">{order.amount}</p>
                        <p className={`text-[10px] uppercase font-bold tracking-wider mt-1 px-2 py-0.5 rounded inline-block ${order.status === 'Completed' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'}`}>
                          {order.status}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 bg-gray-50 rounded-xl border border-dashed border-gray-200">
                  <Package className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                  <p className="text-gray-500 font-medium">You haven't placed any orders yet.</p>
                  <Link href="/shop" className="mt-4 inline-block text-primary font-medium hover:underline">Start Shopping</Link>
                </div>
              )}
            </div>

            {/* Quick Actions & Notifications */}
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                <h3 className="font-bold text-lg text-gray-900 mb-4 flex items-center gap-2"><Bell className="w-5 h-5 text-primary" /> Notifications</h3>
                <div className="space-y-4">
                  <div className="p-3 bg-blue-50 border-l-4 border-blue-500 rounded-r-lg">
                    <p className="text-sm font-medium text-gray-900">Welcome to Alhakeem Book Store!</p>
                    <p className="text-xs text-gray-500 mt-1">Your account has been securely created.</p>
                  </div>
                  {stats?.pendingOrders > 0 && (
                    <div className="p-3 bg-orange-50 border-l-4 border-orange-500 rounded-r-lg">
                      <p className="text-sm font-medium text-gray-900">Order Processing</p>
                      <p className="text-xs text-gray-500 mt-1">You have {stats.pendingOrders} order(s) currently being processed.</p>
                    </div>
                  )}
                </div>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                <h3 className="font-bold text-lg text-gray-900 mb-4">Quick Links</h3>
                <div className="space-y-2">
                  <Link href="/dashboard/profile" className="block w-full text-left px-4 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50 hover:text-primary rounded-lg transition-colors border border-gray-100">
                    Edit Profile Details
                  </Link>
                  <Link href="/dashboard/settings" className="block w-full text-left px-4 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50 hover:text-primary rounded-lg transition-colors border border-gray-100">
                    Security & Passwords
                  </Link>
                  <Link href="/dashboard/transactions" className="block w-full text-left px-4 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50 hover:text-primary rounded-lg transition-colors border border-gray-100">
                    View Payment History
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </>
    );
  }

  // Admin Dashboard View
  const cardStats = [
    { title: "Total Revenue", value: stats?.revenue || "₦0.00", icon: DollarSign, trend: "+20.1%", trendUp: true },
    { title: "Orders", value: stats?.orders || "0", icon: ShoppingBag, trend: "+18.1%", trendUp: true },
    { title: "Active Customers", value: stats?.customers || "0", icon: Users, trend: "+19%", trendUp: true },
    { title: "Refunds", value: stats?.refunds || "0%", icon: TrendingUp, trend: "-1.2%", trendUp: false },
  ];

  const salesToDisplay = recentSales.length > 0 ? recentSales : [];

  return (
    <>
      <Head title="Admin Overview" />
      <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-gray-900">Admin Overview</h1>
            <p className="text-gray-500 mt-1">Welcome back. Here's what's happening today.</p>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid gap-4 sm:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {cardStats.map((stat, idx) => (
            <div key={idx} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm transition-all hover:shadow-md hover:border-primary/20">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-medium text-gray-500 text-sm">{stat.title}</h3>
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <stat.icon className="w-5 h-5 text-primary" />
                </div>
              </div>
              <div className="text-3xl font-bold text-gray-900">{stat.value}</div>
              <div className="flex items-center mt-3 text-sm">
                <span className={`flex items-center font-medium ${stat.trendUp ? 'text-green-600' : 'text-red-600'}`}>
                  {stat.trendUp ? <ArrowUpRight className="w-4 h-4 mr-1" /> : <ArrowDownRight className="w-4 h-4 mr-1" />}
                  {stat.trend}
                </span>
                <span className="text-gray-400 ml-2">vs last month</span>
              </div>
            </div>
          ))}
        </div>

        {/* Content Grid */}
        <div className="grid gap-6 lg:grid-cols-7">
          {/* Chart Area */}
          <div className="lg:col-span-4 bg-white p-6 sm:p-8 rounded-2xl border border-gray-100 shadow-sm">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h3 className="font-bold text-lg text-gray-900">Revenue Overview</h3>
                <p className="text-sm text-gray-500 mt-1">Monthly sales performance</p>
              </div>
              <select className="bg-gray-50 border border-gray-200 text-sm rounded-lg px-3 py-2 outline-none cursor-pointer hover:border-gray-300 transition-colors">
                <option>This Year</option>
                <option>Last Year</option>
              </select>
            </div>
            
            {/* CSS Mock Chart */}
            <div className="h-[250px] w-full flex items-end justify-between gap-1 sm:gap-2">
              {[40, 70, 45, 90, 65, 85, 100, 60, 80, 50, 75, 95].map((height, i) => (
                <div key={i} className="w-full bg-primary/10 rounded-t-md relative group">
                  <div 
                    className="absolute bottom-0 w-full bg-primary rounded-t-md transition-all duration-500 ease-out group-hover:bg-primary/80"
                    style={{ height: `${height}%` }}
                  ></div>
                  {/* Tooltip on hover */}
                  <div className="opacity-0 group-hover:opacity-100 absolute -top-10 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-xs py-1 px-2 rounded font-bold transition-opacity whitespace-nowrap z-10 pointer-events-none">
                    ₦{(height * 12000).toLocaleString()}
                  </div>
                </div>
              ))}
            </div>
            <div className="flex justify-between mt-4 text-xs font-medium text-gray-400 uppercase tracking-wider">
              <span>Jan</span><span className="hidden sm:inline">Feb</span><span>Mar</span><span className="hidden sm:inline">Apr</span><span>May</span><span className="hidden sm:inline">Jun</span>
              <span>Jul</span><span className="hidden sm:inline">Aug</span><span>Sep</span><span className="hidden sm:inline">Oct</span><span>Nov</span><span>Dec</span>
            </div>
          </div>

          {/* Recent Orders */}
          <div className="lg:col-span-3 bg-white p-6 sm:p-8 rounded-2xl border border-gray-100 shadow-sm flex flex-col">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h3 className="font-bold text-lg text-gray-900">Recent Sales</h3>
                <p className="text-sm text-gray-500 mt-1">Latest transactions across the store.</p>
              </div>
              <Link href="/dashboard/orders" className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <MoreHorizontal className="w-5 h-5 text-gray-500" />
              </Link>
            </div>
            
            <div className="space-y-6 flex-1">
              {salesToDisplay.map((sale, i) => (
                <div key={i} className="flex items-center justify-between group">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center text-sm font-bold text-primary ring-2 ring-white">
                      {sale.name.split(' ').map((n: string) => n[0]).join('')}
                    </div>
                    <div>
                      <p className="font-semibold text-sm text-gray-900 group-hover:text-primary transition-colors cursor-pointer">{sale.name}</p>
                      <p className="text-xs text-gray-500 truncate w-32 sm:w-48">{sale.email}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-sm text-gray-900">{sale.amount}</div>
                    <div className={`text-[10px] uppercase font-bold tracking-wider mt-1 ${sale.status === 'Completed' ? 'text-green-500' : sale.status === 'Processing' ? 'text-blue-500' : 'text-orange-500'}`}>
                      {sale.status}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recommended Section: Top Performing Products */}
        {topProducts && topProducts.length > 0 && (
          <div className="bg-white p-6 sm:p-8 rounded-2xl border border-gray-100 shadow-sm mt-8">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h3 className="font-bold text-lg text-gray-900">Top Performing Products</h3>
                <p className="text-sm text-gray-500 mt-1">Products currently holding the highest stock or popularity.</p>
              </div>
              <Link href="/dashboard/products" className="text-sm font-medium text-primary hover:text-primary/80 transition-colors">
                View Inventory &rarr;
              </Link>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {topProducts.map((product, idx) => (
                <Link key={idx} href={`/dashboard/products/${product.id}/edit`} className="group">
                  <div className="p-4 rounded-xl border border-gray-100 hover:border-primary/50 hover:shadow-md transition-all h-full bg-gray-50/50">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <Package className="w-6 h-6" />
                    </div>
                    <h4 className="font-bold text-gray-900 group-hover:text-primary transition-colors line-clamp-1">{product.name}</h4>
                    <p className="text-xs text-gray-500 mt-1 mb-3">{product.category}</p>
                    <div className="flex items-center justify-between pt-3 border-t border-gray-200/50">
                      <span className="font-bold text-gray-900">{product.price}</span>
                      <span className={`text-xs font-medium px-2 py-1 rounded-md ${product.stock > 0 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                        {product.stock} in stock
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

      </div>
    </>
  );
}

DashboardHome.layout = (page: any) => <DashboardLayout children={page} />;
