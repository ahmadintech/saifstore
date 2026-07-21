import { Search, Plus, Image as ImageIcon, CheckCircle, Clock, AlertTriangle, X } from "lucide-react";
import { useForm, router } from "@inertiajs/react";
import { useState } from "react";
import toast from "react-hot-toast";

export default function BannersPage({ banners = [] }: { banners?: any[] }) {
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [deleteModal, setDeleteModal] = useState<string | null>(null);

  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const { data, setData, post, processing, reset, errors, clearErrors, transform } = useForm({
    title: '',
    position: 'Hero Main',
    image: null as File | null,
  });

  transform((data) => {
    const payload: any = { ...data };
    if (!payload.image) {
      delete payload.image;
    }
    return payload;
  });

  const handleEdit = (banner: any) => {
    setEditingId(banner.id);
    setPreviewUrl(banner.image_url);
    setData({
      title: banner.title,
      position: banner.position || 'Hero Main',
      image: null,
    });
    setShowForm(true);
    clearErrors();
  };

  const handleAdd = () => {
    setEditingId(null);
    setPreviewUrl(null);
    reset();
    setShowForm(true);
    clearErrors();
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingId) {
      post(`/dashboard/banners/${editingId}`, {
        preserveScroll: true,
        onSuccess: () => {
          reset();
          setPreviewUrl(null);
          setShowForm(false);
          setEditingId(null);
          toast.success("Banner updated successfully!");
        },
        onError: () => toast.error("Please check the form for errors.")
      });
    } else {
      post('/dashboard/banners', {
        preserveScroll: true,
        onSuccess: () => {
          reset();
          setPreviewUrl(null);
          setShowForm(false);
          toast.success("Banner created successfully!");
        },
        onError: () => toast.error("Please check the form for errors.")
      });
    }
  };

  const confirmDelete = () => {
    if (deleteModal) {
      router.delete(`/dashboard/banners/${deleteModal}`, {
        onSuccess: () => {
          setDeleteModal(null);
          toast.success("Banner deleted successfully!");
        }
      });
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 w-full">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">Banners</h1>
          <p className="text-gray-500 mt-1">Manage promotional banners and hero images across the store.</p>
        </div>
        <button onClick={() => showForm ? setShowForm(false) : handleAdd()} className="flex items-center gap-2 bg-primary text-white px-5 py-2.5 rounded-xl font-medium hover:bg-primary/90 transition-colors shadow-sm">
          <Plus className="w-4 h-4" /> {showForm ? 'Cancel' : 'Add New Banner'}
        </button>
      </div>

      {showForm && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl animate-in zoom-in-95 duration-200 flex flex-col max-h-[90vh]">
            <div className="flex justify-between items-center p-6 border-b border-gray-100">
              <h3 className="font-bold text-xl text-gray-900">{editingId ? 'Edit Banner' : 'Upload New Banner'}</h3>
              <button onClick={() => setShowForm(false)} className="text-gray-400 hover:text-gray-600 transition-colors">
                <X className="w-6 h-6" />
              </button>
            </div>
            
            <div className="p-6 overflow-y-auto">
              <form id="bannerForm" onSubmit={submit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Title</label>
                    <input type="text" value={data.title} onChange={e => setData('title', e.target.value)} required className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all" placeholder="e.g. Summer Sale" />
                    {errors.title && <p className="text-red-500 text-sm mt-1">{errors.title}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Position</label>
                    <select value={data.position} onChange={e => setData('position', e.target.value)} className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all">
                      <option>Hero Main</option>
                      <option>Hero Side Top</option>
                      <option>Hero Side Bottom</option>
                      <option>Mid Section 1</option>
                      <option>Mid Section 2</option>
                      <option>Mid Section Full</option>
                      <option>Shop Aside</option>
                      <option>Shop Full</option>
                    </select>
                    {errors.position && <p className="text-red-500 text-sm mt-1">{errors.position}</p>}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Image</label>
                  <div className="flex flex-col sm:flex-row gap-6 items-start">
                    {previewUrl && (
                      <div className="w-full sm:w-48 h-32 rounded-xl overflow-hidden border border-gray-200 shrink-0 bg-gray-50">
                        <img src={previewUrl} alt="Preview" className="w-full h-full object-cover" />
                      </div>
                    )}
                    <div className="flex-1 w-full">
                      <input 
                        type="file" 
                        accept="image/*" 
                        onChange={e => {
                          const file = e.target.files?.[0] || null;
                          setData('image', file);
                          if (file) {
                            setPreviewUrl(URL.createObjectURL(file));
                          }
                        }} 
                        className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-primary/10 file:text-primary hover:file:bg-primary/20 transition-colors" 
                        required={!editingId} 
                      />
                      {editingId && <p className="text-sm text-gray-500 mt-3 bg-gray-50 p-3 rounded-lg border border-gray-100">Leave blank to keep the current image.</p>}
                      {errors.image && <p className="text-red-500 text-sm mt-1">{errors.image}</p>}
                    </div>
                  </div>
                </div>
              </form>
            </div>
            
            <div className="p-6 border-t border-gray-100 bg-gray-50 flex justify-end gap-3">
              <button type="button" onClick={() => setShowForm(false)} className="px-6 py-2.5 rounded-xl font-medium text-gray-700 bg-white border border-gray-200 hover:bg-gray-50 transition-colors">
                Cancel
              </button>
              <button type="submit" form="bannerForm" disabled={processing} className="bg-primary text-white px-8 py-2.5 rounded-xl font-bold hover:bg-primary/90 disabled:opacity-50 transition-colors shadow-sm">
                {processing ? 'Saving...' : 'Save Banner'}
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {banners.map((banner, idx) => (
          <div key={idx} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden group">
            <div className="h-40 bg-gray-100 flex flex-col items-center justify-center text-gray-400 border-b border-gray-100 relative group-hover:bg-gray-200 transition-colors cursor-pointer overflow-hidden">
              {banner.image_url ? (
                <img src={banner.image_url} alt={banner.title} className="w-full h-full object-cover" />
              ) : (
                <>
                  <ImageIcon className="w-8 h-8 mb-2" />
                  <span className="text-xs font-bold tracking-widest">{banner.position}</span>
                </>
              )}
            </div>
            <div className="p-5">
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-bold text-gray-900">{banner.title}</h3>
                {banner.is_active ? (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[10px] uppercase font-bold tracking-wider bg-green-100 text-green-800">Active</span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[10px] uppercase font-bold tracking-wider bg-blue-100 text-blue-800">Draft</span>
                )}
              </div>
              <p className="text-sm text-gray-500 mb-4">Location: {banner.position}</p>
              <div className="flex items-center gap-2">
                <button onClick={() => handleEdit(banner)} className="flex-1 bg-gray-50 text-gray-700 py-2 rounded-lg text-sm font-medium hover:bg-gray-100 border border-gray-200 transition-colors">Edit</button>
                <button onClick={() => setDeleteModal(banner.id)} className="flex-1 text-red-600 hover:bg-red-50 py-2 rounded-lg text-sm font-medium transition-colors border border-transparent">Delete</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Delete Confirmation Modal */}
      {deleteModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-sm overflow-hidden shadow-2xl animate-in zoom-in-95 duration-200">
            <div className="p-6 text-center">
              <div className="w-16 h-16 bg-red-100 text-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <AlertTriangle className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Delete Banner?</h3>
              <p className="text-sm text-gray-500">
                Are you sure you want to delete this banner? It will be permanently removed from your storefront.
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
