import { BarChart3, TrendingUp, Users, ArrowUpRight, ArrowDownRight, Activity } from "lucide-react";

export default function AnalyticsPage() {
  const metrics = [
    { title: "Total Page Views", value: "2.4M", trend: "+12.5%", isUp: true },
    { title: "Bounce Rate", value: "42.3%", trend: "-2.1%", isUp: true }, // Lower is better
    { title: "Avg. Session Duration", value: "3m 45s", trend: "+15s", isUp: true },
    { title: "Conversion Rate", value: "3.8%", trend: "-0.4%", isUp: false },
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 w-full">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white">Analytics</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Detailed insights into store traffic, conversions, and user behavior.</p>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {metrics.map((metric, idx) => (
          <div key={idx} className="bg-white dark:bg-[#161b22] p-6 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm">
            <h3 className="font-medium text-gray-500 dark:text-gray-400 text-sm mb-2">{metric.title}</h3>
            <div className="text-3xl font-bold text-gray-900 dark:text-white">{metric.value}</div>
            <div className={`flex items-center mt-3 text-sm font-medium ${metric.isUp ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
              {metric.isUp ? <ArrowUpRight className="w-4 h-4 mr-1" /> : <ArrowDownRight className="w-4 h-4 mr-1" />}
              {metric.trend}
            </div>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="bg-white dark:bg-[#161b22] p-6 sm:p-8 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <h3 className="font-bold text-lg text-gray-900 dark:text-white flex items-center gap-2">
              <Activity className="w-5 h-5 text-primary" /> Traffic Sources
            </h3>
          </div>
          <div className="space-y-4">
            {[
              { source: "Organic Search", percentage: 45, users: "12,450" },
              { source: "Direct", percentage: 25, users: "6,800" },
              { source: "Social Media", percentage: 20, users: "5,400" },
              { source: "Referral", percentage: 10, users: "2,700" },
            ].map((item, idx) => (
              <div key={idx}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="font-medium text-gray-900 dark:text-white">{item.source}</span>
                  <span className="text-gray-500 dark:text-gray-400">{item.users} users</span>
                </div>
                <div className="w-full bg-gray-100 dark:bg-gray-800 rounded-full h-2">
                  <div className="bg-primary h-2 rounded-full" style={{ width: `${item.percentage}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white dark:bg-[#161b22] p-6 sm:p-8 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <h3 className="font-bold text-lg text-gray-900 dark:text-white flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-primary" /> Top Selling Products
            </h3>
          </div>
          <div className="space-y-6">
            {[
              { name: "Premium Leather Sneakers", sales: "1,245 sold", revenue: "₦161,837" },
              { name: "Classic Cotton T-Shirt", sales: "980 sold", revenue: "₦29,390" },
              { name: "Minimalist Watch", sales: "450 sold", revenue: "₦89,550" },
            ].map((item, idx) => (
              <div key={idx} className="flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center font-bold text-gray-400 text-xs">IMG</div>
                  <div>
                    <h4 className="font-bold text-gray-900 dark:text-white text-sm">{item.name}</h4>
                    <p className="text-xs text-gray-500 dark:text-gray-400">{item.sales}</p>
                  </div>
                </div>
                <span className="font-bold text-gray-900 dark:text-white">{item.revenue}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
