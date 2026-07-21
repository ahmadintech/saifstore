import { useState, useEffect } from "react";
import { Search, Filter, Download, MoreHorizontal, Mail, Phone, MapPin, ChevronLeft, ChevronRight, CheckCircle2, Star } from "lucide-react";

export default function CustomersPage() {
  const [openAction, setOpenAction] = useState<number | null>(null);

  useEffect(() => {
    const handleClickOutside = () => setOpenAction(null);
    if (openAction !== null) {
      document.addEventListener("click", handleClickOutside);
    }
    return () => document.removeEventListener("click", handleClickOutside);
  }, [openAction]);

  const customers = [
    { id: "CUS-001", name: "Olivia Martin", email: "olivia.martin@email.com", phone: "+1 (555) 123-4567", orders: 12, spent: "₦4,299.00", status: "Active", joined: "Jan 12, 2024" },
    { id: "CUS-002", name: "Jackson Lee", email: "jackson.lee@email.com", phone: "+1 (555) 987-6543", orders: 3, spent: "₦1,239.00", status: "Active", joined: "Feb 24, 2024" },
    { id: "CUS-003", name: "Isabella Nguyen", email: "isabella.nguyen@email.com", phone: "+1 (555) 456-7890", orders: 8, spent: "₦2,899.00", status: "VIP", joined: "Mar 05, 2024" },
    { id: "CUS-004", name: "William Kim", email: "will@email.com", phone: "+1 (555) 234-5678", orders: 1, spent: "₦99.00", status: "Inactive", joined: "Apr 18, 2024" },
    { id: "CUS-005", name: "Sofia Davis", email: "sofia.davis@email.com", phone: "+1 (555) 876-5432", orders: 5, spent: "₦839.00", status: "Active", joined: "May 22, 2024" },
    { id: "CUS-006", name: "Lucas Chen", email: "lucas.chen@email.com", phone: "+1 (555) 345-6789", orders: 15, spent: "₦5,849.00", status: "VIP", joined: "Jun 01, 2024" },
    { id: "CUS-007", name: "Mia Wong", email: "mia.wong@email.com", phone: "+1 (555) 765-4321", orders: 2, spent: "₦220.50", status: "Active", joined: "Jun 15, 2024" },
    { id: "CUS-008", name: "Ethan Smith", email: "ethan.smith@email.com", phone: "+1 (555) 432-1098", orders: 0, spent: "₦0.00", status: "Inactive", joined: "Jul 01, 2026" },
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Active":
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400">
            <CheckCircle2 className="w-3.5 h-3.5" /> Active
          </span>
        );
      case "VIP":
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400">
            <Star className="w-3.5 h-3.5" /> VIP
          </span>
        );
      case "Inactive":
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-400">
            Inactive
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 w-full">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white">Customers</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Manage your customer database and view their purchase history.</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 bg-white dark:bg-[#161b22] border border-gray-200 dark:border-gray-800 text-gray-700 dark:text-gray-300 px-5 py-2.5 rounded-xl font-medium hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors shadow-sm">
            <Download className="w-4 h-4" /> Export
          </button>
          <button className="flex items-center gap-2 bg-primary text-white px-5 py-2.5 rounded-xl font-medium hover:bg-primary/90 transition-colors shadow-sm">
            Add Customer
          </button>
        </div>
      </div>

      <div className="bg-white dark:bg-[#161b22] rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm overflow-hidden">
        {/* Table Controls */}
        <div className="p-4 sm:p-6 border-b border-gray-100 dark:border-gray-800 flex flex-col lg:flex-row items-center gap-4 justify-between">
          <div className="relative w-full lg:w-96">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search customers by name or email..." 
              className="pl-10 pr-4 py-2.5 w-full bg-gray-50 dark:bg-[#0f1115] border border-gray-200 dark:border-gray-700 rounded-xl text-sm focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
            />
          </div>
          <div className="flex items-center gap-3 w-full lg:w-auto">
            <button className="flex-1 lg:flex-none flex items-center justify-center gap-2 px-4 py-2.5 bg-gray-50 dark:bg-[#0f1115] border border-gray-200 dark:border-gray-700 rounded-xl text-sm font-medium hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
              <Filter className="w-4 h-4" /> More Filters
            </button>
            <select className="flex-1 lg:flex-none bg-gray-50 dark:bg-[#0f1115] border border-gray-200 dark:border-gray-700 rounded-xl text-sm px-4 py-2.5 outline-none hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors cursor-pointer appearance-none">
              <option>All Status</option>
              <option>Active</option>
              <option>VIP</option>
              <option>Inactive</option>
            </select>
          </div>
        </div>

        {/* Data Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-gray-600 dark:text-gray-400">
            <thead className="bg-gray-50/50 dark:bg-[#0f1115]/50 text-xs uppercase font-bold tracking-wider text-gray-500 dark:text-gray-400 border-b border-gray-100 dark:border-gray-800">
              <tr>
                <th className="px-6 py-4">Customer</th>
                <th className="px-6 py-4">Contact</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-center">Orders</th>
                <th className="px-6 py-4 text-right">Total Spent</th>
                <th className="px-6 py-4 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
              {customers.map((customer, idx) => (
                <tr key={idx} className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors group">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary/20 to-primary/5 dark:from-primary/30 dark:to-primary/10 flex items-center justify-center text-sm font-bold text-primary ring-2 ring-white dark:ring-[#161b22]">
                        {customer.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <p className="font-bold text-gray-900 dark:text-white group-hover:text-primary transition-colors cursor-pointer">{customer.name}</p>
                        <p className="text-xs text-gray-500">Joined {customer.joined}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="space-y-1 text-xs">
                      <div className="flex items-center gap-2"><Mail className="w-3.5 h-3.5 text-gray-400" /> {customer.email}</div>
                      <div className="flex items-center gap-2"><Phone className="w-3.5 h-3.5 text-gray-400" /> {customer.phone}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {getStatusBadge(customer.status)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-center font-medium text-gray-900 dark:text-white">
                    {customer.orders}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right font-bold text-gray-900 dark:text-white">
                    {customer.spent}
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

        {/* Pagination */}
        <div className="p-4 sm:p-6 border-t border-gray-100 dark:border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-500">
            Showing <span className="font-semibold text-gray-900 dark:text-white">1</span> to <span className="font-semibold text-gray-900 dark:text-white">8</span> of <span className="font-semibold text-gray-900 dark:text-white">12,234</span> customers
          </p>
          <div className="flex items-center gap-2">
            <button className="p-2 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 disabled:opacity-50 transition-colors" disabled>
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button className="w-8 h-8 rounded-lg bg-primary text-white font-medium text-sm flex items-center justify-center">1</button>
            <button className="w-8 h-8 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 font-medium text-sm flex items-center justify-center transition-colors">2</button>
            <button className="w-8 h-8 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 font-medium text-sm flex items-center justify-center transition-colors">3</button>
            <span className="px-1 text-gray-400">...</span>
            <button className="w-8 h-8 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 font-medium text-sm flex items-center justify-center transition-colors">152</button>
            <button className="p-2 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
