import React from "react";
import Navbar from "../../components/landing/Navbar";
import Hero from "../../components/landing/Hero";
import Features from "../../components/landing/Features";
import Solutions from "../../components/landing/Solutions";
import HowItWorks from "../../components/landing/HowItWorks";
import About from "../../components/landing/About";
import CTA from "../../components/landing/CTA";
import Footer from "../../components/landing/Footer";
function Home() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Navbar />
      <Hero />
      <Features />
      <Solutions />
      <HowItWorks />
      <About />
      <CTA />
      <Footer />
    </div>
  );
}

export default Home;
