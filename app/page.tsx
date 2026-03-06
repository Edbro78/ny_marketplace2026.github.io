import Hero from "@/components/Hero";
import ThreePortals from "@/components/ThreePortals";
import EcosystemPhilosophy from "@/components/EcosystemPhilosophy";
import Protocol from "@/components/Protocol";

export default function Home() {
  return (
    <>
      <Hero />
      <ThreePortals />
      <EcosystemPhilosophy />
      <Protocol />
      <footer className="py-12 px-6 border-t border-white/10 text-center text-white/50 text-sm">
        <p>SPWM MARKETPLACE — One gateway. One standard.</p>
      </footer>
    </>
  );
}
