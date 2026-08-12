import { usePage } from '@inertiajs/react';

export default function CookiesPolicyPage() {
  const { globalSettings } = usePage<any>().props;
  const customContent = globalSettings?.cookie_policy_content;

  return (
    <div className="bg-background py-16 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-8 text-center tracking-tight">Cookie Policy</h1>
        
        <div className="bg-white p-8 sm:p-10 rounded-2xl shadow-sm border border-gray-100 space-y-6">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest border-b border-gray-100 pb-4">
            Alhakeem Bookstore • Last updated: July 2026
          </p>

          {customContent ? (
            <div className="prose prose-gray max-w-none whitespace-pre-wrap text-gray-700 leading-relaxed">
              {customContent}
            </div>
          ) : (
            <div className="space-y-6 text-gray-600 leading-relaxed">
              <p>
                This is the Cookie Policy for Alhakeem Bookstore. Cookies are small text files stored on your device when you visit our website.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">1. How We Use Cookies</h2>
              <p>
                We use cookies to keep track of your shopping cart items, preserve your logged-in session, remember wishlist preferences, and collect anonymous traffic statistics to optimize store performance.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">2. Types of Cookies We Use</h2>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>Essential Cookies:</strong> Required for cart functionality, user login, and secure checkout.</li>
                <li><strong>Preference Cookies:</strong> Remember your currency and language preferences.</li>
                <li><strong>Analytics Cookies:</strong> Help us understand which book titles and categories are most popular.</li>
              </ul>

              <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">3. Managing Your Cookie Preferences</h2>
              <p>
                You can accept or decline non-essential cookies using our floating cookie consent banner, or through your web browser's settings.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
