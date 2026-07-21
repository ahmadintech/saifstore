import { Link, router } from "@inertiajs/react";
import { ArrowLeft, PackageOpen, CheckCircle2, Clock, XCircle, CreditCard, ShoppingBag, User, MapPin } from "lucide-react";
import toast from "react-hot-toast";

export default function OrderShowPage({ order, isAdmin }: { order: any, isAdmin?: boolean }) {

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Completed":
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium bg-green-100 text-green-800">
            <CheckCircle2 className="w-4 h-4" /> Completed
          </span>
        );
      case "Processing":
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium bg-blue-100 text-blue-800">
            <Clock className="w-4 h-4" /> Processing
          </span>
        );
      case "Dispatched":
      case "Shipped":
      case "Out for Delivery":
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium bg-purple-100 text-purple-800">
            <PackageOpen className="w-4 h-4" /> {status}
          </span>
        );
      case "Pending":
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium bg-orange-100 text-orange-800">
            <Clock className="w-4 h-4" /> Pending
          </span>
        );
      case "Cancelled":
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium bg-red-100 text-red-800">
            <XCircle className="w-4 h-4" /> Cancelled
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Link href="/dashboard/orders" className="p-2 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors">
            <ArrowLeft className="w-5 h-5 text-gray-600" />
          </Link>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-gray-900 flex items-center gap-2">
              Order Details
            </h1>
            <p className="text-gray-500 mt-1 font-mono">#{order.id}</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          {isAdmin && (
            <select 
              className="bg-white border border-gray-200 text-gray-700 text-sm rounded-lg focus:ring-primary focus:border-primary block p-2"
              value={order.status}
              onChange={(e) => {
                router.patch(`/dashboard/orders/${order.id}/status`, { status: e.target.value }, {
                  preserveScroll: true,
                  onSuccess: () => toast.success("Order status updated!")
                });
              }}
            >
              <option value="Pending">Pending</option>
              <option value="Processing">Processing</option>
              <option value="Dispatched">Dispatched</option>
              <option value="Shipped">Shipped</option>
              <option value="Out for Delivery">Out for Delivery</option>
              <option value="Completed">Completed</option>
              <option value="Cancelled">Cancelled</option>
            </select>
          )}
          {!isAdmin && getStatusBadge(order.status)}
        </div>
      </div>

      {/* Progress Tracker for Customers */}
      {!isAdmin && order.status !== 'Cancelled' && (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-6">
          <h2 className="text-lg font-bold text-gray-900 mb-6">Order Progress</h2>
          <div className="relative">
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-gray-100 rounded-full overflow-hidden">
              <div 
                className="h-full bg-primary transition-all duration-500"
                style={{ 
                  width: order.status === 'Pending' ? '15%' : 
                         order.status === 'Processing' ? '30%' : 
                         order.status === 'Dispatched' ? '50%' : 
                         order.status === 'Shipped' ? '70%' : 
                         order.status === 'Out for Delivery' ? '85%' : 
                         order.status === 'Completed' ? '100%' : '0%' 
                }}
              />
            </div>
            <div className="relative flex justify-between">
              <div className="flex flex-col items-center gap-2 bg-white px-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white z-10 ${['Pending', 'Processing', 'Dispatched', 'Shipped', 'Out for Delivery', 'Completed'].includes(order.status) ? 'bg-primary' : 'bg-gray-200'}`}>
                  1
                </div>
                <span className="text-xs font-medium text-gray-600 hidden sm:block">Pending</span>
              </div>
              <div className="flex flex-col items-center gap-2 bg-white px-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white z-10 ${['Processing', 'Dispatched', 'Shipped', 'Out for Delivery', 'Completed'].includes(order.status) ? 'bg-primary' : 'bg-gray-200'}`}>
                  2
                </div>
                <span className="text-xs font-medium text-gray-600 hidden sm:block">Processing</span>
              </div>
              <div className="flex flex-col items-center gap-2 bg-white px-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white z-10 ${['Dispatched', 'Shipped', 'Out for Delivery', 'Completed'].includes(order.status) ? 'bg-primary' : 'bg-gray-200'}`}>
                  3
                </div>
                <span className="text-xs font-medium text-gray-600 hidden sm:block">Dispatched</span>
              </div>
              <div className="flex flex-col items-center gap-2 bg-white px-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white z-10 ${['Shipped', 'Out for Delivery', 'Completed'].includes(order.status) ? 'bg-primary' : 'bg-gray-200'}`}>
                  4
                </div>
                <span className="text-xs font-medium text-gray-600 hidden sm:block">Shipped</span>
              </div>
              <div className="flex flex-col items-center gap-2 bg-white px-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white z-10 ${['Out for Delivery', 'Completed'].includes(order.status) ? 'bg-primary' : 'bg-gray-200'}`}>
                  5
                </div>
                <span className="text-xs font-medium text-gray-600 hidden sm:block">Out for Delivery</span>
              </div>
              <div className="flex flex-col items-center gap-2 bg-white px-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white z-10 ${order.status === 'Completed' ? 'bg-green-500' : 'bg-gray-200'}`}>
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <span className="text-xs font-medium text-gray-600 hidden sm:block">Completed</span>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Order Items & Summary */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="p-5 sm:p-6 border-b border-gray-100 bg-gray-50/50 flex items-center gap-3">
              <div className="p-2 bg-primary/10 rounded-lg text-primary">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <h2 className="text-lg font-bold text-gray-900">Items Ordered</h2>
            </div>
            <div className="p-5 sm:p-6 space-y-4">
              {order.items?.map((item: any, i: number) => (
                <div key={i} className="flex flex-col sm:flex-row items-center gap-4 p-4 rounded-xl border border-gray-100 hover:border-primary/20 transition-colors bg-gray-50/30">
                  <img src={item.product?.images?.[0]?.image_path ? `/storage/${item.product.images[0].image_path}` : 'https://via.placeholder.com/400?text=No+Image'} className="w-20 h-20 rounded-xl object-cover bg-white shadow-sm" />
                  <div className="flex-1 text-center sm:text-left">
                    <h3 className="font-semibold text-gray-900 text-lg">{item.product?.name}</h3>
                    <p className="text-sm text-gray-500 mt-1">Unit Price: ₦{Number(item.price).toFixed(2)}</p>
                  </div>
                  <div className="text-center sm:text-right">
                    <p className="text-sm font-medium text-gray-500 bg-white px-3 py-1 rounded-lg shadow-sm border border-gray-100 inline-block mb-1">Qty: {item.quantity}</p>
                    <p className="text-lg font-bold text-primary block">₦{Number(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column - Customer & Payment Info */}
        <div className="space-y-6">
          {/* Customer Info */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="p-5 border-b border-gray-100 bg-gray-50/50 flex items-center gap-3">
              <div className="p-2 bg-blue-500/10 rounded-lg text-blue-600">
                <User className="w-5 h-5" />
              </div>
              <h2 className="text-lg font-bold text-gray-900">Customer Details</h2>
            </div>
            <div className="p-5 space-y-4">
              <div>
                <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">Name</p>
                <p className="font-semibold text-gray-900">{order.user?.name || 'Guest User'}</p>
              </div>
              <div>
                <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">Email Address</p>
                <p className="font-medium text-gray-700">{order.user?.email || 'N/A'}</p>
              </div>
              <div>
                <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">Phone Number</p>
                <p className="font-medium text-gray-700">{order.user?.phone || 'N/A'}</p>
              </div>
              <div>
                <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">Date Ordered</p>
                <p className="font-medium text-gray-700">{new Date(order.created_at).toLocaleString()}</p>
              </div>
            </div>
          </div>

          {/* Shipping Info */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="p-5 border-b border-gray-100 bg-gray-50/50 flex items-center gap-3">
              <div className="p-2 bg-orange-500/10 rounded-lg text-orange-600">
                <MapPin className="w-5 h-5" />
              </div>
              <h2 className="text-lg font-bold text-gray-900">Shipping Info</h2>
            </div>
            <div className="p-5">
              <p className="text-sm font-medium text-gray-900 mb-1">Destination State</p>
              <p className="text-gray-600">{order.shipping_location?.state || 'Unknown'}</p>
            </div>
          </div>

          {/* Payment Info */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="p-5 border-b border-gray-100 bg-gray-50/50 flex items-center gap-3">
              <div className="p-2 bg-green-500/10 rounded-lg text-green-600">
                <CreditCard className="w-5 h-5" />
              </div>
              <h2 className="text-lg font-bold text-gray-900">Payment Details</h2>
            </div>
            <div className="p-5 space-y-4">
              <div className="flex items-center justify-between pb-4 border-b border-gray-100">
                <p className="text-sm font-medium text-gray-500">Subtotal</p>
                <p className="font-semibold text-gray-900">₦{Number(order.total_amount).toFixed(2)}</p>
              </div>
              <div className="flex items-center justify-between pb-4 border-b border-gray-100">
                <p className="text-sm font-medium text-gray-500">Shipping</p>
                <p className="font-semibold text-green-600">Free</p>
              </div>
              <div className="flex items-center justify-between pt-2">
                <p className="text-base font-bold text-gray-900">Total Amount</p>
                <p className="text-xl font-black text-primary">₦{Number(order.total_amount).toFixed(2)}</p>
              </div>

              <div className="mt-6 pt-4 border-t border-gray-100 space-y-4">
                <div>
                  <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">Transaction Status</p>
                  <p className={`font-bold inline-block px-2 py-1 rounded bg-gray-50 ${order.transaction?.status === 'Success' ? 'text-green-600' : 'text-orange-500'}`}>
                    {order.transaction?.status || 'Pending'}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">Method</p>
                  <p className="font-medium text-gray-900">{order.transaction?.payment_method || 'N/A'}</p>
                </div>
                {order.transaction?.id && (
                  <div>
                    <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">Transaction ID</p>
                    <p className="font-mono text-sm text-gray-600 bg-gray-50 p-2 rounded-lg border border-gray-100 break-all">
                      {order.transaction.id}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
