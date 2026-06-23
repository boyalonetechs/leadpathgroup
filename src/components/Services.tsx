// app/page.tsx
"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const NAV_ITEMS = ["HOME", "SERVICES", "WORK", "PLANS", "TEAM", "CONTACT"];

export default function OptimindLanding() {
  // States to mimic scroll/interaction phases: 0 = Hero, 1 = Full-Service, 2 = Services Grid
  const [step, setStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setStep((prev) => (prev + 1) % 3);
    }, 4500); // Transitions automatically to preview all states smoothly
    return () => clearInterval(interval);
  }, []);

  const activeNav = step === 2 ? "SERVICES" : "HOME";

  return (
    <div className="flex h-screen w-screen items-center justify-center bg-[#b0b0b0] p-4 font-sans select-none antialiased">
      {/* Main Container Card */}
      <div className="relative flex h-[90vh] w-[95vw] max-w-[1440px] flex-col justify-between rounded-[28px] bg-[#e6e6e6] p-10 shadow-2xl overflow-hidden border border-white/40">
        
        {/* 1. Header Navigation */}
        <header className="flex items-center justify-between z-20">
          <div className="text-sm font-black tracking-[0.25em] text-[#1a1a1a]">
            OPTIMIND
          </div>
          <nav className="flex items-center gap-8">
            {NAV_ITEMS.map((item) => (
              <button
                key={item}
                onClick={() => {
                  if (item === "HOME") setStep(0);
                  if (item === "SERVICES") setStep(2);
                }}
                className={`relative text-[11px] font-medium tracking-[0.2em] transition-colors duration-300 ${
                  activeNav === item ? "text-[#1a1a1a]" : "text-[#7a7a7a]"
                }`}
              >
                {item}
                {activeNav === item && (
                  <motion.div
                    layoutId="navIndicator"
                    className="absolute -bottom-1 left-0 right-0 h-[2px] bg-[#e06d3b] rounded-full"
                    transition={{ type: "spring", stiffness: 120, damping: 20 }}
                  />
                )}
              </button>
            ))}
          </nav>
        </header>

        {/* 2. Main Body Interactive Area */}
        <main className="relative grid grid-cols-12 items-center flex-grow z-10 my-6">
          
          {/* Layout Section 1 & 2: Hero Layouts */}
          {step < 2 && (
            <div className="col-span-6 flex flex-col justify-center h-full pr-12">
              <span className="text-[11px] font-mono tracking-widest text-[#8a8a8a] mb-6">
                {step === 0 ? "01 / 02" : "02 / 02"}
              </span>

              <div className="h-[180px] flex flex-col justify-start">
                <AnimatePresence mode="wait">
                  {step === 0 ? (
                    <motion.h1
                      key="hero-text"
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -15 }}
                      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                      className="text-[44px] font-bold leading-[1.15] tracking-tight text-[#1a1a1a]"
                    >
                      GROWING <br /> SMARTER WITH AI
                    </motion.h1>
                  ) : (
                    <motion.h1
                      key="service-text"
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -15 }}
                      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                      className="text-[34px] font-bold leading-[1.2] tracking-tight text-[#1a1a1a] max-w-[480px]"
                    >
                      WE'RE A FULL-SERVICE <br /> AI AUTOMATION AGENCY.
                    </motion.h1>
                  )}
                </AnimatePresence>
              </div>

              <div className="h-[80px] mt-4">
                <AnimatePresence mode="wait">
                  {step === 0 ? (
                    <motion.p
                      key="desc-0"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="text-xs text-[#5a5a5a] max-w-[360px] leading-relaxed"
                    >
                      We specialize in workflow automation and personalized AI solutions for progressive organizations.
                    </motion.p>
                  ) : (
                    <motion.p
                      key="desc-1"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="text-xs text-[#5a5a5a] max-w-[360px] leading-relaxed"
                    >
                      We deliver complete AI automation services under one roof.
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>

              {step === 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center gap-6 mt-8"
                >
                  <button className="rounded-full bg-[#1a1a1a] px-6 py-3 text-[10px] font-bold tracking-widest text-white transition-transform active:scale-95">
                    GET IN TOUCH
                  </button>
                  <button className="text-[10px] font-bold tracking-widest text-[#1a1a1a] hover:underline">
                    OUR SERVICES
                  </button>
                </motion.div>
              )}
            </div>
          )}

          {/* Morphing Mesh Graphic Wrapper */}
          {step < 2 && (
            <div className={`relative h-full transition-all duration-1000 ease-in-out ${
              step === 0 ? "col-span-6 flex justify-end" : "col-span-12 flex justify-center scale-110"
            }`}>
              <motion.div
                layoutId="meshSphere"
                transition={{ type: "spring", stiffness: 80, damping: 22 }}
                className="relative w-[450px] h-[450px] flex items-center justify-center"
              >
                {/* Simulated Glow Background */}
                <div className="absolute inset-0 bg-gradient-to-tr from-[#e06d3b]/20 via-transparent to-transparent blur-[80px] rounded-full" />
                {/* REPLACEMENT NOTE: Replace this placeholder with either your Three.js/Spline 
                  Canvas implementation or the high-fidelity looping video file.
                */}
                <div className="w-full h-full rounded-full border border-dashed border-neutral-400/30 flex items-center justify-center animate-[spin_120s_linear_infinite]">
                  <div className="w-[85%] h-[85%] rounded-full bg-gradient-to-b from-neutral-200 to-neutral-300 shadow-inner flex items-center justify-center">
                    <span className="text-[10px] tracking-widest text-neutral-400">3D PARTICLES MESH</span>
                  </div>
                </div>
              </motion.div>
            </div>
          )}

          {/* Layout Section 3: 3-Column Grid View */}
          <AnimatePresence>
            {step === 2 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="col-span-12 w-full flex flex-col justify-between h-full pt-4"
              >
                {/* Grid Layout Header */}
                <div className="flex items-end justify-between mb-8">
                  <div>
                    <span className="text-[11px] font-mono tracking-widest text-[#8a8a8a] block mb-2">01 / 02</span>
                    <h2 className="text-2xl font-bold tracking-tight text-[#1a1a1a]">DISCOVER OUR SERVICES</h2>
                  </div>
                  <p className="text-xs text-[#5a5a5a] max-w-[280px] text-right leading-relaxed mr-12">
                    We deliver complete AI automation services under one roof.
                  </p>
                  <div className="flex gap-1.5 pb-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#1a1a1a]" />
                    <div className="w-1.5 h-1.5 rounded-full bg-[#1a1a1a]/30" />
                  </div>
                </div>

                {/* 3 Columns */}
                <div className="grid grid-cols-3 gap-6 w-full flex-grow items-stretch">
                  <ServiceCard 
                    title="Workflow Optimization" 
                    desc="We automate your workflows by connecting your favorite applications, boosting efficiency and enhancing productivity."
                    iconType="toroid"
                  />
                  <ServiceCard 
                    title="Business consulting" 
                    desc="We develop business logistics that are reactive, understand nuances, and are capable of solving extremely complicated queries."
                    iconType="delta"
                  />
                  <ServiceCard 
                    title="Chatbot development" 
                    desc="Using our expertise, we delve deep into your organization and ensure that you have AI-driven automation; creating an enhanced user journey."
                    iconType="bubble"
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        {/* 3. Sticky Bottom Controls */}
        <footer className="flex items-center justify-between z-20 pt-4 border-t border-neutral-300/30">
          <div className="w-24">
            {step === 0 && (
              <p className="text-[10px] leading-relaxed text-[#7a7a7a] max-w-[180px]">
                Helping forward-thinking companies thrive with custom AI solutions.
              </p>
            )}
          </div>
          
          {/* Scroll / Step Indicator Indicator */}
          <div className="flex flex-col items-center gap-1 cursor-pointer" onClick={() => setStep((step + 1) % 3)}>
            <div className="w-5 h-8 border-2 border-[#1a1a1a]/80 rounded-full flex justify-center p-1">
              <motion.div 
                animate={{ y: step === 0 ? 0 : step === 1 ? 6 : 12 }}
                className="w-1 h-1 bg-[#1a1a1a] rounded-full" 
              />
            </div>
          </div>

          <button className="text-[10px] font-bold tracking-widest text-[#7a7a7a] hover:text-[#1a1a1a] flex items-center gap-1">
            <span className="text-[8px]">&lt;</span> SHARE
          </button>
        </footer>
      </div>
    </div>
  );
}

// Inner Service Card Component with Claymorphism aesthetics
function ServiceCard({ title, desc, iconType }: { title: string; desc: string; iconType: string }) {
  return (
    <motion.div 
      whileHover={{ y: -4 }}
      className="flex flex-col justify-between rounded-[20px] bg-[#ededed] p-8 border border-white/60 shadow-[4px_4px_20px_rgba(0,0,0,0.02)]"
    >
      {/* 3D Geometric Aesthetic Canvas Placeholder */}
      <div className="h-32 w-full flex items-center justify-center relative mb-4">
        <div className="absolute w-20 h-20 bg-gradient-to-b from-white/40 to-transparent blur-md rounded-full" />
        <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-white to-neutral-300 shadow-[inset_-2px_-2px_6px_rgba(0,0,0,0.1),4px_4px_10px_rgba(0,0,0,0.08)] flex items-center justify-center border border-white">
          <span className="text-[9px] font-bold uppercase tracking-wider text-neutral-500">{iconType}</span>
        </div>
      </div>
      <div>
        <h3 className="text-sm font-bold text-[#1a1a1a] mb-3 tracking-tight">{title}</h3>
        <p className="text-[11px] leading-relaxed text-[#6a6a6a]">{desc}</p>
      </div>
    </motion.div>
  );
}