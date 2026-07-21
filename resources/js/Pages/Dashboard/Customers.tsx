
import { useState, useEffect } from "react";
import { Search, Filter, Download, MoreHorizontal, Mail, Phone, MapPin, ChevronLeft, ChevronRight, CheckCircle2, Star } from "lucide-react";

import { Link, router } from "@inertiajs/react";
import toast from "react-hot-toast";

export default function CustomersPage({ customers }: { customers: any }) {
  const [openAction, setOpenAction] = useState<number | null>(null);
  const [deleteModal, setDeleteModal] = useState<string | null>(null);

  const confirmDelete = () => {
    if (deleteModal) {
      router.delete(`/dashboard/customers/${deleteModal}`, {
        onSuccess: () => {
          setDeleteModal(null);
          toast.success("Customer deleted successfully");
        }
      });
    }
  };

  useEffect(() => {
    const handleClickOutside = () => setOpenAction(null);
    if (openAction !== null) {
      document.addEventListener("click", handleClickOutside);
    }
    return () => document.removeEventListener("click", handleClickOutside);
  }, [openAction]);

  // Static array removed, using props.customers

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Active":
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium bg-green-100 text-green-800">
            <CheckCircle2 className="w-3.5 h-3.5" /> Active
          </span>
        );
      case "VIP":
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium bg-purple-100 text-purple-800">
            <Star className="w-3.5 h-3.5" /> VIP
          </span>
        );
      case "Inactive":
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-800">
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
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">Customers</h1>
          <p className="text-gray-500 mt-1">Manage your customer database and view their purchase history.</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 bg-white border border-gray-200 text-gray-700 px-5 py-2.5 rounded-xl font-medium hover:bg-gray-50 transition-colors shadow-sm">
            <Download className="w-4 h-4" /> Export
          </button>
          <Link href="/dashboard/customers/create" className="flex items-center gap-2 bg-primary text-white px-5 py-2.5 rounded-xl font-medium hover:bg-primary/90 transition-colors shadow-sm">
            Add Customer
          </Link>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        {/* Table Controls */}
        <div className="p-4 sm:p-6 border-b border-gray-100 flex flex-col lg:flex-row items-center gap-4 justify-between">
          <div className="relative w-full lg:w-96">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search customers by name or email..." 
              className="pl-10 pr-4 py-2.5 w-full bg-gray-50 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
            />
          </div>
          <div className="flex items-center gap-3 w-full lg:w-auto">
            <button className="flex-1 lg:flex-none flex items-center justify-center gap-2 px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm font-medium hover:bg-gray-100 transition-colors">
              <Filter className="w-4 h-4" /> More Filters
            </button>
            <select className="flex-1 lg:flex-none bg-gray-50 border border-gray-200 rounded-xl text-sm px-4 py-2.5 outline-none hover:bg-gray-100 transition-colors cursor-pointer appearance-none">
              <option>All Status</option>
              <option>Active</option>
              <option>VIP</option>
              <option>Inactive</option>
            </select>
          </div>
        </div>

        {/* Data Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-gray-600">
            <thead className="bg-gray-50/50 text-xs uppercase font-bold tracking-wider text-gray-500 border-b border-gray-100">
              <tr>
                <th className="px-6 py-4">Customer</th>
                <th className="px-6 py-4">Contact</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-center">Orders</th>
                <th className="px-6 py-4 text-right">Total Spent</th>
                <th className="px-6 py-4 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {(customers.data || []).map((customer: any, idx: number) => (
                <tr key={idx} className="hover:bg-gray-50 transition-colors group">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center text-sm font-bold text-primary ring-2 ring-white">
                        {customer.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <p className="font-bold text-gray-900 group-hover:text-primary transition-colors cursor-pointer">{customer.name}</p>
                        <p className="text-xs text-gray-500">Joined {new Date(customer.created_at).toLocaleDateString()}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="space-y-1 text-xs">
                      <div className="flex items-center gap-2"><Mail className="w-3.5 h-3.5 text-gray-400" /> {customer.email}</div>
                      <div className="flex items-center gap-2"><Phone className="w-3.5 h-3.5 text-gray-400" /> {customer.phone || 'N/A'}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {getStatusBadge(customer.status || 'Active')}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-center font-medium text-gray-900">
                    {customer.orders_count || 0}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right font-bold text-gray-900">
                    N/A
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
                          className="absolute right-0 top-full mt-1 w-36 bg-white border border-gray-100 rounded-lg shadow-xl z-50 flex flex-col overflow-hidden animate-in fade-in slide-in-from-top-1 duration-200"
                        >
                          <Link href={`/dashboard/customers/${customer.id}/edit`} className="px-4 py-2.5 text-left text-xs font-medium hover:bg-gray-50 text-gray-700 w-full block">View Details</Link>
                          <Link href={`/dashboard/customers/${customer.id}/edit`} className="px-4 py-2.5 text-left text-xs font-medium hover:bg-gray-50 text-primary w-full block">Edit</Link>
                          <button onClick={() => { setDeleteModal(customer.id); setOpenAction(null); }} className="px-4 py-2.5 text-left text-xs font-medium hover:bg-red-50 text-red-600 border-t border-gray-100 w-full">Delete</button>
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
        <div className="p-4 sm:p-6 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-500">
            Showing <span className="font-semibold text-gray-900">{customers.from || 0}</span> to <span className="font-semibold text-gray-900">{customers.to || 0}</span> of <span className="font-semibold text-gray-900">{customers.total || 0}</span> customers
          </p>
          <div className="flex items-center gap-2 flex-wrap">
            {customers.links && customers.links.map((link: any, i: number) => (
              <Link 
                key={i}
                href={link.url || '#'}
                className={`min-w-[2rem] h-8 px-2 rounded-lg font-medium text-sm flex items-center justify-center transition-colors ${link.active ? 'bg-primary text-white' : 'hover:bg-gray-50 border border-gray-200'} ${!link.url ? 'opacity-50 cursor-not-allowed' : ''}`}
                dangerouslySetInnerHTML={{ __html: link.label }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {deleteModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-sm overflow-hidden shadow-2xl animate-in zoom-in-95 duration-200">
            <div className="p-6 text-center">
              <div className="w-16 h-16 bg-red-100 text-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Delete Customer?</h3>
              <p className="text-sm text-gray-500">
                Are you sure you want to delete this customer? This action cannot be undone.
              </p>
            </div>
            <div className="bg-gray-50 px-6 py-4 flex gap-3 justify-end">
              <button 
                onClick={() => setDeleteModal(null)}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={confirmDelete}
                className="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-lg hover:bg-red-700 transition-colors"
              >
                Delete Forever
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
