import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { cn } from "@/lib/utils";
import { usePage } from "@inertiajs/react";

function parseJsonSetting<T>(value: any, fallback: T): T {
  if (!value) return fallback;
  try {
    const parsed = JSON.parse(value);
    return Array.isArray(fallback) && !Array.isArray(parsed) ? fallback : parsed;
  } catch {
    return fallback;
  }
}

const defaultFaqs = [
  {
    question: "How long does shipping take?",
    answer: "Standard shipping typically takes 3-5 business days within the US. Express shipping options are available at checkout for 1-2 day delivery. International shipping takes 7-14 business days depending on the destination."
  },
  {
    question: "What is your return policy?",
    answer: "We offer a 30-day return policy for unused items in their original packaging. Simply initiate a return through your account dashboard or contact our support team. Refunds are processed within 3-5 days of receiving the returned item."
  },
  {
    question: "Are your books original editions?",
    answer: "Yes! 100% authenticity is guaranteed. Every book and stationery item goes through a rigorous quality check by our team before it is shipped to you."
  },
  {
    question: "Do you ship internationally?",
    answer: "Absolutely! We ship to over 50 countries worldwide. Shipping costs and delivery times vary by location and will be calculated at checkout."
  },
  {
    question: "How can I track my order?",
    answer: "Once your order ships, you will receive an email with a tracking number. You can also use our 'Track Order' page with your Order ID and Email to see real-time updates."
  }
];

export default function FAQPage() {
  const { globalSettings = {} } = usePage<any>().props;
  const faqs = parseJsonSetting(globalSettings.faq_items, defaultFaqs as { question: string; answer: string }[]);
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="min-h-screen bg-gray-50 py-16 px-4 sm:px-6">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h1>
          <p className="text-gray-600 text-lg">Find answers to the most common questions about shopping with Alhakeem Book Store.</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className="bg-white border border-gray-200 rounded-xl overflow-hidden transition-all duration-200"
            >
              <button
                className="w-full flex justify-between items-center p-6 text-left focus:outline-none"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span className="font-semibold text-gray-900 pr-4">{faq.question}</span>
                {openIndex === index ? (
                  <ChevronUp className="w-5 h-5 text-primary flex-shrink-0" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-gray-400 flex-shrink-0" />
                )}
              </button>
              
              <div 
                className={cn(
                  "px-6 text-gray-600 leading-relaxed overflow-hidden transition-all duration-300",
                  openIndex === index ? "pb-6 max-h-[500px] opacity-100" : "max-h-0 opacity-0"
                )}
              >
                {faq.answer}
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-12 text-center bg-white p-8 rounded-xl border border-gray-200">
          <h3 className="text-xl font-bold mb-2 text-gray-900">Still have questions?</h3>
          <p className="text-gray-600 mb-6">Our customer support team is here to help you.</p>
          <a href="/contact" className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-primary hover:bg-primary/90 transition-colors">
            Contact Support
          </a>
        </div>
      </div>
    </div>
  );
}
