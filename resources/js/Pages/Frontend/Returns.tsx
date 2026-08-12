import { usePage } from '@inertiajs/react';

export default function ReturnsPage() {
  const { globalSettings } = usePage<any>().props;
  const customContent = globalSettings?.return_policy_content;

  return (
    <div className="bg-background py-16 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-8 text-center tracking-tight">Returns & Refund Policy</h1>
        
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
                At Alhakeem Bookstore, customer satisfaction is our top priority. We offer a hassle-free 14-day return and exchange policy for books and stationery.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Return Eligibility</h2>
              <ul className="list-disc pl-6 space-y-2">
                <li>Items must be unused, in original condition with undamaged binding and packaging.</li>
                <li>Defective, misprinted, or damaged books received upon delivery are eligible for immediate replacement at zero extra cost.</li>
              </ul>

              <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Refund Process</h2>
              <p>
                Once inspected, eligible refunds will be issued within 3-5 business days via bank transfer or original payment method.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
