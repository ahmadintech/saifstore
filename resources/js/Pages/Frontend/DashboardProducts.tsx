import { useState, useEffect } from "react";
import { Search, Filter, Download, Plus, MoreHorizontal, CheckCircle2, AlertTriangle, XCircle } from "lucide-react";
import { Link } from "@inertiajs/react";

export default function ProductsPage() {
  const [openAction, setOpenAction] = useState<number | null>(null);

  useEffect(() => {
    const handleClickOutside = () => setOpenAction(null);
    if (openAction !== null) {
      document.addEventListener("click", handleClickOutside);
    }
    return () => document.removeEventListener("click", handleClickOutside);
  }, [openAction]);

  const products = [
    { id: "PRD-001", name: "Things Fall Apart", category: "Fiction & Literature", price: "₦4,500.00", stock: 145, status: "In Stock" },
    { id: "PRD-002", name: "A5 Hardcover Notebook", category: "Stationery & School Supplies", price: "₦6,000.00", stock: 12, status: "Low Stock" },
    { id: "PRD-003", name: "Riyad as-Salihin", category: "Islamic Books", price: "₦8,500.00", stock: 0, status: "Out of Stock" },
    { id: "PRD-004", name: "The 7 Habits of Highly Effective People", category: "Non-Fiction", price: "₦9,000.00", stock: 56, status: "In Stock" },
    { id: "PRD-005", name: "Faber-Castell Fine Liner Pen Set", category: "Stationery & School Supplies", price: "₦3,500.00", stock: 200, status: "In Stock" },
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "In Stock":
        return <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400"><CheckCircle2 className="w-3.5 h-3.5" /> In Stock</span>;
      case "Low Stock":
        return <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400"><AlertTriangle className="w-3.5 h-3.5" /> Low Stock</span>;
      case "Out of Stock":
        return <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400"><XCircle className="w-3.5 h-3.5" /> Out of Stock</span>;
      default:
        return null;
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 w-full">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white">Products</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Manage your inventory, pricing, and product variations.</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 bg-white dark:bg-[#161b22] border border-gray-200 dark:border-gray-800 text-gray-700 dark:text-gray-300 px-5 py-2.5 rounded-xl font-medium hover:bg-gray-50 dark:hover:bg-gray-800 shadow-sm transition-colors">
            <Download className="w-4 h-4" /> Export
          </button>
          <Link href="/dashboard/products/add" className="flex items-center gap-2 bg-primary text-white px-5 py-2.5 rounded-xl font-medium hover:bg-primary/90 transition-colors shadow-sm">
            <Plus className="w-4 h-4" /> Add Product
          </Link>
        </div>
      </div>

      <div className="bg-white dark:bg-[#161b22] rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm overflow-hidden">
        <div className="p-4 sm:p-6 border-b border-gray-100 dark:border-gray-800 flex flex-col sm:flex-row items-center gap-4 justify-between">
          <div className="relative w-full sm:w-96">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input type="text" placeholder="Search products..." className="pl-10 pr-4 py-2.5 w-full bg-gray-50 dark:bg-[#0f1115] border border-gray-200 dark:border-gray-700 rounded-xl text-sm focus:ring-2 focus:ring-primary outline-none transition-all" />
          </div>
          <button className="w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-2.5 bg-gray-50 dark:bg-[#0f1115] border border-gray-200 dark:border-gray-700 rounded-xl text-sm font-medium hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
            <Filter className="w-4 h-4" /> Filters
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-gray-600 dark:text-gray-400">
            <thead className="bg-gray-50/50 dark:bg-[#0f1115]/50 text-xs uppercase font-bold tracking-wider text-gray-500 dark:text-gray-400 border-b border-gray-100 dark:border-gray-800">
              <tr>
                <th className="px-6 py-4">Product</th>
                <th className="px-6 py-4">Category</th>
                <th className="px-6 py-4 text-right">Price</th>
                <th className="px-6 py-4 text-right">Stock</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
              {products.map((product, idx) => (
                <tr key={idx} className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors group">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center text-gray-400 font-bold text-xs">IMG</div>
                      <div>
                        <p className="font-bold text-gray-900 dark:text-white group-hover:text-primary transition-colors cursor-pointer">{product.name}</p>
                        <p className="text-xs text-gray-500">{product.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">{product.category}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-right font-medium text-gray-900 dark:text-white">{product.price}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-right font-medium text-gray-900 dark:text-white">{product.stock}</td>
                  <td className="px-6 py-4 whitespace-nowrap">{getStatusBadge(product.status)}</td>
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
