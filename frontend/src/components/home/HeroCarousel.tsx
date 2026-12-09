"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

interface Slide {
  id: number;
  badge: string;
  title: string;
  subtitle: string;
  ctaText: string;
  ctaHref: string;
  image: string;
}

const SLIDES: Slide[] = [
  {
    id: 1,
    badge: "New Collection · 2026",
    title: "Thoughtful objects for everyday living.",
    subtitle:
      "Explore minimalist electronics, organic apparel, and handcrafted home goods.",
    ctaText: "Shop All Products",
    ctaHref: "/products",
    image:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1600&q=80",
  },
  {
    id: 2,
    badge: "Audio & Desk Gear",
    title: "Precision sound. Clean workspace.",
    subtitle:
      "Wireless studio headphones, tactile keyboards, and architectural lighting.",
    ctaText: "Shop Electronics",
    ctaHref: "/products?category=electronics",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1600&q=80",
  },
  {
    id: 3,
    badge: "Organic Essentials",
    title: "Timeless apparel built to last.",
    subtitle:
      "Heavyweight organic cotton and fine-gauge merino wool for effortless layering.",
    ctaText: "Shop Apparel",
    ctaHref: "/products?category=apparel",
    image:
      "https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?auto=format&fit=crop&w=1600&q=80",
  },
];

export function HeroCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [paused]);

  const prevSlide = () =>
    setActiveIndex((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  const nextSlide = () =>
    setActiveIndex((prev) => (prev + 1) % SLIDES.length);

  return (
    <section
      className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="relative aspect-video min-h-[320px] w-full overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-900 shadow-xl sm:min-h-0 sm:rounded-3xl">
        {SLIDES.map((slide, idx) => {
          const isActive = idx === activeIndex;
          return (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                isActive ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
              }`}
            >
              <img
                src={slide.image}
                alt={slide.title}
                className={`h-full w-full object-cover ${
                  isActive ? "animate-ken-burns" : ""
                }`}
              />
              <div className="absolute inset-0 bg-gradient-to-r from-slate-950/85 via-slate-950/50 to-transparent" />

              <div className="relative z-10 flex h-full items-center px-6 sm:px-12 lg:px-16">
                <div className="max-w-xl">
                  <span className="inline-block rounded-full bg-sky-500/20 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-sky-300 ring-1 ring-sky-400/30 backdrop-blur-sm">
                    {slide.badge}
                  </span>
                  <h1 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
                    {slide.title}
                  </h1>
                  <p className="mt-2.5 line-clamp-2 text-xs text-slate-200 sm:mt-4 sm:text-base">
                    {slide.subtitle}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-3 sm:mt-7">
                    <Link
                      href={slide.ctaHref}
                      className="btn-primary-glow rounded-xl bg-sky-600 px-5 py-2.5 text-xs font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-sky-500 active:scale-95 sm:px-6 sm:py-3 sm:text-sm"
                    >
                      {slide.ctaText}
                    </Link>
                    <Link
                      href="/products"
                      className="rounded-xl border border-white/25 bg-white/10 px-5 py-2.5 text-xs font-semibold text-white backdrop-blur-sm transition hover:bg-white/20 sm:px-6 sm:py-3 sm:text-sm"
                    >
                      Browse Catalog
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        {/* Prev / Next Arrows */}
        <button
          type="button"
          onClick={prevSlide}
          aria-label="Previous slide"
          className="absolute left-3 top-1/2 z-20 hidden -translate-y-1/2 rounded-full bg-slate-950/50 p-2.5 text-white backdrop-blur-sm transition hover:bg-slate-950/80 sm:block"
        >
          ←
        </button>
        <button
          type="button"
          onClick={nextSlide}
          aria-label="Next slide"
          className="absolute right-3 top-1/2 z-20 hidden -translate-y-1/2 rounded-full bg-slate-950/50 p-2.5 text-white backdrop-blur-sm transition hover:bg-slate-950/80 sm:block"
        >
          →
        </button>

        {/* Dot Indicators */}
        <div className="absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2">
          {SLIDES.map((slide, idx) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={`h-2 rounded-full transition-all duration-300 ${
                idx === activeIndex
                  ? "w-7 bg-sky-400"
                  : "w-2 bg-white/50 hover:bg-white/80"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
