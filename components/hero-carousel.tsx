"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const slides = [
  {
    part1: "Enough is",
    part2: "Enough",
    days: 5,
    image:
      "https://i.pinimg.com/736x/3b/0b/44/3b0b44ba6356f80e9c373b4ac4a44128.jpg",
  },
  {
    part1: "Say No",
    part2: "To Galamsey",
    days: 383,
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1400&q=80",
  },
  {
    part1: "Free the",
    part2: "Citizens",
    days: 112,
    image:
      "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1400&q=80",
  },
];

export function HeroCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % slides.length);
    }, 5000);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <section id="home" className="w-full h-screen relative bg-[#050505] overflow-hidden">
      <div className="relative w-full h-full">
        {/* Clickable Slide Background & Text */}
        <a href="https://frooxi.com" target="_blank" rel="noreferrer" className="block cursor-pointer">
          <div className="relative h-screen w-full overflow-hidden">
            {/* Smooth Crossfade Images with Ken Burns Effect */}
            {slides.map((slide, index) => (
              <Image
                key={index}
                src={slide.image}
                alt={`${slide.part1} ${slide.part2}`}
                fill
                className={cn(
                  "absolute inset-0 h-full w-full object-cover transition-all duration-1000 ease-in-out",
                  activeIndex === index ? "opacity-100 scale-103" : "opacity-0 scale-100"
                )}
                sizes="100vw"
                priority={index === 0}
              />
            ))}

            {/* Premium Multi-Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/25 to-transparent" />

            {/* Content & Vertical Indicator Overlay */}
            <div className="absolute inset-x-0 bottom-24 top-20 flex items-end justify-between px-6 pb-10 sm:px-12 md:bottom-28 lg:px-20 lg:pb-14 z-10">
              <div className="max-w-3xl text-white">
                {slides.map((slide, index) => {
                  const isActive = activeIndex === index;
                  return (
                    <div
                      key={index}
                      className={cn(
                        "transition-all duration-700 ease-out-quint flex flex-col gap-1.5 sm:gap-2.5",
                        isActive
                          ? "opacity-100 translate-y-0 relative z-10"
                          : "opacity-0 translate-y-6 absolute pointer-events-none"
                      )}
                    >
                      <p className="text-[11px] font-bold uppercase tracking-[0.35em] text-[#ff2d2d]">
                        Featured campaign
                      </p>

                      <h2 className="mt-1 text-[36px] font-extrabold leading-[1.08] tracking-tight uppercase sm:text-6xl md:text-[68px] lg:text-[76px]">
                        <span className="flex items-center gap-4 flex-wrap whitespace-nowrap">
                          {slide.part1}
                          <span className="inline-block h-[3px] w-12 sm:w-16 bg-[#ff2d2d]" />
                        </span>
                        <span className="block mt-1 sm:mt-2 text-white/95">
                          {slide.part2}
                        </span>
                      </h2>

                      {/* Day Active Pill (Red Theme) */}
                      <div className="mt-5 flex items-center gap-3.5 sm:mt-7">
                        <div className="rounded-full bg-[#ff2d2d] px-5.5 py-3 text-xs font-black uppercase tracking-wider text-white shadow-[0_8px_30px_-6px_rgba(255,45,45,0.4)]">
                          {slide.days} Days Active
                        </div>
                        <div className="flex size-10.5 items-center justify-center rounded-full bg-[#ff2d2d] text-white shadow-[0_8px_30px_-6px_rgba(255,45,45,0.4)] transition-transform duration-300 hover:rotate-45">
                          <svg className="size-4.5 stroke-[2.5]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="7" y1="17" x2="17" y2="7"></line>
                            <polyline points="7 7 17 7 17 17"></polyline>
                          </svg>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Right Side: Custom Vertical Scroll Indicator (Red theme) */}
              <div className="hidden flex-col items-center gap-4.5 md:flex select-none mb-4 mr-2">
                <span className="text-[10px] font-extrabold tracking-wider text-white/30">01</span>
                <div className="relative h-32 w-[2.5px] rounded-full bg-white/10 overflow-hidden">
                  <div
                    className="absolute left-0 w-full rounded-full bg-[#ff2d2d] transition-all duration-500 ease-in-out"
                    style={{
                      height: `${100 / slides.length}%`,
                      top: `${(activeIndex * 100) / slides.length}%`,
                    }}
                  />
                </div>
                <span className="text-[10px] font-extrabold tracking-wider text-white/30">03</span>
              </div>
            </div>
          </div>
        </a>

        {/* Bottom Carousel Navigation Dots (Replaced Campaign Glass tabs) */}
        <div className="absolute inset-x-0 bottom-8 z-20 flex items-center justify-center gap-3 px-4">
          {slides.map((_, index) => {
            const isActive = activeIndex === index;
            return (
              <button
                key={index}
                type="button"
                aria-label={`Go to slide ${index + 1}`}
                onClick={() => setActiveIndex(index)}
                className={cn(
                  "h-2.5 rounded-full transition-all duration-300 backdrop-blur-md cursor-pointer",
                  isActive
                    ? "w-9 bg-[#ff2d2d] shadow-[0_0_15px_rgba(255,45,45,0.6)]"
                    : "w-2.5 bg-white/20 hover:bg-white/40 border border-white/5"
                )}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
