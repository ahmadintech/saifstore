import { useState } from "react";
import { UploadCloud, Plus, X, ArrowLeft, Save } from "lucide-react";
import { Link } from "@inertiajs/react";
import { cn } from "@/lib/utils";

export default function AddProductPage() {
  const [activeTab, setActiveTab] = useState("general");
  const [specs, setSpecs] = useState([{ key: "Material", value: "" }]);

  const addSpec = () => setSpecs([...specs, { key: "", value: "" }]);
  const removeSpec = (index: number) => setSpecs(specs.filter((_, i) => i !== index));

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 w-full max-w-6xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <Link href="/dashboard/products" className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors">
              <ArrowLeft className="w-5 h-5 text-gray-500" />
            </Link>
            <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white">Add Product</h1>
          </div>
          <p className="text-gray-500 dark:text-gray-400 mt-1 ml-10">Create a new product listing in your store.</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 bg-white dark:bg-[#161b22] border border-gray-200 dark:border-gray-800 text-gray-700 dark:text-gray-300 px-5 py-2.5 rounded-xl font-medium hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors shadow-sm">
            Save Draft
          </button>
          <button className="flex items-center gap-2 bg-primary text-white px-6 py-2.5 rounded-xl font-medium hover:bg-primary/90 transition-colors shadow-sm">
            <Save className="w-4 h-4" /> Publish Product
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Form Fields & Tabs */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white dark:bg-[#161b22] rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm overflow-hidden">
            <div className="flex overflow-x-auto border-b border-gray-100 dark:border-gray-800 scrollbar-none">
              {['general', 'description', 'specifications'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={cn(
                    "px-6 py-4 text-sm font-bold uppercase tracking-wider whitespace-nowrap transition-colors",
                    activeTab === tab
                      ? "text-primary border-b-2 border-primary bg-primary/5"
                      : "text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800/50 hover:text-gray-900 dark:hover:text-white"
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
                    <label className="block text-sm font-bold text-gray-900 dark:text-white mb-2">Product Name</label>
                    <input type="text" placeholder="e.g. Things Fall Apart" className="w-full bg-gray-50 dark:bg-[#0f1115] border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-primary outline-none transition-all" />
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-bold text-gray-900 dark:text-white mb-2">Category</label>
                      <select className="w-full bg-gray-50 dark:bg-[#0f1115] border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-primary outline-none transition-all appearance-none cursor-pointer">
                        <option>Select Category</option>
                        <option>Fiction & Literature</option>
                        <option>Islamic Books</option>
                        <option>Stationery & School Supplies</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-900 dark:text-white mb-2">Brand</label>
                      <input type="text" placeholder="e.g. Penguin Books, Faber-Castell" className="w-full bg-gray-50 dark:bg-[#0f1115] border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-primary outline-none transition-all" />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-bold text-gray-900 dark:text-white mb-2">Price (₦)</label>
                      <input type="number" placeholder="0.00" className="w-full bg-gray-50 dark:bg-[#0f1115] border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-primary outline-none transition-all" />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-900 dark:text-white mb-2">Stock Quantity</label>
                      <input type="number" placeholder="100" className="w-full bg-gray-50 dark:bg-[#0f1115] border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-primary outline-none transition-all" />
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'description' && (
                <div className="space-y-4 animate-in fade-in duration-300">
                  <label className="block text-sm font-bold text-gray-900 dark:text-white mb-2">Product Description</label>
                  <div className="border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden bg-gray-50 dark:bg-[#0f1115]">
                    {/* Mock Toolbar */}
                    <div className="flex items-center gap-1 p-2 border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-[#161b22]">
                      {['B', 'I', 'U', 'Link', 'List'].map((tool) => (
                        <button key={tool} className="px-3 py-1.5 text-sm font-medium text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded transition-colors">{tool}</button>
                      ))}
                    </div>
                    <textarea 
                      rows={12} 
                      className="w-full bg-transparent px-4 py-4 text-sm focus:outline-none resize-none"
                      placeholder="Write a detailed description of the product..."
                    ></textarea>
                  </div>
                </div>
              )}

              {activeTab === 'specifications' && (
                <div className="space-y-4 animate-in fade-in duration-300">
                  <div className="flex items-center justify-between mb-4">
                    <label className="block text-sm font-bold text-gray-900 dark:text-white">Technical Specifications</label>
                    <button onClick={addSpec} className="text-sm font-medium text-primary hover:underline flex items-center gap-1">
                      <Plus className="w-4 h-4" /> Add Row
                    </button>
                  </div>
                  
                  <div className="space-y-3">
                    {specs.map((spec, idx) => (
                      <div key={idx} className="flex items-center gap-3 group">
                        <input 
                          type="text" 
                          placeholder="Key (e.g. Material)" 
                          value={spec.key}
                          onChange={(e) => {
                            const newSpecs = [...specs];
                            newSpecs[idx].key = e.target.value;
                            setSpecs(newSpecs);
                          }}
                          className="w-1/3 bg-gray-50 dark:bg-[#0f1115] border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-primary outline-none transition-all" 
                        />
                        <input 
                          type="text" 
                          placeholder="Value (e.g. 100% Cotton)" 
                          value={spec.value}
                          onChange={(e) => {
                            const newSpecs = [...specs];
                            newSpecs[idx].value = e.target.value;
                            setSpecs(newSpecs);
                          }}
                          className="flex-1 bg-gray-50 dark:bg-[#0f1115] border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-primary outline-none transition-all" 
                        />
                        <button onClick={() => removeSpec(idx)} className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors opacity-0 group-hover:opacity-100">
                          <X className="w-5 h-5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Column: Images */}
        <div className="space-y-6">
          <div className="bg-white dark:bg-[#161b22] rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm p-6">
            <h3 className="text-sm font-bold text-gray-900 dark:text-white mb-4">Product Images</h3>
            
            <div className="border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-xl p-8 flex flex-col items-center justify-center text-center hover:bg-gray-50 dark:hover:bg-[#0f1115] transition-colors cursor-pointer group">
              <div className="w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <UploadCloud className="w-6 h-6" />
              </div>
              <p className="text-sm font-bold text-gray-900 dark:text-white mb-1">Click to upload or drag and drop</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">SVG, PNG, JPG or GIF (MAX. 800x400px)</p>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="aspect-square bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center text-gray-400 text-xs font-bold border border-gray-200 dark:border-gray-700">
                  IMG {i}
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white dark:bg-[#161b22] rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm p-6">
            <h3 className="text-sm font-bold text-gray-900 dark:text-white mb-4">Visibility</h3>
            <div className="space-y-3">
              <label className="flex items-center gap-3 p-3 border border-gray-200 dark:border-gray-700 rounded-xl cursor-pointer hover:bg-gray-50 dark:hover:bg-[#0f1115] transition-colors">
                <input type="radio" name="visibility" className="text-primary focus:ring-primary" defaultChecked />
                <span className="text-sm font-medium text-gray-900 dark:text-white">Published</span>
              </label>
              <label className="flex items-center gap-3 p-3 border border-gray-200 dark:border-gray-700 rounded-xl cursor-pointer hover:bg-gray-50 dark:hover:bg-[#0f1115] transition-colors">
                <input type="radio" name="visibility" className="text-primary focus:ring-primary" />
                <span className="text-sm font-medium text-gray-900 dark:text-white">Hidden</span>
              </label>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
