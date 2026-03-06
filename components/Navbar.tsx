"use client";

import { Menu, X } from "lucide-react";
import { useState } from "react";

const navLinks = [
  { label: "Portals", href: "#portals" },
  { label: "Philosophy", href: "#philosophy" },
  { label: "Protocol", href: "#protocol" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass-panel border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Left: Status + Logo */}
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <span
              className="relative flex h-2.5 w-2.5 rounded-full bg-[var(--quantum-neon)] animate-pulse-dot"
              aria-hidden
            />
            <span className="text-xs font-mono text-white/70 tracking-wider">
              Marketplace Status: <span className="text-[var(--quantum-neon)] font-medium">ONLINE</span>
            </span>
          </div>
          <a href="/" className="flex items-baseline gap-1.5">
            <span className="font-sans font-bold text-lg tracking-tight text-white">SPWM</span>
            <span className="font-mono text-sm font-normal text-white/60 tracking-[0.2em] uppercase">
              MARKETPLACE
            </span>
          </a>
        </div>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-white/80 hover:text-[var(--quantum-neon)] transition-colors border-b-2 border-transparent hover:border-[var(--quantum-neon)]/50 pb-0.5"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Mobile menu button */}
        <button
          type="button"
          className="md:hidden p-2 text-white/80 hover:text-white"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile nav */}
      {open && (
        <div className="md:hidden glass-panel border-t border-white/10 px-6 py-4 flex flex-col gap-3">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-white/80 hover:text-[var(--quantum-neon)] py-2 border-l-2 border-transparent hover:border-[var(--quantum-neon)]/50 pl-3"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
