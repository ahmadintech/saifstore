import { Link } from "@inertiajs/react";

export default function ReturnsPage() {
  return (
    <div className="bg-background py-16 px-4 sm:px-6">
      <div className="max-w-3xl mx-auto prose prose-blue prose-lg">
        <h1 className="text-4xl font-bold text-gray-900 mb-8 text-center">Return & Refund Policy</h1>
        
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
          <p className="text-gray-600 mb-6 leading-relaxed">
            At Saif Store, we want you to be completely satisfied with your purchase. If for any reason you are not entirely happy, we offer a straightforward 30-day return policy.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">1. Conditions for Returns</h2>
          <ul className="list-disc pl-6 text-gray-600 mb-6 space-y-2">
            <li>Items must be returned within 30 days of the delivery date.</li>
            <li>Shoes must be unworn, in their original condition, and show no signs of wear outside.</li>
            <li>All original tags and packaging (including the shoebox) must be intact and undamaged.</li>
            <li>Final sale items are not eligible for returns or exchanges.</li>
          </ul>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">2. How to Initiate a Return</h2>
          <ol className="list-decimal pl-6 text-gray-600 mb-6 space-y-2">
            <li>Log into your account or visit our <Link href="/contact" className="text-primary hover:underline">Contact Page</Link>.</li>
            <li>Provide your Order ID and the reason for the return.</li>
            <li>We will email you a prepaid return shipping label.</li>
            <li>Pack the items securely in their original packaging and drop them off at the designated carrier.</li>
          </ol>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">3. Refunds</h2>
          <p className="text-gray-600 mb-6 leading-relaxed">
            Once we receive and inspect your returned item, we will process your refund within 3-5 business days. The funds will be credited back to your original method of payment. Please note that original shipping costs are non-refundable.
          </p>

          <div className="mt-10 bg-gray-50 p-6 rounded-lg border border-gray-200 text-center">
            <h3 className="font-bold text-lg text-gray-900 mb-2">Need Help?</h3>
            <p className="text-gray-600 mb-4 text-sm">If you have any questions regarding our return policy, please don't hesitate to reach out.</p>
            <Link href="/contact" className="text-primary font-medium hover:underline">Contact Customer Support</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
