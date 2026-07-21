import { Search, Filter, Star, CheckCircle, XCircle, MoreHorizontal, MessageSquare, Trash2 } from "lucide-react";
import { router } from "@inertiajs/react";

export default function ReviewsPage({ reviews = [] }: { reviews?: any[] }) {
  // Static array removed, using props.reviews

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 w-full">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">Customer Reviews</h1>
          <p className="text-gray-500 mt-1">Moderate and respond to customer feedback and product ratings.</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-4 sm:p-6 border-b border-gray-100 flex flex-col sm:flex-row items-center gap-4 justify-between">
          <div className="relative w-full sm:w-96">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input type="text" placeholder="Search reviews..." className="pl-10 pr-4 py-2.5 w-full bg-gray-50 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-primary outline-none transition-all" />
          </div>
          <button className="w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm font-medium hover:bg-gray-100 transition-colors">
            <Filter className="w-4 h-4" /> Filters
          </button>
        </div>

        <div className="divide-y divide-gray-100">
          {reviews.map((review, idx) => (
            <div key={idx} className="p-6 hover:bg-gray-50 transition-colors">
              <div className="flex flex-col sm:flex-row gap-4 sm:justify-between sm:items-start mb-2">
                <div>
                  <div className="flex items-center gap-3">
                    <h3 className="font-bold text-gray-900">{review.user?.name || 'Guest'}</h3>
                    <span className="text-xs text-gray-500 px-2 py-1 bg-gray-100 rounded-md">on {review.product?.name || 'Unknown Product'}</span>
                  </div>
                  <div className="flex items-center gap-1 mt-1 text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className={`w-4 h-4 ${i < review.rating ? 'fill-current' : 'text-gray-200'}`} />
                    ))}
                    <span className="text-xs text-gray-500 ml-2">{new Date(review.created_at).toLocaleDateString()}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {review.status === "Approved" && <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium bg-green-100 text-green-800"><CheckCircle className="w-3.5 h-3.5" /> Approved</span>}
                  {(!review.status || review.status === "Pending") && <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium bg-orange-100 text-orange-800">Pending Review</span>}
                  {review.status === "Rejected" && <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium bg-red-100 text-red-800"><XCircle className="w-3.5 h-3.5" /> Rejected</span>}
                </div>
              </div>
              <p className="text-gray-600 text-sm mt-3 leading-relaxed">"{review.comment}"</p>
              <div className="flex items-center gap-3 mt-4 pt-4 border-t border-gray-100 justify-end">
                <button 
                  onClick={() => {
                    if (confirm('Are you sure you want to delete this review?')) {
                      router.delete(`/dashboard/reviews/${review.id}`);
                    }
                  }} 
                  className="text-sm font-medium text-red-600 hover:text-red-700 transition-colors flex items-center gap-1"
                >
                  <Trash2 className="w-4 h-4" /> Delete Review
                </button>
              </div>
            </div>
          ))}
          {reviews.length === 0 && (
            <div className="p-12 text-center text-gray-500">
              No reviews found.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
