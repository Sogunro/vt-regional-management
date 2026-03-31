"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";

const slides = ["/images/hero-1.png", "/images/hero-2.png"];

export default function Hero() {
  const [current, setCurrent] = useState(0);

  const nextSlide = useCallback(() => {
    setCurrent((prev) => (prev + 1) % slides.length);
  }, []);

  useEffect(() => {
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, [nextSlide]);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden" id="hero">
      {/* Slideshow */}
      {slides.map((src, i) => (
        <div
          key={src}
          className={`absolute inset-0 transition-opacity duration-[1200ms] ease-in-out ${
            i === current ? "opacity-100" : "opacity-0"
          }`}
        >
          <Image
            src={src}
            alt={`Housing community banner ${i + 1}`}
            fill
            className="object-cover"
            priority={i === 0}
          />
        </div>
      ))}

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/50 z-[1]" />

      {/* Content */}
      <div className="relative z-[2] max-w-7xl mx-auto px-6 pt-16">
        <div className="max-w-2xl">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-white mb-6">
            Your whole future, brought together in one home.
          </h1>
          <p className="text-base md:text-lg text-white/85 leading-relaxed mb-8 max-w-xl">
            We offer affordable, secure homes where people can settle in, feel
            supported, and truly thrive. By nurturing strong, connected
            communities, we&apos;re helping to make a lasting, positive difference.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#about"
              className="inline-flex items-center justify-center px-7 py-3.5 bg-emerald-700 text-white text-sm font-semibold rounded-md hover:bg-emerald-800 transition-colors"
            >
              Learn More
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center px-7 py-3.5 bg-transparent text-white text-sm font-semibold rounded-md border border-white hover:bg-white hover:text-gray-900 transition-colors"
            >
              Enquire Now
            </a>
          </div>
        </div>
      </div>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2 z-[2]">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            aria-label={`Slide ${i + 1}`}
            className={`h-3 rounded-full border-2 border-white transition-all ${
              i === current ? "bg-white w-8" : "bg-transparent w-3"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
