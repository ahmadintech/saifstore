import { useState, useRef, useEffect } from "react";
import { UploadCloud, Plus, X, ArrowLeft, Save } from "lucide-react";
import { Link, useForm } from "@inertiajs/react";
import { cn } from "@/lib/utils";
import toast from "react-hot-toast";

export default function ProductCreate({ categories = [], product = null }: { categories: any[], product?: any }) {
  const [activeTab, setActiveTab] = useState("general");
  
  const { data, setData, post, processing, errors } = useForm({
    name: product?.name || "",
    category_id: product?.category_id || "",
    brand: product?.brand || "",
    price: product?.price || "",
    stock: product?.stock || "",
    description: product?.description || "",
    status: product?.status || "Draft",
    visibility: product?.visibility || "Hidden",
    shipping_info: product?.shipping_info || "Free Shipping On orders over ₦50",
    warranty_info: product?.warranty_info || "1 year guarantee",
    return_policy: product?.return_policy || "30-day return policy",
    specifications: product?.specifications?.length > 0 ? product.specifications : [{ key: "Material", value: "" }],
    images: [] as File[],
  });

  const editorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (editorRef.current && editorRef.current.innerHTML !== data.description) {
      editorRef.current.innerHTML = data.description;
    }
  }, [activeTab]);

  const addSpec = () => setData('specifications', [...data.specifications, { key: "", value: "" }]);
  const removeSpec = (index: number) => setData('specifications', data.specifications.filter((_, i) => i !== index));

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setData('images', [...data.images, ...Array.from(e.target.files)]);
    }
  };

  const removeImage = (index: number) => {
    setData('images', data.images.filter((_, i) => i !== index));
  };

  const handleFormatting = (tool: string) => {
    // Prevent default to avoid losing focus
    switch (tool) {
      case 'B': document.execCommand('bold', false); break;
      case 'I': document.execCommand('italic', false); break;
      case 'U': document.execCommand('underline', false); break;
      case 'Link': 
        const url = prompt('Enter the link URL:');
        if (url) document.execCommand('createLink', false, url);
        break;
      case 'List': document.execCommand('insertUnorderedList', false); break;
    }
    
    if (editorRef.current) {
      setData('description', editorRef.current.innerHTML);
    }
  };

  const handleSubmit = (e: React.FormEvent, publish = true) => {
    e.preventDefault();
    const url = product ? `/dashboard/products/${product.id}` : '/dashboard/products';
    
    post(url, {
      forceFormData: true,
      onBefore: () => {
        // Unfortunately useForm.transform doesn't have access to the publish variable easily in this scope if we just call it once,
        // so we can dynamically set it here before submitting if we use standard data setting, but Inertia's transform is best set right before post.
      },
      transform: (data) => ({
        ...data,
        status: publish ? 'Published' : 'Draft',
        // Filter out empty specs so they don't trigger validation errors
        specifications: data.specifications.filter((s: any) => s.key.trim() !== "" && s.value.trim() !== "")
      }),
      onSuccess: () => toast.success(product ? 'Product updated successfully!' : 'Product created successfully!'),
      onError: (err) => {
        const firstError = Object.values(err)[0];
        toast.error(firstError || 'Failed to save product. Check fields.');
        console.error(err);
      }
    });
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 w-full max-w-6xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <Link href="/dashboard/products" className="p-2 hover:bg-gray-100 rounded-full transition-colors">
              <ArrowLeft className="w-5 h-5 text-gray-500" />
            </Link>
            <h1 className="text-3xl font-bold tracking-tight text-gray-900">{product ? "Edit Product" : "Add Product"}</h1>
          </div>
          <p className="text-gray-500 mt-1 ml-10">{product ? "Update your product details." : "Create a new product listing in your store."}</p>
        </div>
        <div className="flex gap-3">
          <button 
            type="button"
            onClick={(e) => handleSubmit(e, false)}
            disabled={processing}
            className="flex items-center gap-2 bg-white border border-gray-200 text-gray-700 px-5 py-2.5 rounded-xl font-medium hover:bg-gray-50 transition-colors shadow-sm disabled:opacity-50"
          >
            Save Draft
          </button>
          <button 
            type="button"
            onClick={(e) => handleSubmit(e, true)}
            disabled={processing}
            className="flex items-center gap-2 bg-primary text-white px-6 py-2.5 rounded-xl font-medium hover:bg-primary/90 transition-colors shadow-sm disabled:opacity-50"
          >
            <Save className="w-4 h-4" /> Publish Product
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Form Fields & Tabs */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="flex overflow-x-auto border-b border-gray-100 scrollbar-none">
              {['general', 'description', 'specifications', 'policies'].map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={cn(
                    "px-6 py-4 text-sm font-bold uppercase tracking-wider whitespace-nowrap transition-colors",
                    activeTab === tab
                      ? "text-primary border-b-2 border-primary bg-primary/5"
                      : "text-gray-500 hover:bg-gray-50 hover:text-gray-900"
                  )}
                >
                  {tab}
                </button>
              ))}
            </div>

            <div className="p-6 sm:p-8">
              {activeTab === 'general' && (
                <div className="space-y-6 animate-in fade-in duration-300">
                  <div>
                    <label className="block text-sm font-bold text-gray-900 mb-2">Product Name</label>
                    <input 
                      type="text" 
                      placeholder="e.g. Things Fall Apart"
                      value={data.name}
                      onChange={(e) => setData('name', e.target.value)}
                      className={cn("w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-primary outline-none transition-all", errors.name && "border-red-500")}
                    />
                    {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-bold text-gray-900 mb-2">Category</label>
                      <select 
                        value={data.category_id}
                        onChange={(e) => setData('category_id', e.target.value)}
                        className={cn("w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-primary outline-none transition-all appearance-none cursor-pointer", errors.category_id && "border-red-500")}
                      >
                        <option value="">Select Category</option>
                        {categories.map((cat) => (
                          <option key={cat.id} value={cat.id}>{cat.name}</option>
                        ))}
                      </select>
                      {errors.category_id && <p className="text-red-500 text-xs mt-1">{errors.category_id}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-900 mb-2">Brand</label>
                      <input 
                        type="text" 
                        placeholder="e.g. Penguin Books, Faber-Castell"
                        value={data.brand}
                        onChange={(e) => setData('brand', e.target.value)}
                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-primary outline-none transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-bold text-gray-900 mb-2">Price (₦)</label>
                      <input 
                        type="number" 
                        placeholder="0.00" 
                        value={data.price}
                        onChange={(e) => setData('price', e.target.value)}
                        className={cn("w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-primary outline-none transition-all", errors.price && "border-red-500")}
                      />
                      {errors.price && <p className="text-red-500 text-xs mt-1">{errors.price}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-900 mb-2">Stock Quantity</label>
                      <input 
                        type="number" 
                        placeholder="100" 
                        value={data.stock}
                        onChange={(e) => setData('stock', e.target.value)}
                        className={cn("w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-primary outline-none transition-all", errors.stock && "border-red-500")}
                      />
                      {errors.stock && <p className="text-red-500 text-xs mt-1">{errors.stock}</p>}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'description' && (
                <div className="space-y-4 animate-in fade-in duration-300">
                  <label className="block text-sm font-bold text-gray-900 mb-2">Product Description</label>
                  <div className="border border-gray-200 rounded-xl overflow-hidden bg-gray-50">
                    <div className="flex items-center gap-1 p-2 border-b border-gray-200 bg-white">
                      {['B', 'I', 'U', 'Link', 'List'].map((tool) => (
                        <button 
                          type="button" 
                          key={tool} 
                          onMouseDown={(e) => { e.preventDefault(); handleFormatting(tool); }}
                          className="px-3 py-1.5 text-sm font-medium text-gray-600 hover:bg-gray-100 rounded transition-colors"
                        >
                          {tool}
                        </button>
                      ))}
                    </div>
                    <div 
                      ref={editorRef}
                      className="w-full bg-white px-4 py-4 text-sm focus:outline-none min-h-[300px] max-h-[500px] overflow-y-auto prose max-w-none"
                      contentEditable
                      onInput={() => {
                        if (editorRef.current) setData('description', editorRef.current.innerHTML);
                      }}
                      onBlur={() => {
                        if (editorRef.current) setData('description', editorRef.current.innerHTML);
                      }}
                    />
                  </div>
                </div>
              )}

              {activeTab === 'specifications' && (
                <div className="space-y-4 animate-in fade-in duration-300">
                  <div className="flex items-center justify-between mb-4">
                    <label className="block text-sm font-bold text-gray-900">Technical Specifications</label>
                    <button type="button" onClick={addSpec} className="text-sm font-medium text-primary hover:underline flex items-center gap-1">
                      <Plus className="w-4 h-4" /> Add Row
                    </button>
                  </div>
                  
                  <div className="space-y-3">
                    {data.specifications.map((spec, idx) => (
                      <div key={idx} className="flex items-center gap-3 group">
                        <input 
                          type="text" 
                          placeholder="Key (e.g. Material)" 
                          value={spec.key}
                          onChange={(e) => {
                            const newSpecs = [...data.specifications];
                            newSpecs[idx].key = e.target.value;
                            setData('specifications', newSpecs);
                          }}
                          className="w-1/3 bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-primary outline-none transition-all" 
                        />
                        <input 
                          type="text" 
                          placeholder="Value (e.g. 100% Cotton)" 
                          value={spec.value}
                          onChange={(e) => {
                            const newSpecs = [...data.specifications];
                            newSpecs[idx].value = e.target.value;
                            setData('specifications', newSpecs);
                          }}
                          className="flex-1 bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-primary outline-none transition-all" 
                        />
                        <button type="button" onClick={() => removeSpec(idx)} className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors opacity-0 group-hover:opacity-100">
                          <X className="w-5 h-5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'policies' && (
                <div className="space-y-6 animate-in fade-in duration-300">
                  <div>
                    <label className="block text-sm font-bold text-gray-900 mb-2">Shipping Information</label>
                    <input 
                      type="text" 
                      placeholder="e.g. Free Shipping On orders over ₦50" 
                      value={data.shipping_info}
                      onChange={(e) => setData('shipping_info', e.target.value)}
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-primary outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-900 mb-2">Warranty Information</label>
                    <input 
                      type="text" 
                      placeholder="e.g. 1 year guarantee" 
                      value={data.warranty_info}
                      onChange={(e) => setData('warranty_info', e.target.value)}
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-primary outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-900 mb-2">Return Policy</label>
                    <input 
                      type="text" 
                      placeholder="e.g. 30-day return policy" 
                      value={data.return_policy}
                      onChange={(e) => setData('return_policy', e.target.value)}
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-primary outline-none transition-all"
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Column: Images */}
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h3 className="text-sm font-bold text-gray-900 mb-4">Product Images</h3>
            
            <label className="border-2 border-dashed border-gray-200 rounded-xl p-8 flex flex-col items-center justify-center text-center hover:bg-gray-50 transition-colors cursor-pointer group">
              <input type="file" multiple accept="image/*" onChange={handleImageChange} className="hidden" />
              <div className="w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <UploadCloud className="w-6 h-6" />
              </div>
              <p className="text-sm font-bold text-gray-900 mb-1">Click to upload images</p>
              <p className="text-xs text-gray-500">SVG, PNG, JPG or GIF</p>
            </label>
            {(errors.images || errors['images.0']) && <p className="text-red-500 text-xs mt-2">{errors.images || errors['images.0']}</p>}

            {data.images.length > 0 && (
              <div className="mt-4 grid grid-cols-3 gap-3">
                {data.images.map((file, i) => (
                  <div key={i} className="aspect-square bg-gray-100 rounded-lg relative overflow-hidden group border border-gray-200">
                    <img src={URL.createObjectURL(file)} alt="Preview" className="w-full h-full object-cover" />
                    <button type="button" onClick={() => removeImage(i)} className="absolute top-1 right-1 bg-black/50 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h3 className="text-sm font-bold text-gray-900 mb-4">Visibility</h3>
            <div className="space-y-3">
              <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-xl cursor-pointer hover:bg-gray-50 transition-colors">
                <input 
                  type="radio" 
                  name="visibility" 
                  value="Published"
                  checked={data.visibility === 'Published'}
                  onChange={(e) => setData('visibility', e.target.value)}
                  className="text-primary focus:ring-primary" 
                />
                <span className="text-sm font-medium text-gray-900">Published</span>
              </label>
              <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-xl cursor-pointer hover:bg-gray-50 transition-colors">
                <input 
                  type="radio" 
                  name="visibility" 
                  value="Hidden"
                  checked={data.visibility === 'Hidden'}
                  onChange={(e) => setData('visibility', e.target.value)}
                  className="text-primary focus:ring-primary" 
                />
                <span className="text-sm font-medium text-gray-900">Hidden</span>
              </label>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
