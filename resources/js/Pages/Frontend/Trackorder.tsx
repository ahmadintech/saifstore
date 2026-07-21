import { useState } from "react";
import { Package, Truck, CheckCircle, Search } from "lucide-react";
import { cn } from "@/lib/utils";

export default function TrackOrderPage() {
  const [isTracking, setIsTracking] = useState(false);
  const [orderId, setOrderId] = useState("");

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    if (orderId) setIsTracking(true);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-16 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Track Your Order</h1>
          <p className="text-gray-600 text-lg">Enter your order details below to see the current status of your delivery.</p>
        </div>

        <div className="bg-white p-6 sm:p-10 rounded-2xl shadow-sm border border-gray-100 mb-12">
          <form onSubmit={handleTrack} className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <label htmlFor="orderId" className="block text-sm font-medium text-gray-700 mb-1">Order ID</label>
              <input 
                type="text" 
                id="orderId"
                placeholder="e.g. SF-10924"
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                value={orderId}
                onChange={(e) => setOrderId(e.target.value)}
                required
              />
            </div>
            <div className="flex-1">
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
              <input 
                type="email" 
                id="email"
                placeholder="your@email.com"
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                required
              />
            </div>
            <div className="flex items-end">
              <button type="submit" className="w-full sm:w-auto px-8 py-3 bg-primary text-white rounded-lg font-medium hover:bg-primary/90 transition-colors flex items-center justify-center">
                <Search className="w-4 h-4 mr-2" />
                Track
              </button>
            </div>
          </form>
        </div>

        {isTracking && (
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex justify-between items-center mb-8 border-b pb-6">
              <div>
                <h3 className="font-bold text-xl text-gray-900">Order #{orderId || "SF-10924"}</h3>
                <p className="text-gray-500 text-sm mt-1">Placed on July 10, 2026</p>
              </div>
              <div className="text-right">
                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
                  In Transit
                </span>
              </div>
            </div>

            <div className="relative">
              {/* Progress Bar Background */}
              <div className="absolute top-1/2 left-0 w-full h-1 bg-gray-200 -translate-y-1/2 rounded z-0 hidden sm:block"></div>
              {/* Active Progress */}
              <div className="absolute top-1/2 left-0 w-1/2 h-1 bg-primary -translate-y-1/2 rounded z-0 hidden sm:block transition-all duration-1000"></div>

              <div className="relative z-10 flex flex-col sm:flex-row justify-between gap-8 sm:gap-0">
                <div className="flex sm:flex-col items-center gap-4 sm:gap-2 text-center">
                  <div className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center shadow-md">
                    <CheckCircle className="w-5 h-5" />
                  </div>
                  <div className="text-left sm:text-center">
                    <p className="font-semibold text-gray-900">Order Placed</p>
                    <p className="text-xs text-gray-500">July 10, 09:30 AM</p>
                  </div>
                </div>

                <div className="flex sm:flex-col items-center gap-4 sm:gap-2 text-center">
                  <div className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center shadow-md">
                    <Package className="w-5 h-5" />
                  </div>
                  <div className="text-left sm:text-center">
                    <p className="font-semibold text-gray-900">Processing</p>
                    <p className="text-xs text-gray-500">July 11, 14:15 PM</p>
                  </div>
                </div>

                <div className="flex sm:flex-col items-center gap-4 sm:gap-2 text-center">
                  <div className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center shadow-md animate-pulse">
                    <Truck className="w-5 h-5" />
                  </div>
                  <div className="text-left sm:text-center">
                    <p className="font-semibold text-primary">In Transit</p>
                    <p className="text-xs text-gray-500">Expected: July 14</p>
                  </div>
                </div>

                <div className="flex sm:flex-col items-center gap-4 sm:gap-2 text-center opacity-50">
                  <div className="w-10 h-10 rounded-full bg-gray-200 text-gray-400 flex items-center justify-center">
                    <CheckCircle className="w-5 h-5" />
                  </div>
                  <div className="text-left sm:text-center">
                    <p className="font-medium text-gray-500">Delivered</p>
                    <p className="text-xs text-gray-400">Pending</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="mt-10 bg-blue-50 p-4 rounded-lg border border-blue-100 flex items-start gap-3">
              <Truck className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
              <div>
                <h4 className="font-semibold text-blue-900 text-sm">Latest Update</h4>
                <p className="text-blue-800 text-sm mt-1">Package has arrived at the local carrier facility and is out for delivery tomorrow.</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
