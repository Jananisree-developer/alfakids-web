import React, { useState, useEffect } from "react";
import { X, Sparkles } from "lucide-react";

export default function PromoBannerCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  // Slides Data
  const slides = [
    {
      id: 1,
      brand: "SAMSUNG",
      headline: "Unleash your creativity",
      subHeadline: "with the new",
      productName: "Galaxy Tab S9 FE+",
      ctaText: "Buy Now",
      ctaLink: "https://www.samsung.com",
      image:
        "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=500&auto=format&fit=crop&q=80",
      gradient: "from-[#18034A] via-[#350A84] to-[#5412A8]",
    },
    {
      id: 2,
      brand: "ALFAKIDZ",
      headline: "Level Up Your Skills",
      subHeadline: "join the masterclass",
      productName: "Summer Art Pass 🎨",
      ctaText: "Explore",
      ctaLink: "#",
      image:
        "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=500&auto=format&fit=crop&q=80",
      gradient: "from-[#1E1B4B] via-[#4338CA] to-[#6C3CFF]",
    },
  ];

  // Auto-scroll every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  if (!isVisible) return null;

  const slide = slides[currentSlide];

  return (
    <div className="w-full my-4 select-none">
      {/* 1. Main Banner Card */}
      <div
        className={`relative w-full rounded-[28px] p-5 sm:p-6 overflow-hidden shadow-lg bg-gradient-to-r ${slide.gradient} transition-all duration-500 min-h-[170px] sm:min-h-[190px] flex items-center justify-between`}
      >
        {/* Subtle Background Pattern Dots */}
        <div className="absolute right-0 bottom-0 w-36 h-36 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:10px_10px] pointer-events-none" />

        {/* Top-Right Badges: "Ad" + Close "✕" */}
        <div className="absolute top-3.5 right-3.5 flex items-center gap-1.5 z-20">
          <span className="bg-white/20 backdrop-blur-md text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
            Ad
          </span>
          <button
            onClick={() => setIsVisible(false)}
            className="w-5 h-5 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-md text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X size={12} strokeWidth={2.5} />
          </button>
        </div>

        {/* Left Content Area */}
        <div className="relative z-10 flex flex-col justify-between max-w-[55%] sm:max-w-[50%]">
          {/* Brand Name */}
          <span className="text-body-h2 text-white uppercase mb-1">
            {slide.brand}
          </span>

          {/* Titles */}
          <div className="space-y-0.5">
            <h3 className="text-white text-h3">
              {slide.headline}
            </h3>
            <p className="text-body-2 text-white">
              {slide.subHeadline}
            </p>
            <h2 className="text-white text-h1">
              {slide.productName}
            </h2>
          </div>

          {/* Buy Now CTA Button */}
          <div className="mt-3">
            <a
              href={slide.ctaLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center bg-white text-btn-md hover:bg-slate-100 active:scale-95  px-4 py-1.5 rounded-full shadow-md transition-all cursor-pointer"
            >
              {slide.ctaText}
            </a>
          </div>
        </div>

        {/* Right Graphic / Mockup Area with Floating Sparkles */}
        <div className="relative z-10 w-[45%] sm:w-[50%] flex items-center justify-end">
          {/* Tablet Mockup with Digital Art */}
          <div className="relative rotate-[-4deg] hover:rotate-0 transition-transform duration-300">
            {/* Tablet Frame */}
            <div className="w-30 sm:w-46 h-24 sm:h-26 bg-slate-900 rounded-xl p-1 shadow-2xl border-2 border-slate-700">
              <img
                src={slide.image}
                alt={slide.productName}
                className="w-full h-full object-cover rounded-lg"
              />
            </div>

            {/* Floating Sparkles ✨ */}
            <span className="absolute -top-2 -left-2 text-yellow-300 text-sm animate-pulse">
              ✨
            </span>
            <span className="absolute -bottom-1 -right-1 text-yellow-300 text-xs animate-bounce">
              ✨
            </span>
          </div>
        </div>
      </div>

      {/* 2. Carousel Pagination Dots */}
      <div className="flex justify-center items-center gap-1.5 mt-2.5">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentSlide(idx)}
            className={`transition-all duration-300 rounded-full h-1.5 cursor-pointer ${
              currentSlide === idx
                ? "w-6 bg-[#6C3CFF]" // Active Purple Pill
                : "w-2 bg-slate-300 hover:bg-slate-400" // Inactive Dot
            }`}
          />
        ))}
      </div>
    </div>
  );
}