import { useState } from "react";
import { Search, Package, Truck, CheckCircle2, MapPin } from "lucide-react";

export default function TrackOrderPage() {
  const [trackingNumber, setTrackingNumber] = useState("");
  const [isTracking, setIsTracking] = useState(false);

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    if (!trackingNumber) return;
    setIsTracking(true);
    // In a real app, you would fetch tracking data from your API here
    // For now, we mock the delay
    setTimeout(() => {
      setIsTracking(false);
    }, 1500);
  };

  return (
    <div className="bg-gray-50 min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 text-primary rounded-full mb-4">
            <Package className="w-8 h-8" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Track Your Order</h1>
          <p className="text-gray-600 max-w-lg mx-auto">
            Enter your order tracking number below to see the real-time status of your shipment.
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-8 mb-8">
          <form onSubmit={handleTrack} className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                value={trackingNumber}
                onChange={(e) => setTrackingNumber(e.target.value)}
                placeholder="Enter Tracking Number (e.g., ALHK-12345)"
                className="w-full pl-11 pr-4 py-4 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent outline-none text-base"
                required
              />
            </div>
            <button 
              type="submit" 
              disabled={isTracking || !trackingNumber}
              className="bg-primary text-white px-8 py-4 rounded-xl font-bold text-base hover:bg-primary/90 transition-colors disabled:opacity-70 whitespace-nowrap"
            >
              {isTracking ? 'Searching...' : 'Track Order'}
            </button>
          </form>
        </div>

        {/* Mock Tracking Result View - Normally conditionally rendered based on API response */}
        {trackingNumber && !isTracking && (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden animate-in fade-in slide-in-from-bottom-4">
            <div className="p-6 sm:p-8 border-b border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-sm text-gray-500 font-medium">Order Number</p>
                <p className="text-lg font-bold text-gray-900">{trackingNumber.toUpperCase()}</p>
              </div>
              <div className="text-left sm:text-right">
                <p className="text-sm text-gray-500 font-medium">Estimated Delivery</p>
                <p className="text-lg font-bold text-primary">Aug 21, 2026</p>
              </div>
            </div>
            
            <div className="p-6 sm:p-8">
              <div className="relative">
                {/* Progress Line */}
                <div className="absolute top-5 left-8 right-8 h-1 bg-gray-100 rounded-full z-0 hidden sm:block">
                  <div className="h-full bg-primary rounded-full w-1/2"></div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-4 gap-6 sm:gap-4 relative z-10">
                  {/* Step 1 */}
                  <div className="flex sm:flex-col items-center gap-4 sm:gap-2 text-center">
                    <div className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-5 h-5" />
                    </div>
                    <div className="text-left sm:text-center">
                      <p className="font-bold text-gray-900 text-sm">Order Placed</p>
                      <p className="text-xs text-gray-500 mt-0.5">Aug 18, 10:00 AM</p>
                    </div>
                  </div>

                  {/* Step 2 */}
                  <div className="flex sm:flex-col items-center gap-4 sm:gap-2 text-center">
                    <div className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center shrink-0">
                      <Package className="w-5 h-5" />
                    </div>
                    <div className="text-left sm:text-center">
                      <p className="font-bold text-gray-900 text-sm">Processing</p>
                      <p className="text-xs text-gray-500 mt-0.5">Aug 18, 2:30 PM</p>
                    </div>
                  </div>

                  {/* Step 3 */}
                  <div className="flex sm:flex-col items-center gap-4 sm:gap-2 text-center">
                    <div className="w-10 h-10 rounded-full bg-white border-2 border-primary text-primary flex items-center justify-center shrink-0 shadow-sm relative">
                      <div className="absolute -inset-1 bg-primary/20 rounded-full animate-ping opacity-75"></div>
                      <Truck className="w-5 h-5" />
                    </div>
                    <div className="text-left sm:text-center">
                      <p className="font-bold text-primary text-sm">In Transit</p>
                      <p className="text-xs text-gray-500 mt-0.5">Currently here</p>
                    </div>
                  </div>

                  {/* Step 4 */}
                  <div className="flex sm:flex-col items-center gap-4 sm:gap-2 text-center">
                    <div className="w-10 h-10 rounded-full bg-gray-100 text-gray-400 flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div className="text-left sm:text-center">
                      <p className="font-bold text-gray-400 text-sm">Delivered</p>
                      <p className="text-xs text-gray-400 mt-0.5">Pending</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
