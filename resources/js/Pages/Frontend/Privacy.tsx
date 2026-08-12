import { usePage } from '@inertiajs/react';

export default function PrivacyPolicyPage() {
  const { globalSettings } = usePage<any>().props;
  const customContent = globalSettings?.privacy_policy_content;

  return (
    <div className="bg-background py-16 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-8 text-center tracking-tight">Privacy Policy</h1>
        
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
                At Alhakeem Bookstore, accessible from Maiduguri and online, one of our main priorities is the privacy of our visitors. This Privacy Policy document contains types of information that is collected and recorded by Alhakeem Bookstore and how we use it.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">1. Information We Collect</h2>
              <p className="mb-4">We collect information that you provide directly to us, including:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Name and contact details (email address, phone number).</li>
                <li>Delivery address across Borno State and nationwide Nigeria.</li>
                <li>Payment transaction tokens processed securely via Paystack.</li>
                <li>Order history and saved wishlist items.</li>
              </ul>

              <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">2. How We Use Your Information</h2>
              <p>
                We use the information we collect to fulfill your orders, communicate with you about shipping and tracking, process returns, and improve your overall bookstore experience.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">3. Data Security & Protection</h2>
              <p>
                We implement SSL security measures to maintain the safety of your personal information. We do not sell or rent your personal data to third parties.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
