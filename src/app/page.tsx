import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Specs from "@/components/Specs";
import Gallery from "@/components/Gallery";
import Features from "@/components/Features";
import CallToAction from "@/components/CallToAction";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Specs />
      <Gallery />
      <Features />
      <CallToAction />
      <Footer />
    </main>
  );
}