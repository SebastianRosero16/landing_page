import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import MenuSection from "@/components/MenuSection";
import Features from "@/components/Features";
import WaysToEnjoy from "@/components/WaysToEnjoy";
import Franchise from "@/components/Franchise";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f5f5f5]">
      <Navbar />
      <Hero />
      <MenuSection />
      <Features />
      <WaysToEnjoy />
      <Franchise />
      <Footer />
    </main>
  );
}
