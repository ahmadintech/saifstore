
import { useState, useEffect } from "react";
import { Search, Filter, MoreHorizontal, CreditCard, ArrowUpRight, ArrowDownRight, RefreshCcw, CheckCircle, Eye, X, MapPin, Package, Clock } from "lucide-react";
import { router } from "@inertiajs/react";

export default function TransactionsPage({ transactions = [], isUser = false }: { transactions?: any[], isUser?: boolean }) {
  const [openAction, setOpenAction] = useState<number | null>(null);
  const [viewTransaction, setViewTransaction] = useState<any | null>(null);

  const totalRevenue = transactions.filter(t => t.status === 'Success').reduce((sum, t) => sum + Number(t.amount), 0);
  const successCount = transactions.filter(t => t.status === 'Success').length;
  const totalCount = transactions.length;
  const successRate = totalCount > 0 ? Math.round((successCount / totalCount) * 100) : 0;
  const pendingCount = transactions.filter(t => t.status !== 'Success' && t.status !== 'Failed').length;

  useEffect(() => {
    const handleClickOutside = () => setOpenAction(null);
    if (openAction !== null) {
      document.addEventListener("click", handleClickOutside);
    }
    return () => document.removeEventListener("click", handleClickOutside);
  }, [openAction]);

  const verifyPayment = (id: string) => {
    if (confirm("Are you sure you want to mark this transaction as successful?")) {
      router.patch(`/dashboard/transactions/${id}/verify`);
      setOpenAction(null);
    }
  };

  // Static array removed, using props.transactions

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 w-full">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">{isUser ? 'Payments' : 'Transactions'}</h1>
          <p className="text-gray-500 mt-1">{isUser ? 'Track and manage your payment history.' : 'Monitor and manage all financial transactions.'}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm flex flex-col justify-center">
          <p className="text-sm font-medium text-gray-500 mb-1">Total {isUser ? 'Spent' : 'Revenue'}</p>
          <p className="text-2xl font-bold text-gray-900">₦{totalRevenue.toLocaleString()}</p>
        </div>
        <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm flex flex-col justify-center">
          <p className="text-sm font-medium text-gray-500 mb-1">Total Transactions</p>
          <p className="text-2xl font-bold text-gray-900">{totalCount}</p>
        </div>
        <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm flex flex-col justify-center">
          <p className="text-sm font-medium text-gray-500 mb-1">Success Rate</p>
          <p className="text-2xl font-bold text-green-600">{successRate}%</p>
        </div>
        <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm flex flex-col justify-center">
          <p className="text-sm font-medium text-gray-500 mb-1">Pending/Other</p>
          <p className="text-2xl font-bold text-orange-500">{pendingCount}</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-4 sm:p-6 border-b border-gray-100 flex flex-col sm:flex-row items-center gap-4 justify-between">
          <div className="relative w-full sm:w-96">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input type="text" placeholder="Search transactions..." className="pl-10 pr-4 py-2.5 w-full bg-gray-50 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-primary outline-none transition-all" />
          </div>
          <button className="w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm font-medium hover:bg-gray-100 transition-colors">
            <Filter className="w-4 h-4" /> Filters
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-gray-600">
            <thead className="bg-gray-50/50 text-xs uppercase font-bold tracking-wider text-gray-500 border-b border-gray-100">
              <tr>
                <th className="px-6 py-4">Transaction ID</th>
                {!isUser && <th className="px-6 py-4">Customer</th>}
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4">Payment Method</th>
                <th className="px-6 py-4 text-right">Amount</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {transactions.map((txn, idx) => (
                <tr key={idx} className="hover:bg-gray-50 transition-colors group">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="font-mono text-sm text-gray-900 bg-gray-50 px-2.5 py-1 rounded-md border border-gray-100">{txn.id?.substring(0, 8).toUpperCase()}</span>
                  </td>
                  {!isUser && (
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div>
                        <p className="font-medium text-gray-900">{txn.order?.user?.name || 'Guest'}</p>
                        <p className="text-xs text-gray-500">{txn.order?.user?.email || 'N/A'}</p>
                      </div>
                    </td>
                  )}
                  <td className="px-6 py-4 whitespace-nowrap text-gray-600">{new Date(txn.created_at).toLocaleDateString()}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="flex items-center gap-2"><CreditCard className="w-4 h-4 text-gray-400" /> {txn.payment_method}</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right font-bold text-gray-900">₦{Number(txn.amount).toFixed(2)}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {txn.status === "Success" && <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium bg-green-100 text-green-800"><ArrowUpRight className="w-3 h-3" /> Success</span>}
                    {txn.status === "Failed" && <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium bg-red-100 text-red-800"><ArrowDownRight className="w-3 h-3" /> Failed</span>}
                    {txn.status === "Refunded" && <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-800"><RefreshCcw className="w-3 h-3" /> Refunded</span>}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-center">
                    <div className="relative inline-block text-left">
                      <button 
                        onClick={(e) => { e.stopPropagation(); setOpenAction(openAction === idx ? null : idx); }}
                        className="p-2 hover:bg-gray-200 rounded-lg transition-colors inline-flex text-gray-400 hover:text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary/50 cursor-pointer"
                      >
                        <MoreHorizontal className="w-4 h-4" />
                      </button>
                      {openAction === idx && (
                        <div 
                          onClick={(e) => e.stopPropagation()}
                          className="absolute right-0 top-full mt-1 w-40 bg-white border border-gray-100 rounded-xl shadow-xl z-50 flex flex-col overflow-hidden animate-in fade-in slide-in-from-top-1 duration-200"
                        >
                          <button onClick={() => { setViewTransaction(txn); setOpenAction(null); }} className="px-4 py-2.5 text-left text-sm font-medium hover:bg-gray-50 text-gray-700 w-full flex items-center gap-2">
                            <Eye className="w-4 h-4" /> View Details
                          </button>
                          {!isUser && (
                            <>
                              {txn.status !== 'Success' && (
                                <button onClick={() => verifyPayment(txn.id)} className="px-4 py-2.5 text-left text-xs font-medium hover:bg-green-50 text-green-700 w-full flex items-center gap-2 border-b border-gray-100">
                                  <CheckCircle className="w-4 h-4" /> Verify Payment
                                </button>
                              )}
                            </>
                          )}
                        </div>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {viewTransaction && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-in fade-in duration-200" onClick={() => setViewTransaction(null)}>
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between p-6 border-b border-gray-100 sticky top-0 bg-white/95 backdrop-blur z-10">
              <div>
                <h2 className="text-xl font-bold text-gray-900">Transaction Details</h2>
                <p className="text-sm text-gray-500 font-mono mt-1">ID: {viewTransaction.id}</p>
              </div>
              <button onClick={() => setViewTransaction(null)} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>
            
            <div className="p-6 space-y-8">
              {/* Status Banner */}
              <div className={`p-4 rounded-xl flex items-center gap-3 ${viewTransaction.status === 'Success' ? 'bg-green-50 text-green-800' : 'bg-orange-50 text-orange-800'}`}>
                {viewTransaction.status === 'Success' ? <CheckCircle className="w-6 h-6" /> : <Clock className="w-6 h-6" />}
                <div>
                  <h3 className="font-bold text-lg">{viewTransaction.status}</h3>
                  <p className="text-sm opacity-80">Paid via {viewTransaction.payment_method} on {new Date(viewTransaction.created_at).toLocaleString()}</p>
                </div>
              </div>

              {/* Grid Details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <h4 className="text-sm font-semibold text-gray-900 flex items-center gap-2 mb-3"><Package className="w-4 h-4 text-gray-400" /> Order Information</h4>
                  <div className="bg-gray-50 rounded-xl p-4 space-y-2 text-sm border border-gray-100">
                    <p className="flex justify-between"><span className="text-gray-500">Order ID:</span> <span className="font-mono font-medium">{viewTransaction.order?.id?.substring(0,8)}</span></p>
                    <p className="flex justify-between"><span className="text-gray-500">Order Status:</span> <span className="font-medium">{viewTransaction.order?.status}</span></p>
                    <p className="flex justify-between"><span className="text-gray-500">Total Amount:</span> <span className="font-bold">₦{Number(viewTransaction.amount).toLocaleString()}</span></p>
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-gray-900 flex items-center gap-2 mb-3"><MapPin className="w-4 h-4 text-gray-400" /> Customer & Shipping</h4>
                  <div className="bg-gray-50 rounded-xl p-4 space-y-2 text-sm border border-gray-100">
                    <p className="flex justify-between"><span className="text-gray-500">Customer:</span> <span className="font-medium">{viewTransaction.order?.user?.name || 'Guest'}</span></p>
                    <p className="flex justify-between"><span className="text-gray-500">Email:</span> <span>{viewTransaction.order?.user?.email || 'N/A'}</span></p>
                    <p className="flex justify-between pt-2 border-t border-gray-200 mt-2"><span className="text-gray-500">Shipping:</span> <span className="font-medium">{viewTransaction.order?.shipping_location?.state || 'Standard'}</span></p>
                  </div>
                </div>
              </div>

              {/* Order Items */}
              {viewTransaction.order?.items && (
                <div>
                  <h4 className="text-sm font-semibold text-gray-900 mb-3 border-b border-gray-100 pb-2">Items Purchased</h4>
                  <div className="space-y-3">
                    {viewTransaction.order.items.map((item: any) => (
                      <div key={item.id} className="flex items-center justify-between p-3 bg-white border border-gray-100 rounded-xl hover:shadow-sm transition-all">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 rounded-lg bg-gray-100 overflow-hidden flex-shrink-0">
                            {item.product?.images?.[0]?.image_path ? (
                              <img src={`/storage/${item.product.images[0].image_path}`} alt={item.product.name} className="w-full h-full object-cover" />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center text-xs text-gray-400">Img</div>
                            )}
                          </div>
                          <div>
                            <p className="font-medium text-sm text-gray-900 line-clamp-1">{item.product?.name || 'Unknown Product'}</p>
                            <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
                          </div>
                        </div>
                        <p className="font-bold text-sm text-gray-900">₦{(item.price * item.quantity).toLocaleString()}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Admin Actions Footer */}
            {!isUser && viewTransaction.status !== 'Success' && (
              <div className="p-6 border-t border-gray-100 bg-gray-50 flex justify-end gap-3 sticky bottom-0">
                <button onClick={() => setViewTransaction(null)} className="px-5 py-2.5 rounded-xl text-sm font-medium text-gray-600 hover:bg-gray-200 transition-colors">Close</button>
                <button 
                  onClick={() => { verifyPayment(viewTransaction.id); setViewTransaction(null); }} 
                  className="px-5 py-2.5 rounded-xl text-sm font-bold bg-green-600 text-white hover:bg-green-700 shadow-sm flex items-center gap-2 transition-colors"
                >
                  <CheckCircle className="w-4 h-4" /> Manually Verify Payment
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
