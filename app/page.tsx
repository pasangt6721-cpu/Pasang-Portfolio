import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import WhatIDeliver from "@/components/WhatIDeliver";
import Projects from "@/components/Projects";
import TechnicalExpertise from "@/components/TechnicalExpertise";
import MoreSection from "@/components/MoreSection";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <WhatIDeliver />
        <Projects />
        <TechnicalExpertise />
        <MoreSection />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
