import { usePage } from '@inertiajs/react';

export default function TermsPage() {
  const { globalSettings } = usePage<any>().props;
  const customContent = globalSettings?.terms_service_content;

  return (
    <div className="bg-background py-16 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-8 text-center tracking-tight">Terms of Service</h1>
        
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
                Welcome to Alhakeem Bookstore! These terms and conditions outline the rules and regulations for the use of Alhakeem Bookstore's Website and Retail Services.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">1. Product Authenticity Guarantee</h2>
              <p>
                All books, Holy Quran editions, Islamic literature, and stationery products sold at Alhakeem Bookstore are guaranteed 100% genuine and sourced directly from verified global publishers.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">2. Orders and Payment</h2>
              <p>
                All prices are quoted in Nigerian Naira (NGN). Orders are confirmed upon successful payment verification.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">3. Delivery & Dispatch</h2>
              <p>
                Delivery times vary by destination state. Orders within Maiduguri are delivered same-day or next-day, while interstate shipping typically takes 2-5 business days.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
