import ProductList from "@/components/home/ProductList";
import { Link, usePage, Head } from "@inertiajs/react";
import { Suspense, useState } from "react";
import { Filter, X } from "lucide-react";
function ShopContent({ products = [], banners = [] }: { products?: any[], banners?: any[] }) {
  const { url, props } = usePage();
  const searchParams = new URLSearchParams(url.split('?')[1] || "");
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);
  const category = searchParams.get("category");
  const filter = searchParams.get("filter");

  let title = "All Products";
  if (category) {
    const currentCategory = (props.globalCategories as any[])?.find(c => c.id === category);
    title = currentCategory ? currentCategory.name + " Collection" : "Category Collection";
  } else if (filter === "recommended") {
    title = "Everything Recommended";
  } else if (filter === "sale") {
    title = "On Sale";
  }

  const shopAsideBanner = banners.find(b => b.position === 'Shop Aside') || banners.find(b => b.position === 'Hero Side Top');
  const shopFullBanner = banners.find(b => b.position === 'Shop Full') || banners.find(b => b.position === 'Mid Section Full') || banners.find(b => b.position === 'Hero Main');

  const asideImg = shopAsideBanner ? shopAsideBanner.image_url : "https://images.unsplash.com/photo-1531346878377-a5be20888e57?q=80&w=600&auto=format&fit=crop";
  const asideTitle = shopAsideBanner ? shopAsideBanner.title : "Stationery Sale";

  const fullImg = shopFullBanner ? shopFullBanner.image_url : "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?q=80&w=1600&auto=format&fit=crop";
  const fullTitle = shopFullBanner ? shopFullBanner.title : "New Book Arrivals";

  return (
    <>
      <Head title={title} />
      <div className="bg-background px-4 py-8 sm:py-12 lg:py-16 lg:px-8 min-h-screen">
      <div className="w-full max-w-[1600px] mx-auto">
        <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3">
            <h1 className="text-primary leading-tighter text-4xl font-semibold tracking-tight text-balance lg:leading-[1.1] xl:text-5xl">
              {title}
            </h1>
            <p className="text-muted-foreground text-base max-w-2xl text-balance sm:text-lg">
              {filter === "recommended" 
                ? "Handpicked items recommended just for you based on our top sellers and trends."
                : "Browse our extensive collection of books and stationery. Find your next great read today."}
            </p>
          </div>
          
          <div className="flex items-center gap-4">
            <button 
              className="lg:hidden flex items-center gap-2 border border-gray-300 rounded-md py-1.5 px-3 bg-white text-sm font-medium text-gray-700 hover:bg-gray-50"
              onClick={() => setIsMobileFiltersOpen(true)}
            >
              <Filter className="w-4 h-4" />
              Filters
            </button>
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <span className="font-medium hidden sm:inline">Sort by:</span>
              <select className="border border-gray-300 rounded-md py-1.5 px-3 bg-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent">
                <option>Featured</option>
                <option>Newest</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <div className={`${isMobileFiltersOpen ? 'block' : 'hidden'} lg:block space-y-8 bg-white lg:bg-transparent p-6 lg:p-0 rounded-xl lg:rounded-none border lg:border-none border-gray-200 mb-8 lg:mb-0 shadow-lg lg:shadow-none`}>
            <div className="flex justify-between items-center lg:hidden mb-4 pb-4 border-b">
              <h3 className="font-bold text-lg">Filters</h3>
              <button onClick={() => setIsMobileFiltersOpen(false)} className="text-gray-500 hover:text-gray-900"><X className="w-5 h-5"/></button>
            </div>
            
            <div>
              <h3 className="font-bold text-lg mb-4 pb-2 border-b">Categories</h3>
              <ul className="space-y-3 text-sm text-gray-600">
                <li><Link href="/shop" className={`hover:text-primary ${!category ? 'text-primary font-medium' : ''}`}>All Products</Link></li>
                {(props.globalCategories as any[])?.map(cat => (
                  <li key={cat.id}>
                    <Link 
                      href={`/shop?category=${cat.id}`} 
                      className={`hover:text-primary ${category === cat.id ? 'text-primary font-medium' : ''}`}
                    >
                      {cat.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h3 className="font-bold text-lg mb-4 pb-2 border-b">Price Range</h3>
              <ul className="space-y-3 text-sm text-gray-600">
                <li><a href="#" className="hover:text-primary">Under ₦50</a></li>
                <li><a href="#" className="hover:text-primary">₦50 - ₦100</a></li>
                <li><a href="#" className="hover:text-primary">₦100 - ₦150</a></li>
                <li><a href="#" className="hover:text-primary">Over ₦150</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-bold text-lg mb-4 pb-2 border-b">Format</h3>
              <div className="grid grid-cols-2 gap-2">
                {["Paperback", "Hardcover", "E-Book", "Stationery"].map((format) => (
                  <button key={format} className="border border-gray-200 rounded py-2 text-sm hover:border-primary hover:text-primary transition-colors">
                    {format}
                  </button>
                ))}
              </div>
            </div>

            {/* Aside Banner */}
            <div className="mt-8 rounded-xl overflow-hidden relative group hidden lg:block">
              <img 
                src={asideImg}
                alt={asideTitle}
                width={300}
                height={400}
                className="w-full h-[400px] object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-6">
                <span className="text-primary font-bold tracking-wider text-sm uppercase mb-1">Limited Time</span>
                <h4 className="text-white font-bold text-2xl mb-2">{asideTitle}</h4>
                <p className="text-gray-200 text-sm mb-4">Up to 50% off on selected items.</p>
                <a href="/shop?filter=sale" className="text-white text-sm font-semibold hover:text-primary transition-colors inline-flex items-center">
                  Shop Now &rarr;
                </a>
              </div>
            </div>
          </div>

          {/* Product Grid & Top Banner */}
          <div className="lg:col-span-3 space-y-8">
            {/* Full Width Banner */}
            <div className="w-full h-[200px] sm:h-[250px] rounded-2xl overflow-hidden relative group hidden sm:block">
              <img 
                src={fullImg}
                alt={fullTitle}
                width={1200}
                height={400}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/40 flex items-center p-8 sm:p-12">
                <div className="max-w-md">
                  <h3 className="text-white font-bold text-3xl sm:text-4xl mb-3">{fullTitle}</h3>
                  <p className="text-gray-200 mb-6">Discover the latest titles and expand your library with our newest collection.</p>
                  <a href="/shop?category=books" className="bg-primary text-primary-foreground px-6 py-2.5 rounded-full font-medium hover:bg-primary/90 transition-colors">
                    Explore Now
                  </a>
                </div>
              </div>
            </div>

            <ProductList products={products} />
          </div>
        </div>
      </div>
      </div>
    </>
  );
}

export default function Shop({ products = [], banners = [] }: { products?: any[], banners?: any[] }) {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading...</div>}>
      <ShopContent products={products} banners={banners} />
    </Suspense>
  );
}
