"use client";

import { ArrowRight } from "lucide-react";
import { useRef, useEffect } from "react";
import gsap from "gsap";

export default function Hero() {
  const containerRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLAnchorElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        titleRef.current,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 1, ease: "power3.out" }
      );
      gsap.fromTo(
        subRef.current,
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.9, delay: 0.2, ease: "power3.out" }
      );
      gsap.fromTo(
        lineRef.current,
        { scaleX: 0 },
        { scaleX: 1, duration: 0.8, delay: 0.4, ease: "power2.out" }
      );
      gsap.fromTo(
        ctaRef.current,
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.8, delay: 0.5, ease: "power3.out" }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative min-h-[90vh] flex flex-col justify-center px-6 pt-24 pb-20 overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-[var(--quantum-neon-alt)]/10 via-transparent to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[var(--quantum-neon)]/50 to-transparent" />
      {/* Dashboard-inspired bar chart motif (Investeringsprognose Kalkulator) */}
      <div className="absolute bottom-12 left-0 right-0 flex justify-center gap-1 items-end h-16 px-4 opacity-20">
        {[40, 65, 45, 80, 55, 90, 70, 60, 85, 72].map((h, i) => (
          <div
            key={i}
            className="w-2 rounded-t min-h-[4px] bg-[var(--quantum-neon)]"
            style={{ height: `${h}%` }}
          />
        ))}
      </div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <p className="text-sm font-mono text-[var(--quantum-neon)] tracking-[0.3em] uppercase mb-4 opacity-90">
          The Gateway to Unified Value
        </p>
        <h1 ref={titleRef} className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[1.1]">
          SPWM{" "}
          <span className="neon-text font-bold">Marketplace</span>
        </h1>
        <p ref={subRef} className="mt-6 text-lg sm:text-xl text-white/70 max-w-2xl mx-auto">
          One hub. Three portals. A single standard for selection, tokenization, and liquidity.
        </p>
        <div ref={lineRef} className="mt-8 h-px w-24 mx-auto bg-[var(--quantum-neon)] origin-center" />
        <a
          ref={ctaRef}
          href="#portals"
          className="inline-flex items-center gap-2 mt-8 px-8 py-4 rounded-lg bg-[var(--quantum-neon)]/15 border border-[var(--quantum-neon)]/40 text-[var(--quantum-neon)] font-semibold hover:bg-[var(--quantum-neon)]/25 hover:shadow-neon transition-all duration-300"
        >
          Explore SPWM Marketplace
          <ArrowRight className="w-5 h-5" />
        </a>
      </div>
    </section>
  );
}
