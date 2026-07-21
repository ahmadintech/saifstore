export default function PrivacyPolicyPage() {
  return (
    <div className="bg-background py-16 px-4 sm:px-6">
      <div className="max-w-3xl mx-auto prose prose-blue prose-lg">
        <h1 className="text-4xl font-bold text-gray-900 mb-8 text-center">Privacy Policy</h1>
        
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
          <p className="text-gray-600 mb-6 leading-relaxed">
            Last updated: July 13, 2026<br/><br/>
            At Saif Store, we take your privacy seriously. This Privacy Policy outlines how we collect, use, and protect your personal information when you visit our website and purchase our products.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">1. Information We Collect</h2>
          <p className="text-gray-600 mb-4">We collect information that you provide directly to us, including:</p>
          <ul className="list-disc pl-6 text-gray-600 mb-6 space-y-2">
            <li>Name and contact information (email address, phone number).</li>
            <li>Shipping and billing addresses.</li>
            <li>Payment information (processed securely through our payment providers).</li>
            <li>Purchase history and saved items.</li>
          </ul>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">2. How We Use Your Information</h2>
          <p className="text-gray-600 mb-6 leading-relaxed">
            We use the information we collect to fulfill your orders, communicate with you about shipping and tracking, process returns, and improve your overall shopping experience. With your consent, we may also send you promotional emails about new sneaker drops and exclusive sales.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">3. Information Sharing</h2>
          <p className="text-gray-600 mb-6 leading-relaxed">
            We do not sell your personal information to third parties. We only share information with trusted service providers who assist us in operating our website, conducting our business, or servicing you, so long as those parties agree to keep this information confidential (e.g., shipping carriers, payment processors).
          </p>
          
          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">4. Data Security</h2>
          <p className="text-gray-600 mb-6 leading-relaxed">
            We implement a variety of security measures to maintain the safety of your personal information. All sensitive payment information is transmitted via Secure Socket Layer (SSL) technology and then encrypted into our payment gateway providers' database.
          </p>
        </div>
      </div>
    </div>
  );
}
