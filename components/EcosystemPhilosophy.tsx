"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const fragmented = [
  "Siloed liquidity",
  "Opaque pricing",
  "Fragmented markets",
  "Manual reconciliation",
  "No single standard",
];

const unified = [
  "Unified liquidity pool",
  "Transparent, on-chain pricing",
  "The SPWM Unified Standard",
  "Selection → Tokenization → Liquidity",
  "One gateway, three portals",
];

export default function EcosystemPhilosophy() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const leftRef = useRef<HTMLUListElement>(null);
  const rightRef = useRef<HTMLUListElement>(null);
  const ctaRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        titleRef.current,
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          scrollTrigger: { trigger: sectionRef.current, start: "top 82%" },
        }
      );
      gsap.fromTo(
        leftRef.current?.children ?? [],
        { opacity: 0, x: -20 },
        {
          opacity: 1,
          x: 0,
          duration: 0.5,
          stagger: 0.08,
          ease: "power2.out",
          scrollTrigger: { trigger: leftRef.current, start: "top 88%" },
        }
      );
      gsap.fromTo(
        rightRef.current?.children ?? [],
        { opacity: 0, x: 20 },
        {
          opacity: 1,
          x: 0,
          duration: 0.5,
          stagger: 0.08,
          ease: "power2.out",
          scrollTrigger: { trigger: rightRef.current, start: "top 88%" },
        }
      );
      gsap.fromTo(
        ctaRef.current,
        { opacity: 0, y: 16 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          scrollTrigger: { trigger: ctaRef.current, start: "top 92%" },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="philosophy" ref={sectionRef} className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <h2 ref={titleRef} className="text-3xl md:text-4xl font-bold text-center text-white mb-16">
          Ecosystem Philosophy
        </h2>
        <div className="grid md:grid-cols-2 gap-12 md:gap-16">
          <div className="glass-panel rounded-2xl p-8 border border-red-500/20">
            <h3 className="text-lg font-mono text-red-400/90 mb-6">Fragmented Markets</h3>
            <ul ref={leftRef} className="space-y-3">
              {fragmented.map((item, i) => (
                <li key={i} className="text-white/70 flex items-center gap-2">
                  <span className="text-red-400/70">×</span> {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="glass-panel rounded-2xl p-8 border border-[var(--quantum-neon)]/30">
            <h3 className="text-lg font-mono text-[var(--quantum-neon)] mb-6">
              The SPWM Unified Standard
            </h3>
            <ul ref={rightRef} className="space-y-3">
              {unified.map((item, i) => (
                <li key={i} className="text-white/80 flex items-center gap-2">
                  <span className="text-[var(--quantum-neon)]">✓</span> {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p ref={ctaRef} className="text-center text-white/60 mt-12 max-w-2xl mx-auto">
          One gateway. One standard. Three portals: Dashboard 2026, Innløse eller beholde, Gradvis implementering.
        </p>
      </div>
    </section>
  );
}
