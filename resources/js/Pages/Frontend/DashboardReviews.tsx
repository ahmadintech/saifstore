import { Search, Filter, Star, CheckCircle, XCircle, MoreHorizontal, MessageSquare } from "lucide-react";

export default function ReviewsPage() {
  const reviews = [
    { id: "REV-001", customer: "Sarah Jenkins", product: "Things Fall Apart", rating: 5, text: "Absolutely fantastic book! Arrived in perfect condition and the story is unforgettable.", date: "2 days ago", status: "Approved" },
    { id: "REV-002", customer: "Michael Ross", product: "Riyad as-Salihin", rating: 4, text: "Great book for the price. The binding is a bit stiff initially but softens up.", date: "3 days ago", status: "Pending" },
    { id: "REV-003", customer: "Emily Davis", product: "A5 Hardcover Notebook", rating: 2, text: "Pages started tearing after light use. Very disappointed with the quality.", date: "4 days ago", status: "Rejected" },
    { id: "REV-004", customer: "David Chen", product: "The 7 Habits of Highly Effective People", rating: 5, text: "Best self-development book I've ever owned. Highly recommend to everyone.", date: "1 week ago", status: "Approved" },
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 w-full">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white">Customer Reviews</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Moderate and respond to customer feedback and product ratings.</p>
        </div>
      </div>

      <div className="bg-white dark:bg-[#161b22] rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm overflow-hidden">
        <div className="p-4 sm:p-6 border-b border-gray-100 dark:border-gray-800 flex flex-col sm:flex-row items-center gap-4 justify-between">
          <div className="relative w-full sm:w-96">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input type="text" placeholder="Search reviews..." className="pl-10 pr-4 py-2.5 w-full bg-gray-50 dark:bg-[#0f1115] border border-gray-200 dark:border-gray-700 rounded-xl text-sm focus:ring-2 focus:ring-primary outline-none transition-all" />
          </div>
          <button className="w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-2.5 bg-gray-50 dark:bg-[#0f1115] border border-gray-200 dark:border-gray-700 rounded-xl text-sm font-medium hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
            <Filter className="w-4 h-4" /> Filters
          </button>
        </div>

        <div className="divide-y divide-gray-100 dark:divide-gray-800">
          {reviews.map((review, idx) => (
            <div key={idx} className="p-6 hover:bg-gray-50 dark:hover:bg-gray-800/30 transition-colors">
              <div className="flex flex-col sm:flex-row gap-4 sm:justify-between sm:items-start mb-2">
                <div>
                  <div className="flex items-center gap-3">
                    <h3 className="font-bold text-gray-900 dark:text-white">{review.customer}</h3>
                    <span className="text-xs text-gray-500 px-2 py-1 bg-gray-100 dark:bg-gray-800 rounded-md">on {review.product}</span>
                  </div>
                  <div className="flex items-center gap-1 mt-1 text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className={`w-4 h-4 ${i < review.rating ? 'fill-current' : 'text-gray-200 dark:text-gray-700'}`} />
                    ))}
                    <span className="text-xs text-gray-500 ml-2">{review.date}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {review.status === "Approved" && <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400"><CheckCircle className="w-3.5 h-3.5" /> Approved</span>}
                  {review.status === "Pending" && <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400">Pending Review</span>}
                  {review.status === "Rejected" && <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400"><XCircle className="w-3.5 h-3.5" /> Rejected</span>}
                </div>
              </div>
              <p className="text-gray-600 dark:text-gray-300 text-sm mt-3 leading-relaxed">"{review.text}"</p>
              <div className="flex items-center gap-3 mt-4 pt-4 border-t border-gray-100 dark:border-gray-800">
                <button className="text-sm font-medium text-green-600 hover:text-green-700 transition-colors">Approve</button>
                <button className="text-sm font-medium text-red-600 hover:text-red-700 transition-colors">Reject</button>
                <div className="w-px h-4 bg-gray-200 dark:bg-gray-700 mx-1"></div>
                <button className="text-sm font-medium text-gray-500 hover:text-gray-900 dark:hover:text-white flex items-center gap-1"><MessageSquare className="w-4 h-4" /> Reply</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
