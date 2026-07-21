import { useState, useEffect } from "react";
import { Search, Filter, MoreHorizontal, CreditCard, ArrowUpRight, ArrowDownRight, RefreshCcw } from "lucide-react";

export default function TransactionsPage() {
  const [openAction, setOpenAction] = useState<number | null>(null);

  useEffect(() => {
    const handleClickOutside = () => setOpenAction(null);
    if (openAction !== null) {
      document.addEventListener("click", handleClickOutside);
    }
    return () => document.removeEventListener("click", handleClickOutside);
  }, [openAction]);

  const transactions = [
    { id: "TXN-88219", orderId: "ORD-7352", customer: "Olivia Martin", date: "Jul 13, 2026, 14:30", amount: "₦1,999.00", method: "Visa •••• 4242", status: "Success" },
    { id: "TXN-88218", orderId: "ORD-7351", customer: "Jackson Lee", date: "Jul 12, 2026, 09:15", amount: "₦39.00", method: "PayPal", status: "Success" },
    { id: "TXN-88217", orderId: "ORD-7347", customer: "Lucas Chen", date: "Jul 09, 2026, 11:20", amount: "₦849.00", method: "Mastercard •••• 8812", status: "Refunded" },
    { id: "TXN-88216", orderId: "ORD-7345", customer: "Ethan Smith", date: "Jul 07, 2026, 16:45", amount: "₦45.00", method: "Apple Pay", status: "Failed" },
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 w-full">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white">Transactions</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Monitor all payment gateways and financial activities.</p>
        </div>
      </div>

      <div className="bg-white dark:bg-[#161b22] rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm overflow-hidden">
        <div className="p-4 sm:p-6 border-b border-gray-100 dark:border-gray-800 flex flex-col sm:flex-row items-center gap-4 justify-between">
          <div className="relative w-full sm:w-96">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input type="text" placeholder="Search transactions..." className="pl-10 pr-4 py-2.5 w-full bg-gray-50 dark:bg-[#0f1115] border border-gray-200 dark:border-gray-700 rounded-xl text-sm focus:ring-2 focus:ring-primary outline-none transition-all" />
          </div>
          <button className="w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-2.5 bg-gray-50 dark:bg-[#0f1115] border border-gray-200 dark:border-gray-700 rounded-xl text-sm font-medium hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
            <Filter className="w-4 h-4" /> Filters
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-gray-600 dark:text-gray-400">
            <thead className="bg-gray-50/50 dark:bg-[#0f1115]/50 text-xs uppercase font-bold tracking-wider text-gray-500 dark:text-gray-400 border-b border-gray-100 dark:border-gray-800">
              <tr>
                <th className="px-6 py-4">Transaction Details</th>
                <th className="px-6 py-4">Customer</th>
                <th className="px-6 py-4">Method</th>
                <th className="px-6 py-4 text-right">Amount</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
              {transactions.map((txn, idx) => (
                <tr key={idx} className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors group">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <p className="font-bold text-gray-900 dark:text-white cursor-pointer hover:text-primary">{txn.id}</p>
                      <p className="text-xs text-gray-500">Order: <span className="hover:underline cursor-pointer">{txn.orderId}</span> • {txn.date}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap font-medium text-gray-900 dark:text-white">{txn.customer}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="flex items-center gap-2"><CreditCard className="w-4 h-4 text-gray-400" /> {txn.method}</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right font-bold text-gray-900 dark:text-white">{txn.amount}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {txn.status === "Success" && <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400"><ArrowUpRight className="w-3 h-3" /> Success</span>}
                    {txn.status === "Failed" && <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400"><ArrowDownRight className="w-3 h-3" /> Failed</span>}
                    {txn.status === "Refunded" && <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-400"><RefreshCcw className="w-3 h-3" /> Refunded</span>}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-center">
                    <div className="relative inline-block text-left">
                      <button 
                        onClick={(e) => { e.stopPropagation(); setOpenAction(openAction === idx ? null : idx); }}
                        className="p-2 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-lg transition-colors inline-flex text-gray-400 hover:text-gray-900 dark:hover:text-white focus:outline-none focus:ring-2 focus:ring-primary/50 cursor-pointer"
                      >
                        <MoreHorizontal className="w-4 h-4" />
                      </button>
                      {openAction === idx && (
                        <div 
                          onClick={(e) => e.stopPropagation()}
                          className="absolute right-0 top-full mt-1 w-36 bg-white dark:bg-[#161b22] border border-gray-100 dark:border-gray-800 rounded-lg shadow-xl z-50 flex flex-col overflow-hidden animate-in fade-in slide-in-from-top-1 duration-200"
                        >
                          <button onClick={() => setOpenAction(null)} className="px-4 py-2.5 text-left text-xs font-medium hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300 w-full">View Details</button>
                          <button onClick={() => setOpenAction(null)} className="px-4 py-2.5 text-left text-xs font-medium hover:bg-gray-50 dark:hover:bg-gray-800 text-primary w-full">Edit</button>
                          <button onClick={() => setOpenAction(null)} className="px-4 py-2.5 text-left text-xs font-medium hover:bg-red-50 dark:hover:bg-red-900/10 text-red-600 dark:text-red-400 border-t border-gray-100 dark:border-gray-800 w-full">Delete</button>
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
    </div>
  );
}
