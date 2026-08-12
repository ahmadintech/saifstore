import React from "react";
import { Head, Link } from "@inertiajs/react";
import { CheckCircle, ArrowRight, Package, Truck } from "lucide-react";

export default function CheckoutSuccess({ order }: { order: any }) {
  // Add a nice confetti effect using an inline script or purely rely on CSS animations
  
  return (
    <>
      <Head title="Order Successful - Alhakeem Book Store" />
      
      <div className="min-h-[80vh] bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-xl w-full space-y-8 bg-white p-8 sm:p-10 rounded-3xl shadow-xl border border-gray-100 text-center relative overflow-hidden">
          
          {/* Background decorative elements */}
          <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-green-50 to-transparent pointer-events-none"></div>
          
          <div className="relative z-10 transition-all duration-700">
            <div className="mx-auto w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mb-6 shadow-inner relative">
              <div className="absolute inset-0 bg-green-400 rounded-full animate-ping opacity-20"></div>
              <CheckCircle className="w-12 h-12 text-green-600 transition-all duration-500 delay-300" />
            </div>
            
            <h1 className="text-3xl sm:text-4xl font-black text-gray-900 tracking-tight mb-2">
              Payment Successful!
            </h1>
            <p className="text-lg text-gray-500">
              Thank you for your purchase. Your order has been received and is currently being processed.
            </p>
          </div>

          <div className="mt-8 bg-gray-50 rounded-2xl p-6 text-left border border-gray-100 transition-all duration-700">
            <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
              <Package className="w-5 h-5 text-primary" /> Order Information
            </h3>
            
            <div className="space-y-3 text-sm">
              <div className="flex justify-between border-b border-gray-200 pb-3">
                <span className="text-gray-500">Order Reference</span>
                <span className="font-bold text-gray-900 font-mono">#{String(order?.id || '').substring(0, 8).toUpperCase() || 'REF123'}</span>
              </div>
              <div className="flex justify-between border-b border-gray-200 pb-3">
                <span className="text-gray-500">Date</span>
                <span className="font-semibold text-gray-900">{new Date(order?.created_at || Date.now()).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
              </div>
              <div className="flex justify-between border-b border-gray-200 pb-3">
                <span className="text-gray-500">Total Amount</span>
                <span className="font-black text-primary text-lg">₦{Number(order?.total_amount || 0).toLocaleString()}</span>
              </div>
              <div className="flex justify-between pt-1">
                <span className="text-gray-500">Payment Method</span>
                <span className="font-semibold text-gray-900">Paystack</span>
              </div>
            </div>
          </div>

          <div className="mt-8 bg-blue-50/50 rounded-2xl p-6 text-left border border-blue-100 transition-all duration-700">
             <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center shrink-0">
                  <Truck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">What happens next?</h4>
                  <p className="text-sm text-gray-600 mt-1">
                    We've sent a confirmation email to you with your login details and receipt. You can track your order status live from your dashboard.
                  </p>
                </div>
             </div>
          </div>

          <div className="mt-10 flex flex-col sm:flex-row gap-4 transition-all duration-700">
            <Link 
              href="/dashboard"
              className="flex-1 bg-primary text-white py-4 px-6 rounded-xl font-bold text-lg hover:bg-primary/90 transition-all shadow-lg shadow-primary/30 flex items-center justify-center gap-2 group"
            >
              Go to Dashboard
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            
            <Link 
              href="/shop"
              className="flex-1 bg-white text-gray-900 py-4 px-6 rounded-xl font-bold text-lg border-2 border-gray-200 hover:border-gray-300 hover:bg-gray-50 transition-all flex items-center justify-center"
            >
              Continue Shopping
            </Link>
          </div>
          
        </div>
      </div>
    </>
  );
}
