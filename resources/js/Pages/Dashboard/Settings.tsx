import { useState } from "react";
import { Bell, Globe, Lock, CreditCard, Palette, Save, Truck, Trash2, Edit2, LayoutTemplate, ShieldCheck, Cookie, Share2, FileText, Plus } from "lucide-react";
import { useForm, usePage } from "@inertiajs/react";

function parseJsonSetting<T>(value: any, fallback: T): T {
  if (!value) return fallback;
  try {
    const parsed = JSON.parse(value);
    return Array.isArray(fallback) && !Array.isArray(parsed) ? fallback : parsed;
  } catch {
    return fallback;
  }
}

export default function SettingsPage({ shippingLocations = [] }: { shippingLocations?: any[] }) {
  const { auth, globalSettings } = usePage<any>().props;
  const isAdmin = auth.user?.roles?.some((role: any) => role.name === 'Super Admin' || role.name === 'Manager');
  const [activeTab, setActiveTab] = useState("Site & Footer");

  const [isEditingLocation, setIsEditingLocation] = useState<any>(null);
  
  const locationForm = useForm({
    state: '',
    price: '',
  });

  const siteForm = useForm({
    footer_about: globalSettings?.footer_about || "Discover books and stationery that inspire curiosity and learning. Quality reads meet everyday essentials.",
    footer_address: globalSettings?.footer_address || "Bama Road, beside Hadiza and Sadiq Filling Station, Maiduguri, Borno State, Nigeria",
    footer_phone: globalSettings?.footer_phone || "0708 450 0216",
    footer_email: globalSettings?.footer_email || "hello@alhakeembookstore.com",
    footer_copyright: globalSettings?.footer_copyright || "© 2026 Alhakeem Book Store. All Rights Reserved.",
    footer_powered_by: globalSettings?.footer_powered_by || "Powered by ahmadintech",
    
    // Social Handles
    social_facebook: globalSettings?.social_facebook || "https://facebook.com/alhakeembooks",
    social_twitter: globalSettings?.social_twitter || "https://twitter.com/alhakeembooks",
    social_instagram: globalSettings?.social_instagram || "https://instagram.com/alhakeembooks",
    social_whatsapp: globalSettings?.social_whatsapp || "https://wa.me/2347084500216",
    social_linkedin: globalSettings?.social_linkedin || "https://linkedin.com/company/alhakeembooks",
    social_youtube: globalSettings?.social_youtube || "https://youtube.com/@alhakeembooks",

    // Cookie Banner Settings
    cookie_banner_enabled: globalSettings?.cookie_banner_enabled || "true",
    cookie_banner_title: globalSettings?.cookie_banner_title || "We value your privacy",
    cookie_banner_message: globalSettings?.cookie_banner_message || "We use cookies to enhance your browsing experience, deliver personalized book recommendations, and analyze site traffic.",
    
    // Legal Policy Texts
    privacy_policy_content: globalSettings?.privacy_policy_content || "",
    terms_service_content: globalSettings?.terms_service_content || "",
    return_policy_content: globalSettings?.return_policy_content || "",
    cookie_policy_content: globalSettings?.cookie_policy_content || "",
  });

  const contentForm = useForm({
    about_hero_title: globalSettings?.about_hero_title || "Our Story",
    about_hero_subtitle: globalSettings?.about_hero_subtitle || "Nurturing minds through books, knowledge, and quality stationery.",
    about_who_we_are_1: globalSettings?.about_who_we_are_1 || "Founded with a passion for reading and learning in Maiduguri, Alhakeem Book Store has grown into a leading destination for book lovers, students, and educators. We believe that books have the power to shape minds and change lives.",
    about_who_we_are_2: globalSettings?.about_who_we_are_2 || "Our curated collection spans Islamic literature, fiction, non-fiction, children's books, and everyday stationery essentials. Every item we sell is carefully selected for quality and value.",
    about_values: parseJsonSetting(globalSettings?.about_values_json, [
      { title: "Authenticity", description: "We guarantee 100% authenticity on every single product we sell. No fakes, ever." },
      { title: "Quality First", description: "We handpick our inventory to ensure only premium, top-tier quality reaches our customers." },
      { title: "Community", description: "We are more than a store. We are a community of passionate readers and learners." },
    ] as { title: string; description: string }[]),

    contact_hero_title: globalSettings?.contact_hero_title || "We'd love to hear from you",
    contact_hero_subtitle: globalSettings?.contact_hero_subtitle || "Have a question, suggestion, or just want to say hello? We're here to help and would love to hear from you.",

    faq_items: parseJsonSetting(globalSettings?.faq_items, [
      { question: "How long does shipping take?", answer: "Standard shipping typically takes 3-5 business days within the US. Express shipping options are available at checkout for 1-2 day delivery. International shipping takes 7-14 business days depending on the destination." },
      { question: "What is your return policy?", answer: "We offer a 30-day return policy for unused items in their original packaging. Simply initiate a return through your account dashboard or contact our support team. Refunds are processed within 3-5 days of receiving the returned item." },
      { question: "Are your books original editions?", answer: "Yes! 100% authenticity is guaranteed. Every book and stationery item goes through a rigorous quality check by our team before it is shipped to you." },
      { question: "Do you ship internationally?", answer: "Absolutely! We ship to over 50 countries worldwide. Shipping costs and delivery times vary by location and will be calculated at checkout." },
      { question: "How can I track my order?", answer: "Once your order ships, you will receive an email with a tracking number. You can also use our 'Track Order' page with your Order ID and Email to see real-time updates." },
    ] as { question: string; answer: string }[]),

    home_featured_title: globalSettings?.home_featured_title || "Featured Products",
    home_featured_subtitle: globalSettings?.home_featured_subtitle || "Discover our most popular picks of the season.",
    home_features: parseJsonSetting(globalSettings?.home_features_json, [
      { title: "Free Shipping", description: "On all orders over ₦150. Fast delivery straight to your door.", icon: "truck" },
      { title: "Secure Payments", description: "100% secure payment processing with all major credit cards.", icon: "shield" },
      { title: "30-Day Returns", description: "Not happy? Return your items within 30 days for a full refund.", icon: "refresh" },
    ] as { title: string; description: string; icon: string }[]),
  });

  contentForm.transform((data) => ({
    about_hero_title: data.about_hero_title,
    about_hero_subtitle: data.about_hero_subtitle,
    about_who_we_are_1: data.about_who_we_are_1,
    about_who_we_are_2: data.about_who_we_are_2,
    about_values_json: JSON.stringify(data.about_values),
    contact_hero_title: data.contact_hero_title,
    contact_hero_subtitle: data.contact_hero_subtitle,
    faq_items: JSON.stringify(data.faq_items),
    home_featured_title: data.home_featured_title,
    home_featured_subtitle: data.home_featured_subtitle,
    home_features_json: JSON.stringify(data.home_features),
  }));

  const handleSiteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    siteForm.post('/dashboard/settings', { preserveScroll: true });
  };

  const handleContentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    contentForm.post('/dashboard/settings', { preserveScroll: true });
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

  const addRow = (field: "about_values" | "faq_items" | "home_features", row: any) => {
    contentForm.setData(field as any, [...(contentForm.data[field] as any[]), row]);
  };

  const updateRow = (field: "about_values" | "faq_items" | "home_features", idx: number, key: string, value: string) => {
    const rows = [...(contentForm.data[field] as any[])];
    rows[idx] = { ...rows[idx], [key]: value };
    contentForm.setData(field as any, rows);
  };

  const removeRow = (field: "about_values" | "faq_items" | "home_features", idx: number) => {
    contentForm.setData(field as any, (contentForm.data[field] as any[]).filter((_, i) => i !== idx));
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case "Pages & Content":
        if (!isAdmin) return null;
        return (
          <div className="space-y-6 animate-in fade-in duration-300">
            <h2 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
              <FileText className="w-5 h-5 text-primary" /> Public Pages Content
            </h2>

            <form onSubmit={handleContentSubmit} className="space-y-6">
              {/* About Page */}
              <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 space-y-4">
                <h3 className="font-semibold text-gray-900 border-b border-gray-200 pb-2">About Page</h3>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Hero Title</label>
                  <input type="text" value={contentForm.data.about_hero_title} onChange={e => contentForm.setData('about_hero_title', e.target.value)} className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Hero Subtitle</label>
                  <textarea rows={2} value={contentForm.data.about_hero_subtitle} onChange={e => contentForm.setData('about_hero_subtitle', e.target.value)} className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Who We Are — Paragraph 1</label>
                  <textarea rows={3} value={contentForm.data.about_who_we_are_1} onChange={e => contentForm.setData('about_who_we_are_1', e.target.value)} className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Who We Are — Paragraph 2</label>
                  <textarea rows={3} value={contentForm.data.about_who_we_are_2} onChange={e => contentForm.setData('about_who_we_are_2', e.target.value)} className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary outline-none" />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="block text-sm font-medium text-gray-700">Core Values</label>
                    <button type="button" onClick={() => addRow('about_values', { title: '', description: '' })} className="flex items-center gap-1 text-xs font-medium text-primary hover:underline">
                      <Plus className="w-3.5 h-3.5" /> Add Value
                    </button>
                  </div>
                  <div className="space-y-3">
                    {contentForm.data.about_values.map((val, idx) => (
                      <div key={idx} className="flex gap-2 items-start bg-white border border-gray-200 rounded-lg p-3">
                        <div className="flex-1 space-y-2">
                          <input type="text" placeholder="Title" value={val.title} onChange={e => updateRow('about_values', idx, 'title', e.target.value)} className="w-full border border-gray-200 rounded-lg px-3 py-1.5 text-sm outline-none focus:ring-2 focus:ring-primary" />
                          <input type="text" placeholder="Description" value={val.description} onChange={e => updateRow('about_values', idx, 'description', e.target.value)} className="w-full border border-gray-200 rounded-lg px-3 py-1.5 text-sm outline-none focus:ring-2 focus:ring-primary" />
                        </div>
                        <button type="button" onClick={() => removeRow('about_values', idx)} className="text-red-500 hover:bg-red-50 p-2 rounded-lg shrink-0">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Contact Page */}
              <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 space-y-4">
                <h3 className="font-semibold text-gray-900 border-b border-gray-200 pb-2">Contact Page</h3>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Hero Title</label>
                  <input type="text" value={contentForm.data.contact_hero_title} onChange={e => contentForm.setData('contact_hero_title', e.target.value)} className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Hero Subtitle</label>
                  <textarea rows={2} value={contentForm.data.contact_hero_subtitle} onChange={e => contentForm.setData('contact_hero_subtitle', e.target.value)} className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary outline-none" />
                </div>
                <p className="text-xs text-gray-500">Email, phone, and address shown on this page come from the Site & Footer tab.</p>
              </div>

              {/* FAQ Page */}
              <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 space-y-4">
                <div className="flex items-center justify-between border-b border-gray-200 pb-2">
                  <h3 className="font-semibold text-gray-900">FAQ Page</h3>
                  <button type="button" onClick={() => addRow('faq_items', { question: '', answer: '' })} className="flex items-center gap-1 text-xs font-medium text-primary hover:underline">
                    <Plus className="w-3.5 h-3.5" /> Add Question
                  </button>
                </div>
                <div className="space-y-3">
                  {contentForm.data.faq_items.map((item, idx) => (
                    <div key={idx} className="flex gap-2 items-start bg-white border border-gray-200 rounded-lg p-3">
                      <div className="flex-1 space-y-2">
                        <input type="text" placeholder="Question" value={item.question} onChange={e => updateRow('faq_items', idx, 'question', e.target.value)} className="w-full border border-gray-200 rounded-lg px-3 py-1.5 text-sm outline-none focus:ring-2 focus:ring-primary" />
                        <textarea rows={2} placeholder="Answer" value={item.answer} onChange={e => updateRow('faq_items', idx, 'answer', e.target.value)} className="w-full border border-gray-200 rounded-lg px-3 py-1.5 text-sm outline-none focus:ring-2 focus:ring-primary" />
                      </div>
                      <button type="button" onClick={() => removeRow('faq_items', idx)} className="text-red-500 hover:bg-red-50 p-2 rounded-lg shrink-0">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                  {contentForm.data.faq_items.length === 0 && <p className="text-sm text-gray-400">No FAQ items yet.</p>}
                </div>
              </div>

              {/* Home Page */}
              <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 space-y-4">
                <h3 className="font-semibold text-gray-900 border-b border-gray-200 pb-2">Home Page</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Featured Section Title</label>
                    <input type="text" value={contentForm.data.home_featured_title} onChange={e => contentForm.setData('home_featured_title', e.target.value)} className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary outline-none" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Featured Section Subtitle</label>
                    <input type="text" value={contentForm.data.home_featured_subtitle} onChange={e => contentForm.setData('home_featured_subtitle', e.target.value)} className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary outline-none" />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="block text-sm font-medium text-gray-700">Value Prop Cards</label>
                    <button type="button" onClick={() => addRow('home_features', { title: '', description: '', icon: 'truck' })} className="flex items-center gap-1 text-xs font-medium text-primary hover:underline">
                      <Plus className="w-3.5 h-3.5" /> Add Card
                    </button>
                  </div>
                  <div className="space-y-3">
                    {contentForm.data.home_features.map((feat, idx) => (
                      <div key={idx} className="flex gap-2 items-start bg-white border border-gray-200 rounded-lg p-3">
                        <div className="flex-1 grid grid-cols-1 sm:grid-cols-3 gap-2">
                          <input type="text" placeholder="Title" value={feat.title} onChange={e => updateRow('home_features', idx, 'title', e.target.value)} className="w-full border border-gray-200 rounded-lg px-3 py-1.5 text-sm outline-none focus:ring-2 focus:ring-primary" />
                          <input type="text" placeholder="Description" value={feat.description} onChange={e => updateRow('home_features', idx, 'description', e.target.value)} className="w-full border border-gray-200 rounded-lg px-3 py-1.5 text-sm outline-none focus:ring-2 focus:ring-primary sm:col-span-1" />
                          <select value={feat.icon} onChange={e => updateRow('home_features', idx, 'icon', e.target.value)} className="w-full border border-gray-200 rounded-lg px-3 py-1.5 text-sm outline-none focus:ring-2 focus:ring-primary">
                            <option value="truck">Truck (Shipping)</option>
                            <option value="shield">Shield (Security)</option>
                            <option value="refresh">Refresh (Returns)</option>
                            <option value="star">Star</option>
                            <option value="heart">Heart</option>
                          </select>
                        </div>
                        <button type="button" onClick={() => removeRow('home_features', idx)} className="text-red-500 hover:bg-red-50 p-2 rounded-lg shrink-0">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex justify-end">
                <button type="submit" disabled={contentForm.processing} className="flex items-center gap-2 bg-primary text-white px-5 py-2.5 rounded-lg font-medium hover:bg-primary/90 transition-colors disabled:opacity-70">
                  <Save className="w-4 h-4" /> Save Page Content
                </button>
              </div>
            </form>
          </div>
        );

      case "Legal Policies":
        if (!isAdmin) return null;
        return (
          <div className="space-y-6 animate-in fade-in duration-300">
            <h2 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-primary" /> Legal Policies & Content
            </h2>
            
            <form onSubmit={handleSiteSubmit} className="space-y-6">
              <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 space-y-4">
                <h3 className="font-semibold text-gray-900 border-b border-gray-200 pb-2">Privacy Policy</h3>
                <textarea
                  rows={6}
                  value={siteForm.data.privacy_policy_content}
                  onChange={e => siteForm.setData('privacy_policy_content', e.target.value)}
                  className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary outline-none font-mono"
                  placeholder="Enter Privacy Policy content..."
                />
              </div>

              <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 space-y-4">
                <h3 className="font-semibold text-gray-900 border-b border-gray-200 pb-2">Terms of Service</h3>
                <textarea
                  rows={6}
                  value={siteForm.data.terms_service_content}
                  onChange={e => siteForm.setData('terms_service_content', e.target.value)}
                  className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary outline-none font-mono"
                  placeholder="Enter Terms of Service content..."
                />
              </div>

              <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 space-y-4">
                <h3 className="font-semibold text-gray-900 border-b border-gray-200 pb-2">Returns & Refunds Policy</h3>
                <textarea
                  rows={6}
                  value={siteForm.data.return_policy_content}
                  onChange={e => siteForm.setData('return_policy_content', e.target.value)}
                  className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary outline-none font-mono"
                  placeholder="Enter Returns & Refunds Policy content..."
                />
              </div>

              <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 space-y-4">
                <h3 className="font-semibold text-gray-900 border-b border-gray-200 pb-2">Cookie Policy</h3>
                <textarea
                  rows={6}
                  value={siteForm.data.cookie_policy_content}
                  onChange={e => siteForm.setData('cookie_policy_content', e.target.value)}
                  className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary outline-none font-mono"
                  placeholder="Enter Cookie Policy content..."
                />
              </div>

              <div className="flex justify-end">
                <button type="submit" disabled={siteForm.processing} className="flex items-center gap-2 bg-primary text-white px-5 py-2.5 rounded-lg font-medium hover:bg-primary/90 transition-colors disabled:opacity-70">
                  <Save className="w-4 h-4" /> Save Legal Policies
                </button>
              </div>
            </form>
          </div>
        );

      case "Cookie Consent":
        if (!isAdmin) return null;
        return (
          <div className="space-y-6 animate-in fade-in duration-300">
            <h2 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
              <Cookie className="w-5 h-5 text-primary" /> Cookie Consent Banner Controls
            </h2>
            
            <form onSubmit={handleSiteSubmit} className="space-y-6">
              <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 space-y-4">
                <div className="flex items-center justify-between border-b border-gray-200 pb-4">
                  <div>
                    <h3 className="font-semibold text-gray-900">Enable Cookie Consent Banner</h3>
                    <p className="text-xs text-gray-500">Displays floating cookie acceptance bar to new visitors.</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input 
                      type="checkbox" 
                      checked={siteForm.data.cookie_banner_enabled === 'true'} 
                      onChange={e => siteForm.setData('cookie_banner_enabled', e.target.checked ? 'true' : 'false')}
                      className="sr-only peer" 
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                  </label>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Banner Title</label>
                  <input
                    type="text"
                    value={siteForm.data.cookie_banner_title}
                    onChange={e => siteForm.setData('cookie_banner_title', e.target.value)}
                    className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary outline-none"
                    placeholder="We value your privacy"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Banner Message</label>
                  <textarea
                    rows={3}
                    value={siteForm.data.cookie_banner_message}
                    onChange={e => siteForm.setData('cookie_banner_message', e.target.value)}
                    className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary outline-none"
                    placeholder="We use cookies to improve your browsing experience..."
                  />
                </div>
              </div>

              <div className="flex justify-end">
                <button type="submit" disabled={siteForm.processing} className="flex items-center gap-2 bg-primary text-white px-5 py-2.5 rounded-lg font-medium hover:bg-primary/90 transition-colors disabled:opacity-70">
                  <Save className="w-4 h-4" /> Save Cookie Banner Settings
                </button>
              </div>
            </form>
          </div>
        );

      case "Notifications":
        return (
          <div className="space-y-6 animate-in fade-in duration-300">
            <h2 className="text-lg font-bold text-gray-900 mb-6">Notifications</h2>
            <div className="space-y-4">
              {[
                { title: "Email Notifications", desc: "Receive daily order summary emails.", active: true },
                { title: "Push Notifications", desc: "Get alerts for new sales and stock alerts.", active: true },
                { title: "SMS Alerts", desc: "Receive text messages for critical account events.", active: false },
                { title: "Marketing Updates", desc: "Receive news about system updates and features.", active: false },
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

      case "Shipping":
        if (!isAdmin) return null;
        return (
          <div className="space-y-6 animate-in fade-in duration-300">
            <h2 className="text-lg font-bold text-gray-900 mb-6">Shipping Locations & Rates</h2>
            
            <form onSubmit={handleLocationSubmit} className="bg-gray-50 p-4 rounded-xl border border-gray-200 mb-6 space-y-4">
              <h3 className="font-semibold text-gray-900">{isEditingLocation ? 'Edit Location' : 'Add New Shipping State'}</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">State / Region</label>
                  <input
                    type="text"
                    required
                    value={locationForm.data.state}
                    onChange={e => locationForm.setData('state', e.target.value)}
                    className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary outline-none"
                    placeholder="e.g. Lagos"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Shipping Delivery Fee (₦)</label>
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
                    <th className="px-4 py-3">Fee</th>
                    <th className="px-4 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {shippingLocations.length === 0 ? (
                    <tr>
                      <td colSpan={3} className="px-4 py-8 text-center text-gray-500">No shipping locations configured yet.</td>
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
            <h2 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
              <LayoutTemplate className="w-5 h-5 text-primary" /> Store Identity & Contact Settings
            </h2>
            
            <form onSubmit={handleSiteSubmit} className="space-y-6">
              <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 space-y-4">
                <h3 className="font-semibold text-gray-900 border-b border-gray-200 pb-2">Footer & Address Details</h3>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">About Bookstore Text</label>
                  <textarea
                    rows={3}
                    value={siteForm.data.footer_about}
                    onChange={e => siteForm.setData('footer_about', e.target.value)}
                    className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary outline-none"
                    placeholder="Brief description about Alhakeem Bookstore..."
                  />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Physical Address</label>
                    <input
                      type="text"
                      value={siteForm.data.footer_address}
                      onChange={e => siteForm.setData('footer_address', e.target.value)}
                      className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                    <input
                      type="text"
                      value={siteForm.data.footer_phone}
                      onChange={e => siteForm.setData('footer_phone', e.target.value)}
                      className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Official Email</label>
                    <input
                      type="email"
                      value={siteForm.data.footer_email}
                      onChange={e => siteForm.setData('footer_email', e.target.value)}
                      className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Copyright Notice</label>
                    <input
                      type="text"
                      value={siteForm.data.footer_copyright}
                      onChange={e => siteForm.setData('footer_copyright', e.target.value)}
                      className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 space-y-4">
                <h3 className="font-semibold text-gray-900 border-b border-gray-200 pb-2 flex items-center gap-2">
                  <Share2 className="w-4 h-4 text-primary" /> Social Media Handles
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Facebook Handle / URL</label>
                    <input
                      type="text"
                      value={siteForm.data.social_facebook}
                      onChange={e => siteForm.setData('social_facebook', e.target.value)}
                      className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary outline-none"
                      placeholder="https://facebook.com/alhakeembooks"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Instagram Handle / URL</label>
                    <input
                      type="text"
                      value={siteForm.data.social_instagram}
                      onChange={e => siteForm.setData('social_instagram', e.target.value)}
                      className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary outline-none"
                      placeholder="https://instagram.com/alhakeembooks"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Twitter / X URL</label>
                    <input
                      type="text"
                      value={siteForm.data.social_twitter}
                      onChange={e => siteForm.setData('social_twitter', e.target.value)}
                      className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary outline-none"
                      placeholder="https://twitter.com/alhakeembooks"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">WhatsApp Link / Phone</label>
                    <input
                      type="text"
                      value={siteForm.data.social_whatsapp}
                      onChange={e => siteForm.setData('social_whatsapp', e.target.value)}
                      className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary outline-none"
                      placeholder="https://wa.me/2347084500216"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">LinkedIn URL</label>
                    <input
                      type="text"
                      value={siteForm.data.social_linkedin}
                      onChange={e => siteForm.setData('social_linkedin', e.target.value)}
                      className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary outline-none"
                      placeholder="https://linkedin.com/company/alhakeembooks"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">YouTube Channel URL</label>
                    <input
                      type="text"
                      value={siteForm.data.social_youtube}
                      onChange={e => siteForm.setData('social_youtube', e.target.value)}
                      className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary outline-none"
                      placeholder="https://youtube.com/@alhakeembooks"
                    />
                  </div>
                </div>
              </div>
              
              <div className="flex justify-end">
                <button type="submit" disabled={siteForm.processing} className="flex items-center gap-2 bg-primary text-white px-5 py-2.5 rounded-lg font-medium hover:bg-primary/90 transition-colors disabled:opacity-70">
                  <Save className="w-4 h-4" /> Save Store Settings
                </button>
              </div>
            </form>
          </div>
        );

      case "Appearance":
      default:
        return (
          <div className="space-y-6 animate-in fade-in duration-300">
            <h2 className="text-lg font-bold text-gray-900 mb-6">Appearance Preference</h2>
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-3">Theme Mode</h3>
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
                  <span className="text-sm font-medium text-gray-900">System Default</span>
                </button>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 w-full">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">Admin & Store Settings</h1>
          <p className="text-gray-500 mt-1">Manage bookstore configurations, legal policy contents, social media links, and cookie settings.</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden flex flex-col md:flex-row">
        {/* Settings Navigation */}
        <div className="w-full md:w-64 border-b md:border-b-0 md:border-r border-gray-100 p-4">
          <nav className="flex flex-row md:flex-col gap-2 overflow-x-auto md:overflow-visible pb-2 md:pb-0">
            {[
              ...(isAdmin ? [
                { icon: LayoutTemplate, label: "Site & Footer" },
                { icon: FileText, label: "Pages & Content" },
                { icon: ShieldCheck, label: "Legal Policies" },
                { icon: Cookie, label: "Cookie Consent" },
                { icon: Truck, label: "Shipping" },
              ] : []),
              { icon: Palette, label: "Appearance" },
              { icon: Bell, label: "Notifications" },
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
