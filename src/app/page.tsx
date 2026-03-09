import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Specs from "@/components/Specs";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Specs />

      {/* Tijdelijke spacer */}
      <div className="h-screen bg-black flex items-center justify-center">
        <p
          style={{ fontFamily: "var(--font-outfit), sans-serif" }}
          className="text-white/30 text-xl"
        >
          Hier komt de Gallery sectie...
        </p>
      </div>
    </main>
  );
}