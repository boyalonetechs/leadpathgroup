import MetaLeafHero from "@/components/Hero";
import Services from "@/components/Services";
import Stats from "@/components/Stats";
import ValueProposition from "@/components/ValueProposition";
import Team from "@/components/Team";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import React from "react";

export default function Home() {
  return (
    <>
      <MetaLeafHero />
      <Services />
      <Stats />
      <ValueProposition />
      <Team />
      <Testimonials />
      <Contact />
      <Footer />
    </>
  );
}
