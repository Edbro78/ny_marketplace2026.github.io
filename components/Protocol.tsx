"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Shield, Cpu, Droplets } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    icon: Shield,
    title: "Selection",
    body: "How assets are vetted. Rigorous criteria and transparent eligibility for every listed asset.",
  },
  {
    icon: Cpu,
    title: "Tokenization",
    body: "The tech layer. On-chain representation and programmable rights with a single standard.",
  },
  {
    icon: Droplets,
    title: "Liquidity",
    body: "The marketplace result. Deep, unified liquidity and instant execution across all three portals.",
  },
];

export default function Protocol() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const stackRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (!sectionRef.current || !stackRef.current) return;
    const cards = stackRef.current.querySelectorAll("[data-protocol-card]");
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
        cards,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: { trigger: stackRef.current, start: "top 85%" },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="protocol" ref={sectionRef} className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <h2 ref={titleRef} className="text-3xl md:text-4xl font-bold text-center text-white mb-4">
          The Secure Stacking
        </h2>
        <p className="text-center text-white/60 mb-8">
          From selection to liquidity—one protocol, one standard.
        </p>
        {/* Dashboard-style legend (Mål og behov chart inspiration) */}
        <div className="flex flex-wrap justify-center gap-6 mb-12 text-sm">
          <span className="flex items-center gap-2 text-white/80">
            <span className="w-3 h-3 rounded-sm bg-[#4B7F9E]" aria-hidden />
            Selection
          </span>
          <span className="flex items-center gap-2 text-white/80">
            <span className="w-3 h-3 rounded-sm bg-[#87CEEB]" aria-hidden />
            Tokenization
          </span>
          <span className="flex items-center gap-2 text-white/80">
            <span className="w-3 h-3 rounded-sm bg-[#6B8E23]" aria-hidden />
            Liquidity
          </span>
          <span className="flex items-center gap-2 text-white/80">
            <span className="w-3 h-3 rounded-sm bg-[var(--quantum-neon)]" aria-hidden />
            SPWM Standard
          </span>
        </div>
        <div ref={stackRef} className="space-y-4">
          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <div
                key={step.title}
                data-protocol-card
                ref={(el) => { cardsRef.current[i] = el; }}
                className="glass-panel rounded-xl p-6 md:p-8 border border-white/10 flex flex-col md:flex-row md:items-center gap-4"
              >
                <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-[var(--quantum-neon)]/15 border border-[var(--quantum-neon)]/30 flex items-center justify-center">
                  <Icon className="w-6 h-6 text-[var(--quantum-neon)]" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">{step.title}</h3>
                  <p className="text-white/70 mt-1">{step.body}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
