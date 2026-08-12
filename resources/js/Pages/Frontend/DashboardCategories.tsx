import { useState, useEffect } from "react";
import { Search, Plus, MoreHorizontal, CheckCircle2, X, AlertTriangle, Trash2 } from "lucide-react";
import { toast } from "react-hot-toast";

export default function CategoriesPage() {
  const [categories, setCategories] = useState([
    { id: "CAT-1", name: "Fiction & Literature", items: 245, status: "Active", added: "Jan 12, 2026" },
    { id: "CAT-2", name: "Islamic Books", items: 892, status: "Active", added: "Jan 15, 2026" },
    { id: "CAT-3", name: "Stationery & School Supplies", items: 124, status: "Active", added: "Feb 02, 2026" },
    { id: "CAT-4", name: "Children's Books", items: 0, status: "Draft", added: "Jul 10, 2026" },
  ]);

  const [openAction, setOpenAction] = useState<number | null>(null);
  
  // Modals state
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [categoryToDelete, setCategoryToDelete] = useState<number | null>(null);

  // Form state
  const [newCatName, setNewCatName] = useState("");
  const [newCatStatus, setNewCatStatus] = useState("Active");

  // Handle clicking outside action dropdowns
  useEffect(() => {
    const handleClickOutside = () => setOpenAction(null);
    if (openAction !== null) {
      document.addEventListener("click", handleClickOutside);
    }
    return () => document.removeEventListener("click", handleClickOutside);
  }, [openAction]);

  const handleAddCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCatName.trim()) {
      toast.error("Category name is required");
      return;
    }
    
    const newCategory = {
      id: `CAT-${categories.length + 1}`,
      name: newCatName,
      items: 0,
      status: newCatStatus,
      added: new Date().toLocaleDateString("en-US", { month: 'short', day: '2-digit', year: 'numeric' })
    };
    
    setCategories([...categories, newCategory]);
    setIsAddModalOpen(false);
    setNewCatName("");
    setNewCatStatus("Active");
    toast.success(`${newCatName} category added successfully!`);
  };

  const confirmDelete = (idx: number) => {
    setCategoryToDelete(idx);
    setIsDeleteModalOpen(true);
    setOpenAction(null);
  };

  const handleDelete = () => {
    if (categoryToDelete !== null) {
      const catName = categories[categoryToDelete].name;
      const updated = categories.filter((_, i) => i !== categoryToDelete);
      setCategories(updated);
      setIsDeleteModalOpen(false);
      setCategoryToDelete(null);
      toast.success(`${catName} category deleted forever.`);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 w-full">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white">Categories</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Organize your products into collections.</p>
        </div>
        <button 
          onClick={() => setIsAddModalOpen(true)}
          className="flex items-center gap-2 bg-primary text-white px-5 py-2.5 rounded-xl font-medium hover:bg-primary/90 transition-colors shadow-sm"
        >
          <Plus className="w-4 h-4" /> Add Category
        </button>
      </div>

      <div className="bg-white dark:bg-[#161b22] rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm overflow-hidden">
        <div className="p-4 sm:p-6 border-b border-gray-100 dark:border-gray-800 flex flex-col sm:flex-row items-center gap-4 justify-between">
          <div className="relative w-full sm:w-96">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input type="text" placeholder="Search categories..." className="pl-10 pr-4 py-2.5 w-full bg-gray-50 dark:bg-[#0f1115] border border-gray-200 dark:border-gray-700 rounded-xl text-sm focus:ring-2 focus:ring-primary outline-none transition-all" />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-gray-600 dark:text-gray-400">
            <thead className="bg-gray-50/50 dark:bg-[#0f1115]/50 text-xs uppercase font-bold tracking-wider text-gray-500 dark:text-gray-400 border-b border-gray-100 dark:border-gray-800">
              <tr>
                <th className="px-6 py-4">Category Name</th>
                <th className="px-6 py-4 text-center">Items Count</th>
                <th className="px-6 py-4">Date Added</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
              {categories.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-gray-500">
                    No categories found. Click "Add Category" to create one.
                  </td>
                </tr>
              ) : categories.map((cat, idx) => (
                <tr key={idx} className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors group">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <p className="font-bold text-gray-900 dark:text-white">{cat.name}</p>
                    <p className="text-xs text-gray-500">{cat.id}</p>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-center font-medium text-gray-900 dark:text-white">
                    {cat.items}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {cat.added}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {cat.status === "Active" ? (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Active
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-400">
                        Draft
                      </span>
                    )}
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
                          <button onClick={() => { setOpenAction(null); toast("Editing coming soon!"); }} className="px-4 py-2.5 text-left text-xs font-medium hover:bg-gray-50 dark:hover:bg-gray-800 text-primary w-full">Edit Category</button>
                          <button onClick={() => confirmDelete(idx)} className="px-4 py-2.5 text-left text-xs font-medium hover:bg-red-50 dark:hover:bg-red-900/10 text-red-600 dark:text-red-400 border-t border-gray-100 dark:border-gray-800 w-full flex items-center gap-2"><Trash2 className="w-3.5 h-3.5" /> Delete</button>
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

      {/* Add Category Modal */}
      {isAddModalOpen && (
        <>
          <div className="fixed inset-0 bg-gray-900/50 dark:bg-black/60 backdrop-blur-sm z-[80]" onClick={() => setIsAddModalOpen(false)}></div>
          <div className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md bg-white dark:bg-[#161b22] rounded-2xl shadow-2xl z-[90] animate-in zoom-in-95 duration-200 overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 dark:border-gray-800">
              <h3 className="font-bold text-lg text-gray-900 dark:text-white">Add New Category</h3>
              <button onClick={() => setIsAddModalOpen(false)} className="p-2 text-gray-400 hover:text-gray-900 dark:hover:text-white rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleAddCategory} className="p-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-bold text-gray-900 dark:text-white mb-2">Category Name</label>
                  <input 
                    type="text" 
                    value={newCatName}
                    onChange={(e) => setNewCatName(e.target.value)}
                    placeholder="e.g. Winter Collection" 
                    className="w-full bg-gray-50 dark:bg-[#0f1115] border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-primary outline-none transition-all" 
                    autoFocus
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-900 dark:text-white mb-2">Status</label>
                  <select 
                    value={newCatStatus}
                    onChange={(e) => setNewCatStatus(e.target.value)}
                    className="w-full bg-gray-50 dark:bg-[#0f1115] border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-primary outline-none transition-all appearance-none cursor-pointer"
                  >
                    <option value="Active">Active</option>
                    <option value="Draft">Draft</option>
                  </select>
                </div>
              </div>
              <div className="mt-8 flex items-center justify-end gap-3">
                <button type="button" onClick={() => setIsAddModalOpen(false)} className="px-5 py-2.5 rounded-xl font-medium text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">Cancel</button>
                <button type="submit" className="px-5 py-2.5 rounded-xl font-medium bg-primary text-white hover:bg-primary/90 shadow-sm transition-colors">Save Category</button>
              </div>
            </form>
          </div>
        </>
      )}

      {/* Delete Confirmation Modal */}
      {isDeleteModalOpen && (
        <>
          <div className="fixed inset-0 bg-gray-900/50 dark:bg-black/60 backdrop-blur-sm z-[80]" onClick={() => setIsDeleteModalOpen(false)}></div>
          <div className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-sm bg-white dark:bg-[#161b22] rounded-2xl shadow-2xl z-[90] animate-in zoom-in-95 duration-200 p-6 text-center">
            <div className="w-16 h-16 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 rounded-full flex items-center justify-center mx-auto mb-4">
              <AlertTriangle className="w-8 h-8" />
            </div>
            <h3 className="font-bold text-xl text-gray-900 dark:text-white mb-2">Delete Category?</h3>
            <p className="text-gray-500 dark:text-gray-400 text-sm mb-6">
              Are you sure you want to delete <span className="font-bold text-gray-900 dark:text-white">"{categoryToDelete !== null ? categories[categoryToDelete].name : ''}"</span>? This action cannot be undone.
            </p>
            <div className="flex gap-3">
              <button onClick={() => setIsDeleteModalOpen(false)} className="flex-1 px-4 py-2.5 rounded-xl font-medium text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">Cancel</button>
              <button onClick={handleDelete} className="flex-1 px-4 py-2.5 rounded-xl font-medium text-white bg-red-600 hover:bg-red-700 shadow-sm transition-colors">Delete</button>
            </div>
          </div>
        </>
      )}

    </div>
  );
}
