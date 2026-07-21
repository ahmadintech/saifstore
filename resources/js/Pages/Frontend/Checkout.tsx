import { useCart } from "@/context/CartContext";
import { Lock, CreditCard, ShoppingBag } from "lucide-react";
import { Link, router } from "@inertiajs/react";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

export default function CheckoutPage() {
  const { cart: items, clearCart } = useCart();
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [shippingLocations, setShippingLocations] = useState<any[]>([]);
  const [selectedLocationId, setSelectedLocationId] = useState("");
  
  useEffect(() => {
    fetch('/api/shipping-locations')
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch');
        return res.json();
      })
      .then(data => setShippingLocations(Array.isArray(data) ? data : []))
      .catch(err => {
        console.error("Error loading shipping locations:", err);
        setShippingLocations([]);
      });
  }, []);

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  
  const selectedLocation = shippingLocations.find(l => l.id === selectedLocationId);
  const shippingCost = selectedLocation ? Number(selectedLocation.price) : 0;
  
  // Disable taxes for simpler logic, or keep if preferred.
  const taxes = 0; // Removing taxes
  const finalTotal = total + shippingCost + taxes;

  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://js.paystack.co/v1/inline.js";
    script.async = true;
    document.body.appendChild(script);
    
    return () => {
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
    };
  }, []);

  const handlePayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      toast.error("Please enter your email address.");
      return;
    }
    
    // Validate phone number (must be at least 10 digits, allow optional + at start)
    const phoneRegex = /^\+?[0-9]{10,15}$/;
    if (!phone) {
      toast.error("Please enter your phone number.");
      return;
    } else if (!phoneRegex.test(phone.replace(/\s+/g, ''))) {
      toast.error("Please enter a valid phone number (10-15 digits).");
      return;
    }

    if (!selectedLocationId) {
      toast.error("Please select a shipping location.");
      return;
    }

    // @ts-ignore
    if (typeof window.PaystackPop === "undefined") {
      toast.error("Payment gateway is loading. Please try again.");
      return;
    }

    // @ts-ignore
    const handler = window.PaystackPop.setup({
      key: import.meta.env.VITE_PAYSTACK_PUBLIC_KEY || 'pk_test_c9b4e75d40a2b8e3a8905b22b10a204689693eb1', // Use env key or fallback
      email: email,
      amount: Math.round(finalTotal * 100), // amount in kobo
      currency: 'NGN',
      callback: function (response: any) {
        toast.success("Payment complete! Processing your order...");
        
        router.post('/checkout/verify', {
          reference: response.reference,
          email: email,
          phone: phone,
          items: items,
          totalAmount: finalTotal,
          shipping_location_id: selectedLocationId
        }, {
          onSuccess: () => {
            clearCart();
            toast.success("Order successful! Redirecting to receipt...");
          },
          onError: () => {
            toast.error("There was an issue processing your order on our servers.");
          }
        });
      },
      onClose: function () {
        toast.error("Payment cancelled.");
      }
    });

    handler.openIframe();
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4">
        <div className="text-center">
          <ShoppingBag className="w-16 h-16 mx-auto text-gray-400 mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Your checkout is empty</h2>
          <p className="text-gray-600 mb-6">Looks like you haven't added anything to your cart yet.</p>
          <Link href="/shop" className="bg-primary text-white px-8 py-3 rounded-full font-medium hover:bg-primary/90 transition-colors inline-block">
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Checkout Form */}
        <div className="lg:col-span-7 space-y-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Contact Information</h2>
            <div className="space-y-4">
              <input 
                type="email" 
                placeholder="Email address" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
              />
              <input 
                type="tel" 
                placeholder="Phone number" 
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
              />
              <p className="text-sm text-gray-500 mt-1">If you don't have an account, one will be automatically created for you so you can track your order.</p>
              <div className="flex items-center pt-2">
                <input type="checkbox" id="offers" className="w-4 h-4 text-primary rounded border-gray-300" />
                <label htmlFor="offers" className="ml-2 text-sm text-gray-600">Email me with news and offers</label>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Shipping Address</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input 
                type="text" 
                placeholder="First name" 
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
              />
              <input 
                type="text" 
                placeholder="Last name" 
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
              />
              <input 
                type="text" 
                placeholder="Address" 
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent outline-none sm:col-span-2"
              />
              <input 
                type="text" 
                placeholder="Apartment, suite, etc. (optional)" 
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent outline-none sm:col-span-2"
              />
              <select
                value={selectedLocationId}
                onChange={e => setSelectedLocationId(e.target.value)}
                required
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent outline-none sm:col-span-2 bg-white"
              >
                <option value="" disabled>Select State/Region</option>
                {shippingLocations.map(loc => (
                  <option key={loc.id} value={loc.id}>{loc.state} - ₦{Number(loc.price).toLocaleString()}</option>
                ))}
              </select>
              <input 
                type="text" 
                placeholder="City" 
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
              />
              <input 
                type="text" 
                placeholder="Postal code" 
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
              />
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Payment Method</h2>
            <div className="bg-white border border-gray-200 rounded-lg p-6 mb-4">
              <div className="flex items-center">
                <input type="radio" name="payment" id="card" className="w-4 h-4 text-primary border-gray-300 focus:ring-primary" defaultChecked />
                <label htmlFor="card" className="ml-2 font-medium flex items-center gap-2">
                  <CreditCard className="w-5 h-5 text-gray-500" />
                  Paystack (Card, Bank Transfer, USSD)
                </label>
              </div>
              <p className="text-sm text-gray-500 ml-6 mt-2">You will be redirected to Paystack's secure checkout to complete your payment.</p>
            </div>
            
            <button 
              onClick={handlePayment}
              className="w-full bg-primary text-white py-4 rounded-xl font-bold text-lg hover:bg-primary/90 transition-colors flex items-center justify-center gap-2 mt-8 shadow-lg shadow-primary/20"
            >
              <Lock className="w-5 h-5" />
              Pay ₦{finalTotal.toFixed(2)}
            </button>
          </div>
        </div>

        {/* Order Summary Sidebar */}
        <div className="lg:col-span-5">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-8 sticky top-8">
            <h3 className="text-xl font-bold text-gray-900 mb-6">Order Summary</h3>
            
            <div className="space-y-4 mb-6 max-h-[400px] overflow-y-auto pr-2 scrollbar-thin">
              {items.map((item) => (
                <div key={item.id} className="flex gap-4">
                  <div className="w-20 h-20 rounded-md overflow-hidden border border-gray-100 flex-shrink-0 relative bg-muted">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    <span className="absolute -top-2 -right-2 bg-gray-500 text-white w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold z-10">
                      {item.quantity}
                    </span>
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium text-sm text-gray-900">{item.name}</h4>
                    <p className="text-gray-500 text-sm mt-1">Qty: {item.quantity}</p>
                    <p className="font-semibold text-gray-900 mt-1">₦{(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-3 pt-6 border-t border-gray-100 text-sm">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span className="font-medium text-gray-900">₦{total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Shipping {selectedLocation ? `(${selectedLocation.state})` : ''}</span>
                <span className="font-medium text-gray-900">{shippingCost === 0 ? 'Free' : `₦${shippingCost.toFixed(2)}`}</span>
              </div>
              <div className="flex justify-between items-center pt-4 border-t border-gray-100 mt-4">
                <span className="text-lg font-bold text-gray-900">Total</span>
                <span className="text-2xl font-bold text-primary">₦{finalTotal.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
