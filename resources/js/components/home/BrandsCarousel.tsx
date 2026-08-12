import React from 'react';

interface BrandLogo {
  name: string;
  subtitle?: string;
  svg: React.ReactNode;
}

const brandLogos: BrandLogo[] = [
  {
    name: "PENGUIN BOOKS",
    svg: (
      <svg className="w-8 h-8 mr-2 fill-current" viewBox="0 0 24 24">
        <path d="M12 2C9.2 2 7 4.2 7 7v4c0 3.9 2.5 7.3 6 8.5V22h2v-2.5c3.5-1.2 6-4.6 6-8.5V7c0-2.8-2.2-5-5-5zm-1 9c-.6 0-1-.4-1-1s.4-1 1-1 1 .4 1 1-.4 1-1 1zm4 0c-.6 0-1-.4-1-1s.4-1 1-1 1 .4 1 1-.4 1-1 1z"/>
      </svg>
    )
  },
  {
    name: "STAEDTLER",
    svg: (
      <svg className="w-8 h-8 mr-2 fill-current" viewBox="0 0 24 24">
        <path d="M12 2L2 22h20L12 2zm0 4.5l6.5 13H5.5L12 6.5z"/>
      </svg>
    )
  },
  {
    name: "MOLESKINE",
    svg: (
      <svg className="w-8 h-8 mr-2 fill-current" viewBox="0 0 24 24">
        <rect x="3" y="4" width="18" height="16" rx="2" fill="none" stroke="currentColor" strokeWidth="2"/>
        <line x1="9" y1="4" x2="9" y2="20" stroke="currentColor" strokeWidth="2"/>
        <circle cx="15" cy="12" r="2" fill="currentColor"/>
      </svg>
    )
  },
  {
    name: "OXFORD",
    subtitle: "UNIVERSITY PRESS",
    svg: (
      <svg className="w-8 h-8 mr-2 fill-current" viewBox="0 0 24 24">
        <path d="M12 2L3 7v10l9 5 9-5V7l-9-5zm0 2.3l6.7 3.7L12 11.7 5.3 8 12 4.3zM5 9.5l6 3.3v6.7l-6-3.3V9.5zm14 6.7l-6 3.3v-6.7l6-3.3v6.7z"/>
      </svg>
    )
  },
  {
    name: "CAMBRIDGE",
    subtitle: "UNIVERSITY PRESS",
    svg: (
      <svg className="w-8 h-8 mr-2 fill-current" viewBox="0 0 24 24">
        <path d="M12 2L2 6v12l10 4 10-4V6L12 2zm0 2.2l7.5 3L12 10.2 4.5 7.2 12 4.2zM4 8.7l7 2.8v8.3l-7-2.8V8.7zm16 8.3l-7 2.8v-8.3l7-2.8v8.3z"/>
      </svg>
    )
  },
  {
    name: "SCHOLASTIC",
    svg: (
      <svg className="w-8 h-8 mr-2 fill-current" viewBox="0 0 24 24">
        <path d="M4 6h16v2H4V6zm0 5h16v2H4v-2zm0 5h16v2H4v-2z"/>
      </svg>
    )
  },
  {
    name: "DAR-US-SALAM",
    svg: (
      <svg className="w-8 h-8 mr-2 fill-current" viewBox="0 0 24 24">
        <path d="M12 3L2 12h3v8h14v-8h3L12 3zm0 4.5l5 4.5v6H7v-6l5-4.5z"/>
      </svg>
    )
  },
  {
    name: "FABER-CASTELL",
    svg: (
      <svg className="w-8 h-8 mr-2 fill-current" viewBox="0 0 24 24">
        <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V5h14v14zM7 10h10v2H7zm0 4h7v2H7z"/>
      </svg>
    )
  },
  {
    name: "CASSAVA REPUBLIC",
    svg: (
      <svg className="w-8 h-8 mr-2 fill-current" viewBox="0 0 24 24">
        <path d="M17 8C8 10 59 16.5 17 8zm0 0C8 10 59 16.5 17 8zM12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/>
      </svg>
    )
  },
  {
    name: "HARPERCOLLINS",
    svg: (
      <svg className="w-8 h-8 mr-2 fill-current" viewBox="0 0 24 24">
        <path d="M13.5 2c-3 0-5.5 2.5-5.5 5.5 0 2.5 1.5 4.5 3.5 5.2V17h4v-4.3c2-.7 3.5-2.7 3.5-5.2 0-3-2.5-5.5-5.5-5.5zm-5 18h10v2h-10v-2z"/>
      </svg>
    )
  }
];

// Repeat logos 3 times for smooth infinite ticker
const scrollLogos = [...brandLogos, ...brandLogos, ...brandLogos];

export default function BrandsCarousel() {
  return (
    <div className="bg-gray-50/80 py-12 border-b border-gray-200/80 overflow-hidden relative">
      <div className="container mx-auto px-4 mb-8 text-center">
        <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">
          Trusted by top global publishers & stationery brands
        </p>
      </div>

      <div className="relative w-full flex items-center overflow-hidden">
        {/* Gradient fades on left and right */}
        <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-r from-gray-50 to-transparent z-10 pointer-events-none"></div>
        <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-l from-gray-50 to-transparent z-10 pointer-events-none"></div>

        <div
          className="flex w-max items-center"
          style={{
            animation: 'scroll 35s linear infinite',
          }}
        >
          {scrollLogos.map((brand, idx) => (
            <div
              key={`${brand.name}-${idx}`}
              className="flex items-center justify-center px-8 sm:px-12 opacity-50 hover:opacity-100 transition-opacity grayscale hover:grayscale-0 cursor-pointer text-gray-700 hover:text-primary group"
            >
              <div className="flex items-center space-x-3 bg-white px-5 py-3 rounded-xl border border-gray-200/60 shadow-sm group-hover:shadow-md group-hover:border-primary/30 transition-all">
                {brand.svg}
                <div className="flex flex-col text-left">
                  <span className="text-sm sm:text-base font-extrabold tracking-tight whitespace-nowrap text-gray-900 group-hover:text-primary transition-colors">
                    {brand.name}
                  </span>
                  {brand.subtitle && (
                    <span className="text-[10px] font-bold text-gray-500 tracking-wider -mt-1">
                      {brand.subtitle}
                    </span>
                  )}
                </div>
              </div>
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
