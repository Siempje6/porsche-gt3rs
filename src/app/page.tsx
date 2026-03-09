import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />

      {/* Tijdelijke spacer zodat je het scroll-effect kunt testen */}
      <div className="h-screen bg-black flex items-center justify-center">
        <p
          style={{ fontFamily: "var(--font-outfit), sans-serif" }}
          className="text-white/30 text-xl"
        >
          Hier komt de Specs sectie...
        </p>
      </div>
    </main>
  );
}