import ProductList from "@/components/home/ProductList";
import Hero from "@/components/home/Hero";
import StrategicBanners from "@/components/home/StrategicBanners";
import BrandsCarousel from "@/components/home/BrandsCarousel";
import { Link, Head, usePage } from "@inertiajs/react";
import { ArrowRight, Truck, ShieldCheck, RefreshCw, Star, Heart } from "lucide-react";

function parseJsonSetting<T>(value: any, fallback: T): T {
  if (!value) return fallback;
  try {
    const parsed = JSON.parse(value);
    return Array.isArray(fallback) && !Array.isArray(parsed) ? fallback : parsed;
  } catch {
    return fallback;
  }
}

const featureIcons: Record<string, any> = {
  truck: Truck,
  shield: ShieldCheck,
  refresh: RefreshCw,
  star: Star,
  heart: Heart,
};

const defaultFeatures = [
  { title: "Free Shipping", description: "On all orders over ₦150. Fast delivery straight to your door.", icon: "truck" },
  { title: "Secure Payments", description: "100% secure payment processing with all major credit cards.", icon: "shield" },
  { title: "30-Day Returns", description: "Not happy? Return your items within 30 days for a full refund.", icon: "refresh" },
];

export default function Home({ featuredProducts = [], banners = [] }: { featuredProducts?: any[], banners?: any[] }) {
  const { globalSettings = {} } = usePage<any>().props;

  const featuredTitle = globalSettings.home_featured_title || "Featured Products";
  const featuredSubtitle = globalSettings.home_featured_subtitle || "Discover our most popular picks of the season.";
  const features = parseJsonSetting(globalSettings.home_features_json, defaultFeatures as { title: string; description: string; icon: string }[]);

  return (
    <>
      <Head title="Home" />
      <div className="bg-background min-h-screen pb-12">
      <Hero banners={banners} />

      {/* Featured Products Section */}
      <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 py-12">
        <div className="flex flex-col sm:flex-row justify-between items-end sm:items-center mb-8 gap-4">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 mb-2">{featuredTitle}</h2>
            <p className="text-muted-foreground">{featuredSubtitle}</p>
          </div>
          <Link href="/shop" className="group flex items-center text-primary font-semibold hover:text-primary/80 transition-colors">
            View All <ArrowRight className="ml-2 w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
        <ProductList products={featuredProducts} />
      </div>

      <StrategicBanners banners={banners} />

      {/* Newsletter or Value Props Section */}
      <div className="bg-gray-50 border-y border-gray-100 py-16 mt-12">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            {features.map((feature, idx) => {
              const Icon = featureIcons[feature.icon] || Truck;
              return (
                <div key={idx} className="p-6">
                  <div className="w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-4"><Icon className="w-6 h-6" /></div>
                  <h3 className="font-bold text-lg mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground text-sm">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <BrandsCarousel />
    </div>
    </>
  );
}
