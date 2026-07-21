import { useWishlist } from "@/context/WishlistContext";
import { useCart } from "@/context/CartContext";
import { Link } from "@inertiajs/react";
import { Heart, ShoppingBag, Trash2, ArrowRight } from "lucide-react";
import toast from "react-hot-toast";
import { useEffect, useState } from "react";
import axios from "axios";

export default function WishlistPage() {
  const { wishlist, toggleWishlist } = useWishlist();
  const { addToCart } = useCart();
  const [products, setProducts] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (wishlist.length === 0) {
      setProducts([]);
      setIsLoading(false);
      return;
    }

    axios.post('/api/products/batch', { ids: wishlist })
      .then(res => {
        setProducts(res.data);
        setIsLoading(false);
      })
      .catch(err => {
        console.error(err);
        setIsLoading(false);
      });
  }, [wishlist]);

  const handleAddToCart = (product: any) => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image_path || (product.images && product.images.length > 0 ? `/storage/${product.images[0].image_path}` : 'https://placehold.co/600x400'),
    });
    toast.success(`${product.name} added to cart`);
  };

  return (
    <div className="bg-gray-50 min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-3 mb-8">
          <Heart className="w-8 h-8 text-primary fill-primary/10" />
          <h1 className="text-3xl font-bold text-gray-900">Your Wishlist</h1>
          <span className="bg-gray-200 text-gray-700 py-1 px-3 rounded-full text-sm font-medium ml-2">
            {wishlist.length} items
          </span>
        </div>

        {isLoading ? (
          <div className="flex justify-center py-20">
            <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : products.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-12 text-center">
            <Heart className="w-16 h-16 mx-auto text-gray-300 mb-4" />
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Your wishlist is empty</h2>
            <p className="text-gray-500 mb-6 max-w-md mx-auto">
              Save your favorite items here so you never lose track of them. Explore our shop to find items you love!
            </p>
            <Link href="/shop" className="bg-primary text-white px-8 py-3 rounded-full font-medium hover:bg-primary/90 transition-colors inline-block">
              Explore Shop
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((item) => (
              <div key={item.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden group">
                <div className="relative aspect-square bg-gray-100">
                  <img 
                    src={item.image_path ? `/storage/${item.image_path}` : (item.images && item.images.length > 0 ? `/storage/${item.images[0].image_path}` : 'https://placehold.co/600x400')} 
                    alt={item.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                  />
                  <button 
                    onClick={() => toggleWishlist(item.id)}
                    className="absolute top-4 right-4 w-8 h-8 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-red-500 hover:bg-red-50 hover:scale-110 transition-all shadow-sm"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <div className="p-5">
                  <Link href={`/product/${item.id}`}>
                    <h3 className="font-semibold text-gray-900 line-clamp-1 hover:text-primary transition-colors">{item.name}</h3>
                  </Link>
                  <p className="font-bold text-gray-900 mt-2 text-lg">₦{Number(item.price).toLocaleString()}</p>
                  
                  <button 
                    onClick={() => handleAddToCart(item)}
                    className="w-full mt-4 flex items-center justify-center gap-2 bg-gray-900 text-white py-2.5 rounded-xl font-medium hover:bg-gray-800 transition-colors"
                  >
                    <ShoppingBag className="w-4 h-4" /> Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
