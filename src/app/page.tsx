import Navbar from "@/components/Navbar";

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center">
      <Navbar />
      <div className="text-center">
        <h1
          style={{ fontFamily: "var(--font-bebas), sans-serif" }}
          className="text-8xl tracking-wider"
        >
          911 GT3 RS
        </h1>
        <p
          style={{ fontFamily: "var(--font-outfit), sans-serif" }}
          className="text-xl mt-4 text-[#C8A96E]"
        >
          Born on the track. Built for the road.
        </p>
        <div className="w-24 h-1 bg-[#D5001C] mx-auto mt-6"></div>
      </div>
    </main>
  );
}