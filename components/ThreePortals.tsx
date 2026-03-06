"use client";

import { ArrowRight } from "lucide-react";
import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/* Dashboard-inspired imagery: charts, calculator, phased rollout (edbro78.github.io/dashboard_main2026) */
const portals = [
  {
    id: "dashboard",
    title: "Dashboard 2026",
    description: "Real-time analytics and control center—Mål og behov, T-konto, Risikosimulering.",
    href: "https://edbro78.github.io/dashboard_main2026.github.io/",
    type: "kinetic" as const,
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
  },
  {
    id: "innlose",
    title: "Innløse eller beholde",
    description: "Decide to redeem or hold—full transparency and instant execution.",
    href: "/Innløse-eller-beholde",
    type: "stream" as const,
    image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=800&q=80",
  },
  {
    id: "gradvis",
    title: "Gradvis implementering",
    description: "Phase-by-phase rollout—Pensjonsgapet, Formuesskatt, protocol layers.",
    href: "/Gradvis-implementering",
    type: "geometric" as const,
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80",
  },
];

/* Dashboard legend-inspired: Hovedstol, Avkastning, Sparing, Hendelser-style metrics */
const fakeTickerData = [
  { text: "Portefølje I", color: "text-[#4B7F9E]" },
  { text: "Avkastning 8.0%", color: "text-[#87CEEB]" },
  { text: "Årlig sparing", color: "text-white/60" },
  { text: "Hendelser", color: "text-[#6B8E23]" },
  { text: "MNOK", color: "text-[var(--quantum-neon)]" },
  { text: "Skjermingsrente 3.9%", color: "text-[#4B7F9E]" },
  { text: "Utbetaling", color: "text-[#87CEEB]" },
  { text: "Portefølje II", color: "text-white/60" },
  { text: "Kapitalskatt 22%", color: "text-[#6B8E23]" },
  { text: "SPWM", color: "text-[var(--quantum-neon)]" },
];

function KineticCard({
  title,
  description,
  href,
  image,
  index,
}: {
  title: string;
  description: string;
  href: string;
  image: string;
  index: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const arrowRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const card = cardRef.current;
    const bg = bgRef.current;
    const arrow = arrowRef.current;
    if (!card || !bg || !arrow) return;

    const onMove = (e: MouseEvent) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      gsap.to(card, { rotationY: x * 8, rotationX: -y * 8, duration: 0.4, ease: "power2.out" });
    };
    const onLeave = () => {
      gsap.to(cardRef.current, { rotationY: 0, rotationX: 0, duration: 0.6, ease: "power2.out" });
      gsap.to(bgRef.current, { scale: 1, duration: 0.6 });
      gsap.to(arrowRef.current, { x: -8, opacity: 0.6, duration: 0.3 });
    };
    const onEnter = () => {
      gsap.to(bg, { scale: 1.12, duration: 0.8, ease: "power2.out" });
      gsap.fromTo(arrow, { x: -20, opacity: 0 }, { x: 0, opacity: 1, duration: 0.4 });
    };

    card.addEventListener("mousemove", onMove);
    card.addEventListener("mouseleave", onLeave);
    card.addEventListener("mouseenter", onEnter);
    return () => {
      card.removeEventListener("mousemove", onMove);
      card.removeEventListener("mouseleave", onLeave);
      card.removeEventListener("mouseenter", onEnter);
    };
  }, []);

  return (
    <div
      ref={cardRef}
      className="portal-card group relative h-[380px] rounded-2xl overflow-hidden glass-panel border border-white/10 cursor-pointer transition-shadow hover:shadow-neonGlow"
      style={{ transformStyle: "preserve-3d", perspective: "1000px" }}
    >
      <div ref={bgRef} className="absolute inset-0 transition-transform duration-700">
        <img
          src={image}
          alt=""
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
      </div>
      <div className="absolute inset-0 p-6 flex flex-col justify-end">
        <span
          ref={arrowRef}
          className="inline-flex items-center gap-1 text-[var(--quantum-neon)] text-sm font-mono mb-3 opacity-60"
        >
          <ArrowRight className="w-4 h-4" /> Enter
        </span>
        <h3 className="text-2xl font-bold text-white">{title}</h3>
        <p className="text-white/70 text-sm mt-1">{description}</p>
        <a
          href={href}
          target={href.startsWith("http") ? "_blank" : undefined}
          rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
          className="mt-4 inline-flex items-center gap-2 w-fit px-4 py-2 rounded-lg bg-[var(--quantum-neon)]/20 border border-[var(--quantum-neon)]/40 text-[var(--quantum-neon)] text-sm font-semibold hover:bg-[var(--quantum-neon)]/30 transition-colors"
        >
          Launch Platform
          <ArrowRight className="w-4 h-4" />
        </a>
      </div>
    </div>
  );
}

function DataStreamCard({
  title,
  description,
  href,
  image,
  index,
}: {
  title: string;
  description: string;
  href: string;
  image: string;
  index: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const tickerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const card = cardRef.current;
    const ticker = tickerRef.current;
    if (!card || !ticker) return;

    const onMove = (e: MouseEvent) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      gsap.to(card, { rotationY: x * 6, rotationX: -y * 6, duration: 0.35, ease: "power2.out" });
    };
    const onLeave = () => {
      gsap.to(cardRef.current, { rotationY: 0, rotationX: 0, duration: 0.5, ease: "power2.out" });
    };
    card.addEventListener("mousemove", onMove);
    card.addEventListener("mouseleave", onLeave);
    return () => {
      card.removeEventListener("mousemove", onMove);
      card.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <div
      ref={cardRef}
      className="portal-card group relative h-[380px] rounded-2xl overflow-hidden glass-panel border border-white/10 cursor-pointer transition-shadow hover:shadow-neonGlow"
      style={{ transformStyle: "preserve-3d", perspective: "1000px" }}
    >
      <div className="absolute inset-0">
        <img src={image} alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />
      </div>
      <div ref={tickerRef} className="absolute bottom-0 left-0 right-0 h-10 flex items-center overflow-hidden border-t border-white/10 bg-black/60">
        <div className="flex animate-ticker whitespace-nowrap">
          {[...fakeTickerData, ...fakeTickerData].map((item, i) => (
            <span key={i} className={`font-mono text-xs ${item.color} mx-6`}>
              {item.text}
            </span>
          ))}
        </div>
      </div>
      <div className="absolute inset-0 p-6 flex flex-col justify-end pb-14">
        <h3 className="text-2xl font-bold text-white">{title}</h3>
        <p className="text-white/70 text-sm mt-1">{description}</p>
        <a
          href={href}
          target={href.startsWith("http") ? "_blank" : undefined}
          rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
          className="mt-4 inline-flex items-center gap-2 w-fit px-4 py-2 rounded-lg bg-[var(--quantum-neon)]/20 border border-[var(--quantum-neon)]/40 text-[var(--quantum-neon)] text-sm font-semibold hover:bg-[var(--quantum-neon)]/30 transition-colors"
        >
          Launch Platform
          <ArrowRight className="w-4 h-4" />
        </a>
      </div>
    </div>
  );
}

function GeometricCard({
  title,
  description,
  href,
  image,
  index,
}: {
  title: string;
  description: string;
  href: string;
  image: string;
  index: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const shapeRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const card = cardRef.current;
    const shape = shapeRef.current;
    if (!card || !shape) return;

    const onMove = (e: MouseEvent) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      gsap.to(card, { rotationY: x * 10, rotationX: -y * 10, duration: 0.3, ease: "power2.out" });
      gsap.to(shape, {
        rotation: (x + y) * 30,
        transformOrigin: "50% 50%",
        duration: 0.4,
        ease: "power2.out",
      });
    };
    const onLeave = () => {
      gsap.to(cardRef.current, { rotationY: 0, rotationX: 0, duration: 0.6, ease: "power2.out" });
      gsap.to(shapeRef.current, { rotation: 0, duration: 0.6 });
    };
    card.addEventListener("mousemove", onMove);
    card.addEventListener("mouseleave", onLeave);
    return () => {
      card.removeEventListener("mousemove", onMove);
      card.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <div
      ref={cardRef}
      className="portal-card group relative h-[380px] rounded-2xl overflow-hidden glass-panel border border-white/10 cursor-pointer transition-shadow hover:shadow-neonGlow"
      style={{ transformStyle: "preserve-3d", perspective: "1000px" }}
    >
      <div className="absolute inset-0">
        <img src={image} alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />
      </div>
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 pointer-events-none"
        style={{
          filter: `drop-shadow(0 0 30px rgba(0, 245, 212, 0.3))`,
        }}
      >
        <svg
          ref={shapeRef}
          viewBox="0 0 100 100"
          className="w-full h-full text-[var(--quantum-neon)]/40"
          style={{ transformOrigin: "50% 50%" }}
        >
          <polygon
            points="50,5 95,27.5 95,72.5 50,95 5,72.5 5,27.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <polygon
            points="50,20 80,35 80,65 50,80 20,65 20,35"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            opacity="0.7"
          />
          <polygon
            points="50,35 65,42.5 65,57.5 50,65 35,57.5 35,42.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.8"
            opacity="0.5"
          />
        </svg>
      </div>
      <div className="absolute inset-0 p-6 flex flex-col justify-end">
        <h3 className="text-2xl font-bold text-white">{title}</h3>
        <p className="text-white/70 text-sm mt-1">{description}</p>
        <a
          href={href}
          target={href.startsWith("http") ? "_blank" : undefined}
          rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
          className="mt-4 inline-flex items-center gap-2 w-fit px-4 py-2 rounded-lg bg-[var(--quantum-neon)]/20 border border-[var(--quantum-neon)]/40 text-[var(--quantum-neon)] text-sm font-semibold hover:bg-[var(--quantum-neon)]/30 transition-colors"
        >
          Launch Platform
          <ArrowRight className="w-4 h-4" />
        </a>
      </div>
    </div>
  );
}

export default function ThreePortals() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current || !cardsRef.current) return;
    const cards = cardsRef.current.querySelectorAll(".portal-card");
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headingRef.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          scrollTrigger: { trigger: sectionRef.current, start: "top 80%" },
        }
      );
      gsap.fromTo(
        cards,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: { trigger: cardsRef.current, start: "top 85%" },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="portals" ref={sectionRef} className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 ref={headingRef} className="text-3xl md:text-4xl font-bold text-center text-white mb-4">
          The Three Portals
        </h2>
        <p className="text-center text-white/60 max-w-2xl mx-auto mb-16">
          Choose your entry point. Each platform is part of the same unified standard.
        </p>
        <div ref={cardsRef} className="grid md:grid-cols-3 gap-6">
          {portals.map((p, i) =>
            p.type === "kinetic" ? (
              <KineticCard key={p.id} {...p} index={i} />
            ) : p.type === "stream" ? (
              <DataStreamCard key={p.id} {...p} index={i} />
            ) : (
              <GeometricCard key={p.id} {...p} index={i} />
            )
          )}
        </div>
      </div>
    </section>
  );
}
