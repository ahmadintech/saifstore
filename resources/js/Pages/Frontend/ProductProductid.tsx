import Features from "@/components/product/Features";
import ProductBreadcrumb from "@/components/product/ProductBreadcrumb";
import ProductNotFound from "@/components/product/ProductNotFound";
import RelatedProducts from "@/components/product/RelatedProducts";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useCart } from "@/context/CartContext";
import products from "@/data/products.json";
import { cn } from "@/lib/utils";
import {
  Check,
  Heart,
  Minus,
  Plus,
  Share2,
  ShoppingCart,
  Star,
  ZoomIn,
  X
} from "lucide-react";
import { router, usePage } from "@inertiajs/react";
import { useState } from "react";
import { useWishlist } from "@/context/WishlistContext";
import toast from "react-hot-toast";

export default function Product({ id, dbProduct }: { id: string | number, dbProduct?: any }) {
  const { url, props } = usePage<any>();
  const user = props.auth?.user;
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const [quantity, setQuantity] = useState(1);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState("");
  const [isSubmittingReview, setIsSubmittingReview] = useState(false);
  const [isAdding, setIsAdding] = useState(false);
  const [justAdded, setJustAdded] = useState(false);
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [activeTab, setActiveTab] = useState("description");
  const [isZoomed, setIsZoomed] = useState(false);

  let product: any = null;
  if (dbProduct) {
    product = {
      id: dbProduct.id,
      name: dbProduct.name,
      price: parseFloat(dbProduct.price),
      description: dbProduct.description,
      image: dbProduct.images?.length > 0 ? '/storage/' + dbProduct.images[0].image_path : '/placeholder.jpg',
      images: dbProduct.images?.map((img: any) => '/storage/' + img.image_path) || [],
      details: dbProduct.specifications?.map((spec: any) => `${spec.key}: ${spec.value}`) || [],
      rating: dbProduct.reviews?.length > 0 ? (dbProduct.reviews.reduce((acc: number, cur: any) => acc + cur.rating, 0) / dbProduct.reviews.length).toFixed(1) : 0,
      reviewsCount: dbProduct.reviews?.length || 0,
      reviewsData: dbProduct.reviews || [],
      shipping_info: dbProduct.shipping_info,
      warranty_info: dbProduct.warranty_info,
      return_policy: dbProduct.return_policy,
    };
  } else {
    product = { ...products.find((p) => p.id === parseInt(id as string)), rating: 5, reviewsCount: 0, reviewsData: [] };
  }

  if (!product) {
    return <ProductNotFound />;
  }

  const handleAddToCart = async () => {
    setIsAdding(true);

    await new Promise((resolve) => setTimeout(resolve, 300));

    for (let i = 0; i < quantity; i++) {
      addToCart({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        quantity: 1,
      });
    }

    setIsAdding(false);
    setJustAdded(true);

    setTimeout(() => setJustAdded(false), 2000);
  };

  const handleBuyNow = () => {
    handleAddToCart();
    setTimeout(() => router.visit("/cart"), 500);
  };

  const handleQuantityChange = (type: "increment" | "decrement") => {
    if (type === "increment") {
      setQuantity((prev) => prev + 1);
    } else if (type === "decrement" && quantity > 1) {
      setQuantity((prev) => prev - 1);
    }
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      toast.error("You must be logged in to leave a review.");
      router.visit("/login");
      return;
    }
    
    setIsSubmittingReview(true);
    router.post('/reviews', {
      product_id: product.id,
      rating: reviewRating,
      comment: reviewComment
    }, {
      onSuccess: () => {
        setReviewComment("");
        setReviewRating(5);
        setIsSubmittingReview(false);
      },
      onError: () => setIsSubmittingReview(false)
    });
  };

  return (
    <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <ProductBreadcrumb />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mb-12 lg:mb-16">
        <div className="space-y-4">
          <div className="w-full max-w-[700px] mx-auto flex flex-col items-center px-0 sm:px-4">
            <div 
              className="rounded-xl shadow-lg overflow-hidden mb-4 w-full relative group cursor-zoom-in"
              onClick={() => setIsZoomed(true)}
            >
              <img
                src={(product as any).images && (product as any).images.length > 0 ? (product as any).images[selectedImageIdx] : product.image}
                alt="Selected product"
                width={600}
                height={600}
                priority="true"
                fetchPriority="high"
                className="rounded-xl object-cover w-full h-auto max-h-[500px] transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-300 rounded-xl flex items-center justify-center">
                <div className="bg-white/80 backdrop-blur-sm p-3 rounded-full text-gray-800 opacity-0 group-hover:opacity-100 transition-all duration-300 transform scale-90 group-hover:scale-100 shadow-md">
                  <ZoomIn className="w-6 h-6" />
                </div>
              </div>
            </div>

            {/* Image Selector Scroll */}
            {(product as any).images && (product as any).images.length > 1 && (
              <div className="flex gap-3 overflow-x-auto w-full pb-3 scrollbar-hide snap-x snap-mandatory">
                {(product as any).images.map((img: string, idx: number) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImageIdx(idx)}
                    className={cn(
                      "flex-shrink-0 w-24 h-24 rounded-lg overflow-hidden border-2 transition-all snap-start",
                      selectedImageIdx === idx ? "border-primary" : "border-transparent opacity-70 hover:opacity-100 hover:border-gray-300"
                    )}
                  >
                    <img
                      src={img}
                      alt={`Thumbnail ${idx + 1}`}
                      width={96}
                      height={96}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="space-y-6">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-2 lg:mb-4">
            {product.name}
          </h1>
          <div className="flex items-center gap-2 mb-4">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className={cn("h-4 w-4", i < Math.floor(product.rating) ? "fill-primary text-primary" : "text-gray-300")} />
              ))}
            </div>
            <span className="text-sm text-muted-foreground">
              ({product.rating}) • {product.reviewsCount} reviews
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-2xl sm:text-3xl font-bold text-foreground">
              ₦{product.price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </span>
          </div>

          <div className="text-muted-foreground leading-relaxed">
            {dbProduct ? (
                <div dangerouslySetInnerHTML={{ __html: product.description }} />
            ) : (
                <p>{product.description}</p>
            )}
          </div>

          {/* Product Details List */}
          {(product as any).details && (product as any).details.length > 0 && (
            <div className="space-y-2 mt-4">
              <h3 className="font-semibold text-foreground text-sm uppercase tracking-wider">Product Details</h3>
              <ul className="list-disc pl-5 space-y-1 text-sm text-muted-foreground">
                {(product as any).details.map((detail: string, idx: number) => (
                  <li key={idx}>{detail}</li>
                ))}
              </ul>
            </div>
          )}

          <Separator />

          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">
                Quantity
              </label>
              <div className="flex items-center gap-3">
                <div className="flex items-center border border-border rounded-lg">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleQuantityChange("decrement")}
                    disabled={quantity <= 1}
                    className="h-10 w-10 rounded-r-none"
                  >
                    <Minus className="h-4 w-4" />
                  </Button>
                  <span className="px-4 py-2 min-w-[60px] text-center font-medium">
                    {quantity}
                  </span>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleQuantityChange("increment")}
                    className="h-10 w-10 rounded-l-none"
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 w-full">
              <Button
                className={cn(
                  "flex-1 h-14 sm:h-16 text-base font-normal transition-all duration-300 rounded-xl",
                  justAdded
                    ? "bg-green-600 text-white hover:bg-green-600"
                    : "bg-primary text-primary-foreground hover:bg-primary/90"
                )}
                onClick={handleAddToCart}
                disabled={isAdding}
              >
                {isAdding ? (
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                    Adding...
                  </div>
                ) : justAdded ? (
                  <div className="flex items-center gap-2">
                    <Check className="h-4 w-4" />
                    Added to Cart!
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <ShoppingCart className="h-4 w-4" />
                    Add to Cart
                  </div>
                )}
              </Button>

              <Button
                variant="outline"
                onClick={handleBuyNow}
                className="flex-1 h-14 sm:h-16 text-base font-normal rounded-xl"
              >
                Buy Now
              </Button>
            </div>

            <div className="flex flex-wrap items-center gap-2 sm:gap-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => toggleWishlist(product.id)}
                className={cn(
                  "text-muted-foreground hover:text-foreground",
                  isInWishlist(product.id) && "text-destructive"
                )}
              >
                <Heart
                  className={cn("h-4 w-4 mr-2", isInWishlist(product.id) && "fill-current")}
                />
                {isInWishlist(product.id) ? "Remove from Wishlist" : "Add to Wishlist"}
              </Button>

              <Button
                variant="ghost"
                size="sm"
                className="text-muted-foreground hover:text-foreground"
              >
                <Share2 className="h-4 w-4 mr-2" />
                Share
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs Section */}
      <div className="container mx-auto px-0 sm:px-6 mb-12 lg:mb-16 max-w-[1600px]">
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-6 sm:space-x-8 overflow-x-auto scrollbar-hide px-4 sm:px-0">
            {['description', 'specifications', 'reviews'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm capitalize transition-colors",
                  activeTab === tab
                    ? "border-primary text-primary"
                    : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                )}
              >
                {tab}
              </button>
            ))}
          </nav>
        </div>
        
        <div className="py-6 sm:py-8 px-4 sm:px-0">
          {activeTab === 'description' && (
            <div className="prose max-w-none text-gray-600">
              {dbProduct ? (
                <div dangerouslySetInnerHTML={{ __html: product.description }} />
              ) : (
                <>
                  <p>{product.description}</p>
                  <p className="mt-4">
                    Designed to deliver maximum performance and style, this piece is crafted with the highest attention to detail. Experience unparalleled comfort and durability for your everyday lifestyle.
                  </p>
                </>
              )}
            </div>
          )}
          
          {activeTab === 'specifications' && (
            <div className="text-gray-600">
              <ul className="divide-y divide-gray-200 border-t border-b border-gray-200 max-w-2xl">
                {(product as any).details?.map((detail: string, idx: number) => (
                  <li key={idx} className="py-3 flex justify-between">
                    <span className="font-medium text-gray-900">Feature {idx + 1}</span>
                    <span>{detail}</span>
                  </li>
                ))}
                {!((product as any).details) && (
                  <li className="py-3">No specific features listed.</li>
                )}
              </ul>
            </div>
          )}
          
          {activeTab === 'reviews' && (
            <div>
              <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 mb-6 sm:mb-8">
                <div className="text-4xl font-bold text-gray-900">{product.rating || 0}</div>
                <div>
                  <div className="flex text-yellow-400 mb-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className={cn("w-5 h-5", i < Math.floor(product.rating || 0) ? "fill-current" : "text-gray-300")} />
                    ))}
                  </div>
                  <div className="text-sm text-gray-500">Based on {product.reviewsCount} reviews</div>
                </div>
              </div>

              {user ? (
                <form onSubmit={handleReviewSubmit} className="mb-12 bg-gray-50 p-6 rounded-2xl border border-gray-100">
                  <h3 className="text-lg font-bold text-gray-900 mb-4">Write a Review</h3>
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Rating</label>
                    <div className="flex gap-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button type="button" key={star} onClick={() => setReviewRating(star)} className="focus:outline-none hover:scale-110 transition-transform">
                          <Star className={cn("w-8 h-8", star <= reviewRating ? "fill-yellow-400 text-yellow-400" : "text-gray-300")} />
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Your Review</label>
                    <textarea 
                      value={reviewComment}
                      onChange={e => setReviewComment(e.target.value)}
                      required
                      rows={4} 
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all resize-none"
                      placeholder="Share your experience with this product..."
                    />
                  </div>
                  <Button type="submit" disabled={isSubmittingReview}>
                    {isSubmittingReview ? "Submitting..." : "Submit Review"}
                  </Button>
                </form>
              ) : (
                <div className="mb-12 bg-gray-50 p-6 rounded-2xl border border-gray-100 flex items-center justify-between">
                  <p className="text-gray-600">Please sign in to leave a review.</p>
                  <Button onClick={() => router.visit('/login')}>Sign In</Button>
                </div>
              )}

              <div className="space-y-6">
                {product.reviewsData.length === 0 ? (
                  <p className="text-gray-500 italic">No reviews yet. Be the first to review this product!</p>
                ) : (
                  product.reviewsData.map((review: any) => (
                    <div key={review.id} className="border-b border-gray-100 pb-6 last:border-0">
                      <div className="flex items-center justify-between mb-2">
                        <div className="font-medium text-gray-900">{review.user?.name || 'Anonymous User'}</div>
                        <div className="text-sm text-gray-500">{new Date(review.created_at).toLocaleDateString()}</div>
                      </div>
                      <div className="flex text-yellow-400 mb-3">
                         {[...Array(5)].map((_, i) => (
                          <Star key={i} className={cn("w-4 h-4", i < review.rating ? "fill-current" : "text-gray-300")} />
                        ))}
                      </div>
                      <p className="text-gray-600">{review.comment}</p>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      <Features 
        shippingInfo={product.shipping_info} 
        warrantyInfo={product.warranty_info} 
        returnPolicy={product.return_policy} 
      />

      <RelatedProducts product={product} />

      {/* Full Screen Image Zoom Modal */}
      {isZoomed && (
        <div 
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 sm:p-12 cursor-zoom-out animate-in fade-in duration-200"
          onClick={() => setIsZoomed(false)}
        >
          <button 
            className="absolute top-6 right-6 text-white/70 hover:text-white bg-white/10 hover:bg-white/20 p-2 rounded-full backdrop-blur-md transition-all z-10"
            onClick={(e) => { e.stopPropagation(); setIsZoomed(false); }}
          >
            <X className="w-8 h-8" />
          </button>
          <img
            src={(product as any).images && (product as any).images.length > 0 ? (product as any).images[selectedImageIdx] : product.image}
            alt="Zoomed product"
            className="max-w-full max-h-[90vh] object-contain rounded-lg shadow-2xl animate-in zoom-in-95 duration-300"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
}
