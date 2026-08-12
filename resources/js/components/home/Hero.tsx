import { ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "@inertiajs/react";
import { useEffect, useState } from "react";
import { Button } from "../ui/button";

const carouselItems = [
  {
    id: 1,
    title: "New Releases 2026",
    description: "Discover the latest fiction and non-fiction titles with up to 40% off.",
    image:
      "https://images.unsplash.com/photo-1512820790803-83ca734da794?q=80&w=2024&auto=format&fit=crop",
    link: "/shop",
  },
  {
    id: 2,
    title: "Back to School Essentials",
    description: "Everything you need for the new term — notebooks, pens & more.",
    image:
      "https://images.unsplash.com/photo-1568205612837-017257d2310a?q=80&w=2070&auto=format&fit=crop",
    link: "/shop?category=stationery",
  },
  {
    id: 3,
    title: "Islamic Books Collection",
    description: "Explore our curated selection of Islamic literature and knowledge.",
    image:
      "https://images.unsplash.com/photo-1609599006353-e629aaabfeae?q=80&w=2074&auto=format&fit=crop",
    link: "/shop?category=islamic-books",
  },
];

export default function Hero({ banners = [] }: { banners?: any[] }) {
  const mainBanners = banners.filter(b => b.position === 'Hero Main');
  const sideTopBanner = banners.find(b => b.position === 'Hero Side Top');
  const sideBottomBanner = banners.find(b => b.position === 'Hero Side Bottom');

  const activeCarouselItems = mainBanners.length > 0 ? mainBanners.map((b, i) => ({
    id: b.id,
    title: b.title,
    description: "Discover our latest collection.",
    image: b.image_url,
    link: "/shop",
  })) : carouselItems;

  const topBannerImg = sideTopBanner ? sideTopBanner.image_url : "https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=1974&auto=format&fit=crop";
  const topBannerTitle = sideTopBanner ? sideTopBanner.title : "Bestselling Books";

  const bottomBannerImg = sideBottomBanner ? sideBottomBanner.image_url : "https://images.unsplash.com/photo-1507842217343-583bb7270b66?q=80&w=2070&auto=format&fit=crop";
  const bottomBannerTitle = sideBottomBanner ? sideBottomBanner.title : "Reading Accessories";

  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % activeCarouselItems.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [activeCarouselItems.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % activeCarouselItems.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + activeCarouselItems.length) % activeCarouselItems.length);
  };

  return (
    <div className="container mx-auto px-4 sm:px-6 py-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-6 lg:h-[500px]">
        {/* Main Carousel (2/3 width on large screens) */}
        <div className="lg:col-span-2 relative rounded-2xl overflow-hidden group h-[300px] sm:h-[400px] lg:h-full">
          {activeCarouselItems.map((item, index) => (
            <div
              key={item.id}
              className={`absolute inset-0 transition-opacity duration-1000 ${
                index === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0"
              }`}
            >
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url(${item.image})` }}
              >
                <div className="absolute inset-0 bg-black/40" />
              </div>
              <div className="absolute inset-0 flex flex-col justify-center px-8 sm:px-12 md:px-16 text-white">
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 transform translate-y-0 transition-transform duration-700">
                  {item.title}
                </h2>
                <p className="text-sm sm:text-base md:text-lg mb-8 max-w-md">
                  {item.description}
                </p>
                <div>
                  <Button size="lg" className="bg-primary hover:bg-primary/90 text-white" asChild>
                    <Link href={item.link}>Shop Now</Link>
                  </Button>
                </div>
              </div>
            </div>
          ))}

          {/* Carousel Controls */}
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/30 hover:bg-white/50 backdrop-blur-md rounded-full flex items-center justify-center text-white z-20 opacity-0 group-hover:opacity-100 transition-opacity"
            aria-label="Previous slide"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/30 hover:bg-white/50 backdrop-blur-md rounded-full flex items-center justify-center text-white z-20 opacity-0 group-hover:opacity-100 transition-opacity"
            aria-label="Next slide"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Carousel Indicators */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex space-x-2 z-20">
            {activeCarouselItems.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-2.5 h-2.5 rounded-full transition-all ${
                  index === currentSlide ? "bg-primary w-8" : "bg-white/60 hover:bg-white"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Side Banners (1/3 width on large screens) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4 lg:gap-6 h-full">
          {/* Top Banner */}
          <Link href="/shop" className="relative rounded-2xl overflow-hidden group block h-[200px] lg:h-[calc(50%-12px)]">
            <div
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
              style={{ backgroundImage: `url(${topBannerImg})` }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
            </div>
            <div className="absolute bottom-0 left-0 p-6 text-white w-full">
              <span className="bg-primary text-xs font-bold px-2 py-1 rounded uppercase tracking-wider mb-2 inline-block">Featured</span>
              <h3 className="text-xl font-bold mb-1">{topBannerTitle}</h3>
              <p className="text-sm text-gray-200">Shop Now</p>
            </div>
          </Link>

          {/* Bottom Banner */}
          <Link href="/shop" className="relative rounded-2xl overflow-hidden group block h-[200px] lg:h-[calc(50%-12px)]">
            <div
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
              style={{ backgroundImage: `url(${bottomBannerImg})` }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
            </div>
            <div className="absolute bottom-0 left-0 p-6 text-white w-full">
              <span className="bg-red-500 text-xs font-bold px-2 py-1 rounded uppercase tracking-wider mb-2 inline-block">Hot Sale</span>
              <h3 className="text-xl font-bold mb-1">{bottomBannerTitle}</h3>
              <p className="text-sm text-gray-200">Limited time offer</p>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}
