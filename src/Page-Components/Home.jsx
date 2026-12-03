"use client";
import React from "react";

import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Stats from "../components/Stats";
import Industries from "../components/Industries";
import About from "../components/About";
import Services from "../components/Services";
import Portfolio from "../components/Portfolio";
import WhyChooseUs from "../components/WhyChooseUs";
import Testimonials from "../components/Testimonials";
import Clients from "../components/Clients";
import Presence from "../components/Presence";
import Process from "../components/Process";
import FAQ from "../components/FAQ";
import CTA from "../components/CTA";
import Footer from "../components/Footer";
import FloatingContact from "../components/FloatingContact";
// import Interactive3DStand from "../components/Interactive3DStand";

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-slate-900 antialiased">
      
      <Navbar />
      <Hero />
      <Stats />
      <Industries />
      <About />
      <Services />
      <Portfolio />
      {/* <Interactive3DStand /> */}
      <WhyChooseUs />
      <Testimonials />
      <Clients />
      <Presence />
      <Process />
      <FAQ />
      <CTA />
      <Footer />
      <FloatingContact />
      
    </div>
  );
}
