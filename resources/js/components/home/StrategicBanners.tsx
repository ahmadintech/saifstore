import { Link } from "@inertiajs/react";
import { ArrowRight } from "lucide-react";

export default function StrategicBanners({ banners = [] }: { banners?: any[] }) {
  const mid1 = banners.find(b => b.position === 'Mid Section 1') || banners.find(b => b.position === 'Hero Side Top');
  const mid2 = banners.find(b => b.position === 'Mid Section 2') || banners.find(b => b.position === 'Hero Side Bottom');
  const midFull = banners.find(b => b.position === 'Mid Section Full') || banners.find(b => b.position === 'Hero Main');

  const banner1Img = mid1 ? mid1.image_url : "https://images.unsplash.com/photo-1511556532299-8f662fc26c06?q=80&w=2070&auto=format&fit=crop";
  const banner1Title = mid1 ? mid1.title : "Street Ready";

  const banner2Img = mid2 ? mid2.image_url : "https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=2070&auto=format&fit=crop";
  const banner2Title = mid2 ? mid2.title : "Elegance & Style";

  const bannerFullImg = midFull ? midFull.image_url : "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?q=80&w=2070&auto=format&fit=crop";
  const bannerFullTitle = midFull ? midFull.title : "Exclusive Releases Drop This Friday";

  return (
    <div className="container mx-auto px-4 sm:px-6 py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Banner 1 */}
        <div className="relative rounded-2xl overflow-hidden group h-[250px] md:h-[300px]">
          <div
            className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
            style={{ backgroundImage: `url(${banner1Img})` }}
          />
          <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors duration-300" />
          <div className="absolute inset-0 p-8 flex flex-col justify-center text-white">
            <span className="text-sm font-semibold uppercase tracking-wider mb-2 text-gray-200">Collection</span>
            <h3 className="text-3xl font-bold mb-4">{banner1Title}</h3>
            <Link href="/shop" className="inline-flex items-center text-sm font-semibold hover:text-primary transition-colors">
              Explore Collection <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Banner 2 */}
        <div className="relative rounded-2xl overflow-hidden group h-[250px] md:h-[300px]">
          <div
            className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
            style={{ backgroundImage: `url(${banner2Img})` }}
          />
          <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors duration-300" />
          <div className="absolute inset-0 p-8 flex flex-col justify-center text-white">
            <span className="text-sm font-semibold uppercase tracking-wider mb-2 text-gray-200">Featured</span>
            <h3 className="text-3xl font-bold mb-4">{banner2Title}</h3>
            <Link href="/shop" className="inline-flex items-center text-sm font-semibold hover:text-primary transition-colors">
              Explore Collection <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
      
      {/* Full Width Banner */}
      <div className="mt-6 relative rounded-2xl overflow-hidden group h-[300px]">
        <div
          className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
          style={{ backgroundImage: `url(${bannerFullImg})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
        <div className="absolute inset-0 p-8 md:p-12 flex flex-col justify-center text-white max-w-xl">
          <span className="bg-primary text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-4 inline-block w-fit">Special</span>
          <h3 className="text-3xl md:text-4xl font-bold mb-4 leading-tight">{bannerFullTitle}</h3>
          <p className="text-gray-200 mb-6">Discover premium selections handpicked just for you.</p>
          <Link href="/shop?category=exclusive" className="inline-flex items-center justify-center px-6 py-3 bg-white text-black font-semibold rounded-lg hover:bg-gray-100 transition-colors w-fit">
            View Lookbook
          </Link>
        </div>
      </div>
    </div>
  );
}
