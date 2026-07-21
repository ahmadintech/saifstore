import DashboardLayout from '@/Layouts/DashboardLayout';
import { Head } from '@inertiajs/react';
import { DollarSign, ShoppingBag, Users, TrendingUp, ArrowUpRight, ArrowDownRight, MoreHorizontal } from "lucide-react";

export default function Dashboard() {
  const stats = [
    { title: "Total Revenue", value: "₦45,231.89", icon: DollarSign, trend: "+20.1%", trendUp: true },
    { title: "Orders", value: "2,350", icon: ShoppingBag, trend: "+18.1%", trendUp: true },
    { title: "Active Customers", value: "12,234", icon: Users, trend: "+19%", trendUp: true },
    { title: "Refunds", value: "3.24%", icon: TrendingUp, trend: "-1.2%", trendUp: false },
  ];

  return (
    <>
      <Head title="Dashboard" />
      <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white">Overview</h1>
            <p className="text-gray-500 dark:text-gray-400 mt-1">Welcome back, John. Here's what's happening today.</p>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid gap-4 sm:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, idx) => (
            <div key={idx} className="bg-white dark:bg-[#161b22] p-6 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm transition-all hover:shadow-md">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-medium text-gray-500 dark:text-gray-400 text-sm">{stat.title}</h3>
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <stat.icon className="w-5 h-5 text-primary" />
                </div>
              </div>
              <div className="text-3xl font-bold text-gray-900 dark:text-white">{stat.value}</div>
              <div className="flex items-center mt-3 text-sm">
                <span className={`flex items-center font-medium ${stat.trendUp ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                  {stat.trendUp ? <ArrowUpRight className="w-4 h-4 mr-1" /> : <ArrowDownRight className="w-4 h-4 mr-1" />}
                  {stat.trend}
                </span>
                <span className="text-gray-400 dark:text-gray-500 ml-2">vs last month</span>
              </div>
            </div>
          ))}
        </div>

        {/* Content Grid */}
        <div className="grid gap-6 lg:grid-cols-7">
          {/* Chart Area */}
          <div className="lg:col-span-4 bg-white dark:bg-[#161b22] p-6 sm:p-8 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h3 className="font-bold text-lg text-gray-900 dark:text-white">Revenue Overview</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Monthly sales performance</p>
              </div>
              <select className="bg-gray-50 dark:bg-[#0f1115] border border-gray-200 dark:border-gray-700 text-sm rounded-lg px-3 py-2 outline-none">
                <option>This Year</option>
                <option>Last Year</option>
              </select>
            </div>
            
            {/* CSS Mock Chart */}
            <div className="h-[250px] w-full flex items-end justify-between gap-1 sm:gap-2">
              {[40, 70, 45, 90, 65, 85, 100, 60, 80, 50, 75, 95].map((height, i) => (
                <div key={i} className="w-full bg-primary/10 dark:bg-primary/5 rounded-t-md relative group">
                  <div 
                    className="absolute bottom-0 w-full bg-primary rounded-t-md transition-all duration-500 ease-out group-hover:bg-primary/80"
                    style={{ height: `${height}%` }}
                  ></div>
                  {/* Tooltip on hover */}
                  <div className="opacity-0 group-hover:opacity-100 absolute -top-10 left-1/2 -translate-x-1/2 bg-gray-900 dark:bg-white text-white dark:text-gray-900 text-xs py-1 px-2 rounded font-bold transition-opacity whitespace-nowrap z-10 pointer-events-none">
                    ${(height * 120).toFixed(0)}
                  </div>
                </div>
              ))}
            </div>
            <div className="flex justify-between mt-4 text-xs font-medium text-gray-400 dark:text-gray-500 uppercase tracking-wider">
              <span>Jan</span><span className="hidden sm:inline">Feb</span><span>Mar</span><span className="hidden sm:inline">Apr</span><span>May</span><span className="hidden sm:inline">Jun</span>
              <span>Jul</span><span className="hidden sm:inline">Aug</span><span>Sep</span><span className="hidden sm:inline">Oct</span><span>Nov</span><span>Dec</span>
            </div>
          </div>

          {/* Recent Orders */}
          <div className="lg:col-span-3 bg-white dark:bg-[#161b22] p-6 sm:p-8 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm flex flex-col">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h3 className="font-bold text-lg text-gray-900 dark:text-white">Recent Sales</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">You made 265 sales this month.</p>
              </div>
              <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors">
                <MoreHorizontal className="w-5 h-5 text-gray-500" />
              </button>
            </div>
            
            <div className="space-y-6 flex-1">
              {[
                { name: "Olivia Martin", email: "olivia.martin@email.com", amount: "+₦1,999.00", status: "Completed" },
                { name: "Jackson Lee", email: "jackson.lee@email.com", amount: "+₦39.00", status: "Processing" },
                { name: "Isabella Nguyen", email: "isabella.nguyen@email.com", amount: "+₦299.00", status: "Completed" },
                { name: "William Kim", email: "will@email.com", amount: "+₦99.00", status: "Completed" },
                { name: "Sofia Davis", email: "sofia.davis@email.com", amount: "+₦39.00", status: "Pending" },
              ].map((sale, i) => (
                <div key={i} className="flex items-center justify-between group">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary/20 to-primary/5 dark:from-primary/30 dark:to-primary/10 flex items-center justify-center text-sm font-bold text-primary ring-2 ring-white dark:ring-[#161b22]">
                      {sale.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <p className="font-semibold text-sm text-gray-900 dark:text-white group-hover:text-primary transition-colors cursor-pointer">{sale.name}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400 truncate w-32 sm:w-48">{sale.email}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-sm text-gray-900 dark:text-white">{sale.amount}</div>
                    <div className={`text-[10px] uppercase font-bold tracking-wider mt-1 ${sale.status === 'Completed' ? 'text-green-500' : sale.status === 'Processing' ? 'text-blue-500' : 'text-orange-500'}`}>
                      {sale.status}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

Dashboard.layout = (page: any) => <DashboardLayout children={page} />;
