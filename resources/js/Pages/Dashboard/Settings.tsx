import { useState } from "react";
import { Bell, Globe, Lock, CreditCard, Palette, Save, Truck, Plus, Trash2, Edit2, LayoutTemplate } from "lucide-react";
import { useForm, usePage } from "@inertiajs/react";

export default function SettingsPage({ shippingLocations = [] }: { shippingLocations?: any[] }) {
  const { auth, globalSettings } = usePage<any>().props;
  const isAdmin = auth.user?.roles?.some((role: any) => role.name === 'Super Admin' || role.name === 'Manager') || true; // Fallback to true for testing if roles not loaded
  const [activeTab, setActiveTab] = useState("Appearance");

  const [isEditingLocation, setIsEditingLocation] = useState<any>(null);
  
  const locationForm = useForm({
    state: '',
    price: '',
  });

  const siteForm = useForm({
    footer_about: globalSettings?.footer_about || "Discover unique products that inspire your lifestyle. Quality craftsmanship meets modern design.",
    footer_address: globalSettings?.footer_address || "123 Fashion Street, Style City, SC 12345",
    footer_phone: globalSettings?.footer_phone || "+1 (555) 123-4567",
    footer_email: globalSettings?.footer_email || "hello@saifstore.com",
    footer_copyright: globalSettings?.footer_copyright || "© 2025 Saif Store. Made with All Rights Reserved.",
    footer_powered_by: globalSettings?.footer_powered_by || "Powered by ahmadintech",
    social_facebook: globalSettings?.social_facebook || "",
    social_twitter: globalSettings?.social_twitter || "",
    social_instagram: globalSettings?.social_instagram || "",
    social_github: globalSettings?.social_github || "",
  });

  const handleSiteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    siteForm.post('/dashboard/settings', { preserveScroll: true });
  };

  const handleLocationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isEditingLocation) {
      locationForm.put(`/dashboard/shipping-locations/${isEditingLocation.id}`, {
        preserveScroll: true,
        onSuccess: () => {
          setIsEditingLocation(null);
          locationForm.reset();
        }
      });
    } else {
      locationForm.post('/dashboard/shipping-locations', {
        preserveScroll: true,
        onSuccess: () => locationForm.reset()
      });
    }
  };

  const deleteLocation = (id: string) => {
    if (confirm('Are you sure you want to delete this shipping location?')) {
      locationForm.delete(`/dashboard/shipping-locations/${id}`);
    }
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case "Notifications":
        return (
          <div className="space-y-6 animate-in fade-in duration-300">
            <h2 className="text-lg font-bold text-gray-900 mb-6">Notifications</h2>
            <div className="space-y-4">
              {[
                { title: "Email Notifications", desc: "Receive daily summary emails.", active: true },
                { title: "Push Notifications", desc: "Get alerts for important activity directly on your device.", active: true },
                { title: "SMS Alerts", desc: "Receive text messages for critical security events.", active: false },
                { title: "Marketing Emails", desc: "Receive updates about new features and promotions.", active: false },
              ].map((notif, idx) => (
                <div key={idx} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0">
                  <div>
                    <h3 className="text-sm font-semibold text-gray-900">{notif.title}</h3>
                    <p className="text-xs text-gray-500">{notif.desc}</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" defaultChecked={notif.active} />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                  </label>
                </div>
              ))}
            </div>
            <div className="pt-4 mt-6 border-t border-gray-100">
              <button className="flex items-center gap-2 bg-primary text-white px-5 py-2 rounded-lg font-medium hover:bg-primary/90 transition-colors">
                <Save className="w-4 h-4" /> Save Notifications
              </button>
            </div>
          </div>
        );
      case "Language & Region":
        return (
          <div className="space-y-6 animate-in fade-in duration-300">
            <h2 className="text-lg font-bold text-gray-900 mb-6">Language & Region</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">Display Language</label>
                <select className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-primary outline-none text-gray-700">
                  <option>English (United States)</option>
                  <option>English (UK)</option>
                  <option>French</option>
                  <option>Spanish</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">Time Zone</label>
                <select className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-primary outline-none text-gray-700">
                  <option>(UTC+01:00) West Central Africa</option>
                  <option>(UTC+00:00) Greenwich Mean Time</option>
                  <option>(UTC-05:00) Eastern Time (US & Canada)</option>
                  <option>(UTC+03:00) East Africa Time</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">Date Format</label>
                <select className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-primary outline-none text-gray-700">
                  <option>MM/DD/YYYY</option>
                  <option>DD/MM/YYYY</option>
                  <option>YYYY-MM-DD</option>
                </select>
              </div>
            </div>
            <div className="pt-4 mt-6 border-t border-gray-100">
              <button className="flex items-center gap-2 bg-primary text-white px-5 py-2 rounded-lg font-medium hover:bg-primary/90 transition-colors">
                <Save className="w-4 h-4" /> Save Regional Settings
              </button>
            </div>
          </div>
        );
      case "Privacy":
        return (
          <div className="space-y-6 animate-in fade-in duration-300">
            <h2 className="text-lg font-bold text-gray-900 mb-6">Privacy Settings</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between py-3 border-b border-gray-100">
                <div>
                  <h3 className="text-sm font-semibold text-gray-900">Profile Visibility</h3>
                  <p className="text-xs text-gray-500">Allow other users to see your public profile.</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" defaultChecked />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                </label>
              </div>
              <div className="flex items-center justify-between py-3 border-b border-gray-100">
                <div>
                  <h3 className="text-sm font-semibold text-gray-900">Data Analytics</h3>
                  <p className="text-xs text-gray-500">Share anonymous usage data to help us improve.</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" defaultChecked />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                </label>
              </div>
            </div>
            <div className="pt-4 mt-6">
              <button className="text-red-600 text-sm font-medium hover:underline">
                Request Account Deletion
              </button>
            </div>
          </div>
        );
      case "Billing":
        return (
          <div className="space-y-6 animate-in fade-in duration-300">
            <h2 className="text-lg font-bold text-gray-900 mb-6">Billing & Payments</h2>
            <div className="bg-gray-50 rounded-xl p-5 border border-gray-200 flex flex-col sm:flex-row justify-between items-center gap-4">
              <div>
                <h3 className="font-semibold text-gray-900">Pro Plan</h3>
                <p className="text-sm text-gray-500">Billed monthly • Next billing date: Aug 18, 2026</p>
              </div>
              <div className="text-right">
                <span className="text-2xl font-bold text-gray-900">₦5,000<span className="text-sm text-gray-500 font-normal">/mo</span></span>
              </div>
            </div>
            
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-3">Payment Method</h3>
              <div className="flex items-center justify-between p-4 border border-gray-200 rounded-xl bg-white">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-8 bg-blue-600 rounded text-white flex items-center justify-center font-bold text-xs italic">VISA</div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">Visa ending in 4242</p>
                    <p className="text-xs text-gray-500">Expires 12/28</p>
                  </div>
                </div>
                <button className="text-sm text-primary font-medium hover:underline">Edit</button>
              </div>
            </div>
            
            <div className="pt-4 mt-6 border-t border-gray-100">
              <button className="bg-gray-100 text-gray-900 px-5 py-2 rounded-lg font-medium hover:bg-gray-200 transition-colors text-sm">
                View Invoice History
              </button>
            </div>
          </div>
        );
      case "Shipping":
        if (!isAdmin) return null;
        return (
          <div className="space-y-6 animate-in fade-in duration-300">
            <h2 className="text-lg font-bold text-gray-900 mb-6">Shipping Locations</h2>
            
            <form onSubmit={handleLocationSubmit} className="bg-gray-50 p-4 rounded-xl border border-gray-200 mb-6 space-y-4">
              <h3 className="font-semibold text-gray-900">{isEditingLocation ? 'Edit Location' : 'Add New Location'}</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">State/Region</label>
                  <input
                    type="text"
                    required
                    value={locationForm.data.state}
                    onChange={e => locationForm.setData('state', e.target.value)}
                    className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary outline-none"
                    placeholder="e.g. Lagos"
                  />
                  {locationForm.errors.state && <p className="text-xs text-red-500 mt-1">{locationForm.errors.state}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Shipping Price (₦)</label>
                  <input
                    type="number"
                    required
                    min="0"
                    step="0.01"
                    value={locationForm.data.price}
                    onChange={e => locationForm.setData('price', e.target.value)}
                    className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary outline-none"
                    placeholder="e.g. 5000"
                  />
                  {locationForm.errors.price && <p className="text-xs text-red-500 mt-1">{locationForm.errors.price}</p>}
                </div>
              </div>
              <div className="flex justify-end gap-2">
                {isEditingLocation && (
                  <button type="button" onClick={() => { setIsEditingLocation(null); locationForm.reset(); }} className="px-4 py-2 text-sm text-gray-600 hover:bg-gray-200 rounded-lg">Cancel</button>
                )}
                <button type="submit" disabled={locationForm.processing} className="flex items-center gap-2 bg-primary text-white px-5 py-2 rounded-lg font-medium hover:bg-primary/90 transition-colors text-sm disabled:opacity-70">
                  <Save className="w-4 h-4" /> {isEditingLocation ? 'Update Location' : 'Save Location'}
                </button>
              </div>
            </form>

            <div className="border border-gray-200 rounded-xl overflow-hidden">
              <table className="w-full text-left text-sm">
                <thead className="bg-gray-50 border-b border-gray-200 text-gray-600 font-medium">
                  <tr>
                    <th className="px-4 py-3">State</th>
                    <th className="px-4 py-3">Price</th>
                    <th className="px-4 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {shippingLocations.length === 0 ? (
                    <tr>
                      <td colSpan={3} className="px-4 py-8 text-center text-gray-500">No shipping locations added yet.</td>
                    </tr>
                  ) : (
                    shippingLocations.map((loc) => (
                      <tr key={loc.id} className="hover:bg-gray-50">
                        <td className="px-4 py-3 font-medium text-gray-900">{loc.state}</td>
                        <td className="px-4 py-3 text-gray-600">₦{Number(loc.price).toLocaleString()}</td>
                        <td className="px-4 py-3 text-right">
                          <button onClick={() => { setIsEditingLocation(loc); locationForm.setData({ state: loc.state, price: loc.price }); }} className="text-blue-600 hover:text-blue-800 p-1">
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button onClick={() => deleteLocation(loc.id)} className="text-red-600 hover:text-red-800 p-1 ml-2">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        );
      case "Site & Footer":
        if (!isAdmin) return null;
        return (
          <div className="space-y-6 animate-in fade-in duration-300">
            <h2 className="text-lg font-bold text-gray-900 mb-6">Site & Footer Settings</h2>
            
            <form onSubmit={handleSiteSubmit} className="space-y-6">
              <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 space-y-4">
                <h3 className="font-semibold text-gray-900 border-b border-gray-200 pb-2">Footer Details</h3>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">About Text</label>
                  <textarea
                    rows={3}
                    value={siteForm.data.footer_about}
                    onChange={e => siteForm.setData('footer_about', e.target.value)}
                    className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary outline-none"
                    placeholder="Brief description about the store"
                  />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
                    <input
                      type="text"
                      value={siteForm.data.footer_address}
                      onChange={e => siteForm.setData('footer_address', e.target.value)}
                      className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary outline-none"
                      placeholder="e.g. 123 Fashion Street..."
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                    <input
                      type="text"
                      value={siteForm.data.footer_phone}
                      onChange={e => siteForm.setData('footer_phone', e.target.value)}
                      className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary outline-none"
                      placeholder="e.g. +1 (555) 123-4567"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                    <input
                      type="email"
                      value={siteForm.data.footer_email}
                      onChange={e => siteForm.setData('footer_email', e.target.value)}
                      className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary outline-none"
                      placeholder="hello@saifstore.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Copyright Text</label>
                    <input
                      type="text"
                      value={siteForm.data.footer_copyright}
                      onChange={e => siteForm.setData('footer_copyright', e.target.value)}
                      className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary outline-none"
                      placeholder="© 2025 Saif Store."
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Powered By Text</label>
                    <input
                      type="text"
                      value={siteForm.data.footer_powered_by}
                      onChange={e => siteForm.setData('footer_powered_by', e.target.value)}
                      className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary outline-none"
                      placeholder="Powered by ahmadintech"
                    />
                  </div>
                </div>
              </div>
              <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 space-y-4">
                <h3 className="font-semibold text-gray-900 border-b border-gray-200 pb-2">Social Media Links</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Facebook URL</label>
                    <input
                      type="url"
                      value={siteForm.data.social_facebook}
                      onChange={e => siteForm.setData('social_facebook', e.target.value)}
                      className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary outline-none"
                      placeholder="https://facebook.com/..."
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Twitter URL</label>
                    <input
                      type="url"
                      value={siteForm.data.social_twitter}
                      onChange={e => siteForm.setData('social_twitter', e.target.value)}
                      className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary outline-none"
                      placeholder="https://twitter.com/..."
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Instagram URL</label>
                    <input
                      type="url"
                      value={siteForm.data.social_instagram}
                      onChange={e => siteForm.setData('social_instagram', e.target.value)}
                      className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary outline-none"
                      placeholder="https://instagram.com/..."
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">GitHub URL</label>
                    <input
                      type="url"
                      value={siteForm.data.social_github}
                      onChange={e => siteForm.setData('social_github', e.target.value)}
                      className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary outline-none"
                      placeholder="https://github.com/..."
                    />
                  </div>
                </div>
              </div>
              
              <div className="flex justify-end">
                <button type="submit" disabled={siteForm.processing} className="flex items-center gap-2 bg-primary text-white px-5 py-2.5 rounded-lg font-medium hover:bg-primary/90 transition-colors disabled:opacity-70">
                  <Save className="w-4 h-4" /> Save Site Settings
                </button>
              </div>
            </form>
          </div>
        );
      case "Appearance":
      default:
        return (
          <div className="space-y-6 animate-in fade-in duration-300">
            <h2 className="text-lg font-bold text-gray-900 mb-6">Appearance</h2>
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-3">Theme Preference</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <button className="border-2 border-primary rounded-xl p-4 text-center">
                  <div className="w-full h-20 bg-gray-100 rounded-lg mb-3 flex items-center justify-center">
                    <span className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center text-yellow-500">☀️</span>
                  </div>
                  <span className="text-sm font-medium text-gray-900">Light Mode</span>
                </button>
                <button className="border-2 border-transparent hover:border-gray-200 bg-white rounded-xl p-4 text-center transition-all">
                  <div className="w-full h-20 bg-gray-900 rounded-lg mb-3 flex items-center justify-center">
                    <span className="w-10 h-10 rounded-full bg-gray-800 shadow-sm flex items-center justify-center text-gray-400">🌙</span>
                  </div>
                  <span className="text-sm font-medium text-gray-900">Dark Mode</span>
                </button>
                <button className="border-2 border-transparent hover:border-gray-200 bg-white rounded-xl p-4 text-center transition-all">
                  <div className="w-full h-20 bg-gradient-to-r from-gray-100 to-gray-900 rounded-lg mb-3 flex items-center justify-center">
                    <span className="w-10 h-10 rounded-full bg-white/50 backdrop-blur-sm shadow-sm flex items-center justify-center text-primary">⚙️</span>
                  </div>
                  <span className="text-sm font-medium text-gray-900">System</span>
                </button>
              </div>
            </div>

            <div className="pt-6 border-t border-gray-100">
              <div className="flex items-center justify-between mb-2">
                <div>
                  <h3 className="text-sm font-semibold text-gray-900">Compact Mode</h3>
                  <p className="text-xs text-gray-500">Decrease the padding and size of elements.</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" value="" className="sr-only peer" />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                </label>
              </div>
            </div>

            <div className="pt-6 border-t border-gray-100">
              <button className="flex items-center gap-2 bg-primary text-white px-6 py-2.5 rounded-lg font-medium hover:bg-primary/90 transition-colors">
                <Save className="w-4 h-4" /> Save Preferences
              </button>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 w-full">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">Settings</h1>
          <p className="text-gray-500 mt-1">Manage your dashboard preferences and configurations.</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden flex flex-col md:flex-row">
        {/* Settings Navigation */}
        <div className="w-full md:w-64 border-b md:border-b-0 md:border-r border-gray-100 p-4">
          <nav className="flex flex-row md:flex-col gap-2 overflow-x-auto md:overflow-visible pb-2 md:pb-0">
            {[
              { icon: Palette, label: "Appearance" },
              { icon: Bell, label: "Notifications" },
              { icon: Globe, label: "Language & Region" },
              { icon: Lock, label: "Privacy" },
              { icon: CreditCard, label: "Billing" },
              ...(isAdmin ? [
                { icon: Truck, label: "Shipping" },
                { icon: LayoutTemplate, label: "Site & Footer" }
              ] : []),
            ].map((item, idx) => {
              const isActive = activeTab === item.label;
              return (
                <button 
                  key={idx} 
                  onClick={() => setActiveTab(item.label)}
                  className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-colors whitespace-nowrap ${
                    isActive 
                      ? "bg-primary/10 text-primary" 
                      : "text-gray-600 hover:bg-gray-50"
                  }`}
                >
                  <item.icon className={`w-4 h-4 ${isActive ? "text-primary" : "text-gray-400"}`} />
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Settings Content */}
        <div className="flex-1 p-6 sm:p-8">
          {renderTabContent()}
        </div>
      </div>
    </div>
  );
}
