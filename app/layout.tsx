import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import NoiseOverlay from "@/components/NoiseOverlay";

export const metadata: Metadata = {
  title: "SPWM Marketplace — The Gateway to Unified Value",
  description:
    "One hub. Three portals. Dashboard 2026, Innløse eller beholde, Gradvis implementering.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="no" className="antialiased">
      <body className="min-h-screen bg-[var(--quantum-bg)] text-white">
        <Navbar />
        <main>{children}</main>
        <NoiseOverlay />
      </body>
    </html>
  );
}
