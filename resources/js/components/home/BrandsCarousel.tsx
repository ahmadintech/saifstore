import React from 'react';

const brands = [
  "KitchenAid", "Samsung", "Breville", "Cuisinart", "Sony", 
  "Philips", "Ninja", "LG", "Dyson", "Panasonic"
];

// Triple the array to ensure enough width for seamless infinite scrolling
const scrollBrands = [...brands, ...brands, ...brands];

export default function BrandsCarousel() {
  return (
    <div className="bg-white py-12 border-b border-gray-100 overflow-hidden relative">
      <div className="container mx-auto px-4 mb-8 text-center">
        <p className="text-sm font-semibold text-gray-500 uppercase tracking-widest">Trusted by top global brands</p>
      </div>
      
      <div className="relative w-full flex items-center overflow-hidden">
        {/* Gradient fades for smooth edges */}
        <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none"></div>
        <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none"></div>

        <div 
          className="flex w-max"
          style={{
            animation: 'scroll 40s linear infinite',
          }}
        >
          {scrollBrands.map((brand, idx) => (
            <div 
              key={`${brand}-${idx}`} 
              className="flex items-center justify-center px-8 sm:px-16 opacity-40 hover:opacity-100 transition-opacity grayscale hover:grayscale-0 cursor-default"
            >
              <span className="text-2xl sm:text-3xl font-black tracking-tighter text-gray-800 uppercase whitespace-nowrap">
                {brand}
              </span>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(calc(-33.333333%));
          }
        }
      `}</style>
    </div>
  );
}
