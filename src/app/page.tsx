import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

import Hero from "@/components/sections/Hero";
import Overview from "@/components/sections/Overview";
import Retail from "@/components/sections/Retail";
import Luxury from "@/components/sections/Luxury";
import Dining from "@/components/sections/Dining";
import Entertainment from "@/components/sections/Entertainment";
import Events from "@/components/sections/Events";
import CTA from "@/components/sections/CTA";

export default function Home() {
  return (
    <>
      <Header />

      <main className="pt-24 space-y-32">
        <Hero />
        <Overview />
        <Retail />
        <Luxury />
        <Dining />
        <Entertainment />
        <Events />
        <CTA />
      </main>

      <Footer />
    </>
  );
}