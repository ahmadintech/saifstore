import { BarChart3, TrendingUp, Users, ArrowUpRight, ArrowDownRight, Activity } from "lucide-react";

export default function AnalyticsPage({ metrics = [], statusDistribution = [], topProducts = [] }: any) {
  // If no data provided, use empty arrays

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 w-full">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">Analytics</h1>
          <p className="text-gray-500 mt-1">Detailed insights into store traffic, conversions, and user behavior.</p>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {metrics.map((metric, idx) => (
          <div key={idx} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
            <h3 className="font-medium text-gray-500 text-sm mb-2">{metric.title}</h3>
            <div className="text-3xl font-bold text-gray-900">{metric.value}</div>
            <div className={`flex items-center mt-3 text-sm font-medium ${metric.isUp ? 'text-green-600' : 'text-red-600'}`}>
              {metric.isUp ? <ArrowUpRight className="w-4 h-4 mr-1" /> : <ArrowDownRight className="w-4 h-4 mr-1" />}
              {metric.trend}
            </div>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="bg-white p-6 sm:p-8 rounded-2xl border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <h3 className="font-bold text-lg text-gray-900 flex items-center gap-2">
              <Activity className="w-5 h-5 text-primary" /> Order Status Distribution
            </h3>
          </div>
          <div className="space-y-4">
            {statusDistribution.map((item: any, idx: number) => (
              <div key={idx}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="font-medium text-gray-900">{item.source || item.status}</span>
                  <span className="text-gray-500">{item.users} orders</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-2">
                  <div className={`h-2 rounded-full ${item.source === 'Completed' ? 'bg-green-500' : item.source === 'Cancelled' ? 'bg-red-500' : 'bg-primary'}`} style={{ width: `${item.percentage}%` }}></div>
                </div>
              </div>
            ))}
            {statusDistribution.length === 0 && (
              <p className="text-gray-500 text-sm text-center py-4">No order data available yet.</p>
            )}
          </div>
        </div>

        <div className="bg-white p-6 sm:p-8 rounded-2xl border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <h3 className="font-bold text-lg text-gray-900 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-primary" /> Top Selling Products
            </h3>
          </div>
          <div className="space-y-6">
            {topProducts.map((item: any, idx: number) => (
              <div key={idx} className="flex justify-between items-center">
                <div className="flex items-center gap-3">
                  {item.image ? (
                    <img src={item.image} alt={item.name} className="w-10 h-10 bg-gray-100 rounded-lg object-cover" />
                  ) : (
                    <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center font-bold text-gray-400 text-xs">IMG</div>
                  )}
                  <div>
                    <h4 className="font-bold text-gray-900 text-sm">{item.name}</h4>
                    <p className="text-xs text-gray-500">{item.sales}</p>
                  </div>
                </div>
                <span className="font-bold text-gray-900">{item.revenue}</span>
              </div>
            ))}
            {topProducts.length === 0 && (
              <p className="text-gray-500 text-sm text-center py-4">No product sales yet.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
