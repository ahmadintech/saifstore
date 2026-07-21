import { useState, useEffect } from "react";
import { Search, Filter, Download, Plus, MoreHorizontal, CheckCircle2, AlertTriangle, XCircle, Trash2, X } from "lucide-react";
import { Link, router } from "@inertiajs/react";
import toast from "react-hot-toast";

export default function ProductsPage({ products = [] }: { products?: any[] }) {
  const [openAction, setOpenAction] = useState<number | null>(null);
  const [deleteModal, setDeleteModal] = useState<string | null>(null);

  useEffect(() => {
    const handleClickOutside = () => setOpenAction(null);
    if (openAction !== null) {
      document.addEventListener("click", handleClickOutside);
    }
    return () => document.removeEventListener("click", handleClickOutside);
  }, [openAction]);

  const confirmDelete = () => {
    if (deleteModal) {
      router.delete(`/dashboard/products/${deleteModal}`, {
        onSuccess: () => {
          setDeleteModal(null);
          toast.success("Product deleted successfully");
        }
      });
    }
  };

  const handleDeleteClick = (id: string) => {
    setDeleteModal(id);
    setOpenAction(null);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "In Stock":
        return <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium bg-green-100 text-green-800"><CheckCircle2 className="w-3.5 h-3.5" /> In Stock</span>;
      case "Low Stock":
        return <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium bg-orange-100 text-orange-800"><AlertTriangle className="w-3.5 h-3.5" /> Low Stock</span>;
      case "Out of Stock":
        return <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium bg-red-100 text-red-800"><XCircle className="w-3.5 h-3.5" /> Out of Stock</span>;
      default:
        return null;
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 w-full relative">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">Products</h1>
          <p className="text-gray-500 mt-1">Manage your inventory, pricing, and product variations.</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 bg-white border border-gray-200 text-gray-700 px-5 py-2.5 rounded-xl font-medium hover:bg-gray-50 shadow-sm transition-colors">
            <Download className="w-4 h-4" /> Export
          </button>
          <Link href="/dashboard/products/add" className="flex items-center gap-2 bg-primary text-white px-5 py-2.5 rounded-xl font-medium hover:bg-primary/90 transition-colors shadow-sm">
            <Plus className="w-4 h-4" /> Add Product
          </Link>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-4 sm:p-6 border-b border-gray-100 flex flex-col sm:flex-row items-center gap-4 justify-between">
          <div className="relative w-full sm:w-96">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input type="text" placeholder="Search products..." className="pl-10 pr-4 py-2.5 w-full bg-gray-50 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-primary outline-none transition-all" />
          </div>
          <button className="w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm font-medium hover:bg-gray-100 transition-colors">
            <Filter className="w-4 h-4" /> Filters
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-gray-600">
            <thead className="bg-gray-50/50 text-xs uppercase font-bold tracking-wider text-gray-500 border-b border-gray-100">
              <tr>
                <th className="px-6 py-4">Product</th>
                <th className="px-6 py-4">Category</th>
                <th className="px-6 py-4 text-right">Price</th>
                <th className="px-6 py-4 text-right">Stock</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {products.map((product, idx) => (
                <tr key={idx} className="hover:bg-gray-50 transition-colors group">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-4">
                      {product.images && product.images.length > 0 ? (
                        <img 
                          src={`/storage/${product.images[0].image_path}`} 
                          alt={product.name} 
                          className="w-12 h-12 rounded-lg object-cover border border-gray-200" 
                        />
                      ) : (
                        <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center text-gray-400 font-bold text-xs">IMG</div>
                      )}
                      <div>
                        <p className="font-bold text-gray-900 group-hover:text-primary transition-colors cursor-pointer">{product.name}</p>
                        <p className="text-xs text-gray-500">{product.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">{product.category?.name || 'N/A'}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-right font-medium text-gray-900">₦{product.price}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-right font-medium text-gray-900">{product.stock}</td>
                  <td className="px-6 py-4 whitespace-nowrap">{getStatusBadge(product.stock > 0 ? "In Stock" : "Out of Stock")}</td>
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
                          <Link href={`/product/${product.id}`} className="px-4 py-2.5 text-left text-xs font-medium hover:bg-gray-50 text-gray-700 w-full">View Details</Link>
                          <Link href={`/dashboard/products/${product.id}/edit`} className="px-4 py-2.5 text-left text-xs font-medium hover:bg-gray-50 text-primary w-full">Edit</Link>
                          <button onClick={() => handleDeleteClick(product.id)} className="px-4 py-2.5 text-left text-xs font-medium hover:bg-red-50 text-red-600 border-t border-gray-100 w-full">Delete</button>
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

      {/* Delete Confirmation Modal */}
      {deleteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-sm overflow-hidden shadow-2xl animate-in zoom-in-95 duration-200">
            <div className="p-6 text-center">
              <div className="w-16 h-16 bg-red-100 text-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Trash2 className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Delete Product?</h3>
              <p className="text-sm text-gray-500">
                Are you sure you want to delete this product? This action cannot be undone and will remove all associated data.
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
