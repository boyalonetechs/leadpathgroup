// app/page.tsx
"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

const NAV_ITEMS = ["HOME", "SERVICES", "WORK", "PLANS", "TEAM", "CONTACT"];

const TEAM_MEMBERS = [
  {
    id: 1,
    name: "ALEX RIVERA",
    role: "CHIEF AI ARCHITECT",
    bio: "Ex-OpenAI researcher specializing in high-throughput enterprise automation pipelines and custom LLM micro-tuning workflows.",
    imgLabel: "MEMBER A"
  },
  {
    id: 2,
    name: "SARAH CHEN",
    role: "LEAD SYSTEMS ENGINEER",
    bio: "Specializes in distributed infrastructure, multi-agent orchestrations, and real-time inference optimization layers.",
    imgLabel: "MEMBER B"
  },
  {
    id: 3,
    name: "MARCUS VANCE",
    role: "HEAD OF PRODUCT DESIGN",
    bio: "Crafts spatial computing interfaces and high-fidelity algorithmic dashboards for modern telemetry tools.",
    imgLabel: "MEMBER C"
  }
];

export default function OptimindLanding() {
  // Main structural steps: 0 = Hero, 1 = Agency Experience Sequence, 2 = Services Grid, 3 = Team Showcase
  const [step, setStep] = useState(0);
  
  // Sub-steps nested inside main Step 1 (Values: 0, 1, 2, 3, 4) to handle premium storytelling
  const [subStep, setSubStep] = useState(0);
  
  const [teamIndex, setTeamIndex] = useState(0);
  const isTransitioning = useRef(false);

  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      if (isTransitioning.current) return;
      if (Math.abs(e.deltaY) < 20) return;

      isTransitioning.current = true;

      if (e.deltaY > 0) {
        // --- SCROLLING DOWN ---
        if (step === 0) {
          setStep(1);
          setSubStep(0);
          setTimeout(() => { isTransitioning.current = false; }, 1000);
        } else if (step === 1) {
          if (subStep < 4) {
            setSubStep((prev) => prev + 1);
            setTimeout(() => { isTransitioning.current = false; }, 900);
          } else {
            setStep(2);
            setTimeout(() => { isTransitioning.current = false; }, 1000);
          }
        } else if (step === 2) {
          setStep(3);
          setTeamIndex(0);
          setTimeout(() => { isTransitioning.current = false; }, 1000);
        } else if (step === 3) {
          if (teamIndex < TEAM_MEMBERS.length - 1) {
            setTeamIndex((prev) => prev + 1);
            setTimeout(() => { isTransitioning.current = false; }, 800);
          } else {
            setTimeout(() => { isTransitioning.current = false; }, 1000);
          }
        }
      } else {
        // --- SCROLLING UP ---
        if (step === 3) {
          if (teamIndex > 0) {
            setTeamIndex((prev) => prev - 1);
            setTimeout(() => { isTransitioning.current = false; }, 800);
          } else {
            setStep(2);
            setTimeout(() => { isTransitioning.current = false; }, 1000);
          }
        } else if (step === 2) {
          setStep(1);
          setSubStep(4);
          setTimeout(() => { isTransitioning.current = false; }, 1000);
        } else if (step === 1) {
          if (subStep > 0) {
            setSubStep((prev) => prev - 1);
            setTimeout(() => { isTransitioning.current = false; }, 900);
          } else {
            setStep(0);
            setTimeout(() => { isTransitioning.current = false; }, 1000);
          }
        } else {
          isTransitioning.current = false;
        }
      }
    };

    window.addEventListener("wheel", handleWheel, { passive: false });
    return () => window.removeEventListener("wheel", handleWheel);
  }, [step, subStep, teamIndex]);

  const activeNav = step === 3 ? "TEAM" : step === 2 ? "SERVICES" : "HOME";
  const currentMember = TEAM_MEMBERS[teamIndex];

  return (
    <div className="relative flex h-screen w-screen flex-col justify-between bg-[#e6e6e6] px-16 py-12 font-sans select-none antialiased overflow-hidden">
      
      {/* 1. Header Navigation */}
      <header className="flex items-center justify-between z-20">
        <div className="text-sm font-black tracking-[0.25em] text-[#1a1a1a]">
          LEADPATH
        </div>
        <nav className="flex items-center gap-10">
          {NAV_ITEMS.map((item) => (
            <button
              key={item}
              onClick={() => {
                if (item === "HOME") { setStep(0); setSubStep(0); }
                if (item === "SERVICES") { setStep(2); }
                if (item === "TEAM") { setStep(3); setTeamIndex(0); }
              }}
              className={`relative text-[11px] font-medium tracking-[0.2em] transition-colors duration-300 ${
                activeNav === item ? "text-[#1a1a1a]" : "text-[#7a7a7a]"
              }`}
            >
              {item}
              {activeNav === item && (
                <motion.div
                  layoutId="navIndicator"
                  className="absolute -bottom-1 left-0 right-0 h-[2px] bg-[#003B46] rounded-full"
                  transition={{ type: "spring", stiffness: 120, damping: 20 }}
                />
              )}
            </button>
          ))}
        </nav>
      </header>

      {/* 2. Main Body Interactive Area */}
      <main className="relative flex items-center flex-grow z-10 my-10 max-w-[1440px] w-full mx-auto h-[65vh]">
        
        {/* Layout Sections 0, 1, and 3: Structural Split Layouts */}
        <AnimatePresence mode="wait">
          {step !== 2 && (
            <motion.div 
              key={step === 3 ? "team-container" : "split-container"}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="grid grid-cols-12 items-center w-full h-full relative"
            >
              {/* Left Text Block Side */}
              <motion.div 
                animate={{ 
                  y: (step === 1 && subStep === 3) ? 140 : (step === 1 && subStep === 4) ? 220 : 0,
                  opacity: (step === 1 && subStep === 4) ? 0.2 : 1
                }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="col-span-6 flex flex-col justify-center h-full pr-16 z-10"
              >
                <span className="text-[11px] font-mono tracking-widest text-[#8a8a8a] mb-6">
                  {step === 0 ? "01 / 03" : step === 1 ? `02 / 03 • STAGE 1.${subStep}` : `03 / 03 • TEAM ${teamIndex + 1}`}
                </span>

                <div className="h-[200px] flex flex-col justify-start">
                  <AnimatePresence mode="wait">
                    {step === 0 ? (
                      <motion.h1
                        key="hero-text"
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -15 }}
                        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                        className="text-[52px] font-bold leading-[1.12] tracking-tight text-[#1a1a1a]"
                      >
                        GROWING <br /> SMARTER WITH AI
                      </motion.h1>
                    ) : step === 1 ? (
                      <motion.h1
                        key={`agency-text-${subStep}`}
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -15 }}
                        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                        className="text-[40px] font-bold leading-[1.18] tracking-tight text-[#1a1a1a] max-w-[540px]"
                      >
                        {subStep === 0 && <>WE'RE A FULL-SERVICE <br /> AI AUTOMATION AGENCY.</>}
                        {subStep === 1 && <>ORCHESTRATING CORE <br /> INTELLIGENCE HUBS.</>}
                        {subStep === 2 && <>AUTONOMOUS DUAL MESH <br /> SCALING SYSTEMS.</>}
                        {subStep === 3 && <>SYNCHRONIZED METRIC <br /> LAYOUT DEPLOYMENTS.</>}
                        {subStep === 4 && <>PREPARING ARCHITECTURE <br /> INTERACTION ENGINE.</>}
                      </motion.h1>
                    ) : (
                      <motion.div
                        key={currentMember.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 20 }}
                        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                      >
                        <span className="text-[10px] font-bold tracking-widest text-[#003B46] block mb-2">
                          {currentMember.role}
                        </span>
                        <h1 className="text-[44px] font-black leading-[1.1] tracking-tight text-[#1a1a1a]">
                          {currentMember.name}
                        </h1>
                      </motion.div>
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
                        className="text-xs text-[#5a5a5a] max-w-[380px] leading-relaxed"
                      >
                        We specialize in workflow automation and personalized AI solutions for progressive organizations.
                      </motion.p>
                    ) : step === 1 ? (
                      <motion.p
                        key={`desc-1-${subStep}`}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="text-xs text-[#5a5a5a] max-w-[380px] leading-relaxed"
                      >
                        {subStep === 0 && "We deliver complete AI automation services under one roof."}
                        {subStep === 1 && "Floating components converge from outer boundaries to optimize tracking."}
                        {subStep === 2 && "Splitting internal operations into clean synchronous mirrored arrays."}
                        {subStep === 3 && "Dropping foundational layers downward into your existing stack frame seamlessly."}
                        {subStep === 4 && "Generating interface matrix structures. Scroll once more to preview modules."}
                      </motion.p>
                    ) : (
                      <motion.p
                        key={`bio-${currentMember.id}`}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.4 }}
                        className="text-xs text-[#5a5a5a] max-w-[400px] leading-relaxed"
                      >
                        {currentMember.bio}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>

                {/* Bottom Interactive Trigger Area */}
                <div className="h-12 mt-10">
                  {step === 0 && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="flex items-center gap-6"
                    >
                      <button className="rounded-full bg-[#1a1a1a] px-7 py-3.5 text-[10px] font-bold tracking-widest text-white transition-transform active:scale-95">
                        GET IN TOUCH
                      </button>
                      <button className="text-[10px] font-bold tracking-widest text-[#1a1a1a] hover:underline">
                        OUR SERVICES
                      </button>
                    </motion.div>
                  )}
                  {step === 1 && (
                    <div className="flex gap-2">
                      {[0, 1, 2, 3, 4].map((i) => (
                        <div 
                          key={i} 
                          className={`h-1 rounded-full transition-all duration-500 ${
                            i === subStep ? "w-6 bg-[#003B46]" : "w-2 bg-[#1a1a1a]/20"
                          }`} 
                        />
                      ))}
                    </div>
                  )}
                  {step === 3 && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex items-center gap-3 text-[10px] tracking-widest font-bold text-[#8a8a8a]"
                    >
                      <span>SCROLL TO CYCLE TEAM</span>
                      <div className="flex gap-1">
                        {TEAM_MEMBERS.map((m, idx) => (
                          <div 
                            key={m.id} 
                            className={`w-1.5 h-1.5 rounded-full transition-colors duration-300 ${
                              idx === teamIndex ? "bg-[#003B46]" : "bg-neutral-400/30"
                            }`}
                          />
                        ))}
                      </div>
                    </motion.div>
                  )}
                </div>
              </motion.div>

              {/* Right Side Visual Engine Frame */}
              <div className={`relative h-full transition-all duration-1000 ease-in-out ${
                step === 0 ? "col-span-6 flex justify-end" : step === 1 ? "col-span-12 flex justify-center scale-115" : "col-span-6"
              }`}>
                {step === 3 ? (
                  <div className="absolute top-1/2 -translate-y-1/2 -right-48 w-[640px] h-[640px] flex items-center justify-center">
                    <div className="absolute inset-0 rounded-full border-2 border-dashed border-neutral-400/20" />
                    <div className="absolute w-[80%] h-[80%] rounded-full border border-dashed border-neutral-400/10" />
                    <div className="absolute inset-0 bg-gradient-to-tr from-[#003B46]/10 via-transparent to-transparent blur-[100px] rounded-full" />
                    
                    <div className="absolute inset-0 pointer-events-none">
                      <AnimatePresence mode="popLayout">
                        <motion.div
                          key={currentMember.id}
                          initial={{ opacity: 0, x: 180, y: -180, scale: 0.6 }}
                          animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
                          exit={{ opacity: 0, x: -180, y: 180, scale: 0.6 }}
                          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                          className="absolute top-12 left-12 w-64 h-64 rounded-3xl bg-gradient-to-br from-white to-neutral-200 border border-white p-2 shadow-[20px_20px_50px_rgba(0,0,0,0.06)] flex flex-col justify-between overflow-hidden pointer-events-auto"
                        >
                          <div className="w-full flex-grow rounded-2xl bg-neutral-300/60 shadow-inner flex items-center justify-center relative overflow-hidden">
                            <span className="text-[10px] tracking-widest text-neutral-400 font-mono font-medium">
                              {currentMember.imgLabel}
                            </span>
                            <div className="absolute inset-0 bg-gradient-to-tr from-[#003B46]/20 via-transparent to-transparent opacity-60 mix-blend-overlay" />
                          </div>
                          <div className="p-3 pt-4">
                            <div className="text-[11px] font-black text-[#1a1a1a] tracking-tight">{currentMember.name}</div>
                            <div className="text-[8px] font-mono tracking-wider text-[#7a7a7a] mt-0.5">{currentMember.role}</div>
                          </div>
                        </motion.div>
                      </AnimatePresence>
                    </div>
                  </div>
                ) : (
                  /* Standard / Multi-Stage Interactive Canvas */
                  <motion.div
                    layoutId="meshSphere"
                    animate={{
                      // Core system container shifts right and up together during Step 1.2+
                      y: (step === 1 && subStep === 2) ? -90 : (step === 1 && subStep === 3) ? 160 : (step === 1 && subStep === 4) ? -40 : 0,
                      x: (step === 1 && subStep === 2) ? 140 : 0,
                      scale: (step === 1 && subStep === 4) ? 1.4 : step === 1 ? 1.15 : 1,
                      rotate: (step === 1 && subStep === 4) ? 45 : 0
                    }}
                    transition={{ type: "spring", stiffness: 70, damping: 20 }}
                    className="relative w-[500px] h-[500px] flex items-center justify-center"
                  >
                    {/* Ambient Core Glow */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-[#003B46]/20 via-transparent to-transparent blur-[90px] rounded-full" />
                    
                    {/* Primary Particle Mesh Ring Base (Core A) */}
                    <motion.div 
                      animate={{ 
                        opacity: (step === 1 && subStep === 4) ? 0.15 : 1,
                        x: (step === 1 && subStep === 2) ? -120 : 0
                      }}
                      transition={{ type: "spring", stiffness: 80, damping: 18 }}
                      className="w-full h-full rounded-full border border-dashed border-neutral-400/30 flex items-center justify-center animate-[spin_120s_linear_infinite]"
                    >
                      <div className="w-[85%] h-[85%] rounded-full bg-gradient-to-b from-neutral-200 to-neutral-300 shadow-inner flex items-center justify-center">
                        <span className="text-[10px] tracking-widest text-neutral-400 font-mono">3D PARTICLES MESH</span>
                      </div>
                    </motion.div>

                    {/* Stage 1.1+ Float In & Translation Shifts (Core B) */}
                    <AnimatePresence>
                      {step === 1 && subStep >= 1 && (
                        <motion.div
                          initial={{ opacity: 0, x: 400, y: -300, scale: 0.2 }}
                          animate={{ 
                            opacity: 1, 
                            // Complements Core A by creating an offset layout link when shifted top-right
                            x: subStep === 2 ? 120 : 0, 
                            y: subStep === 2 ? -60 : subStep === 4 ? -80 : 0,
                            scale: subStep === 4 ? 0.8 : 1
                          }}
                          exit={{ opacity: 0, x: 300, y: -200 }}
                          transition={{ type: "spring", stiffness: 60, damping: 16 }}
                          className="absolute w-48 h-48 rounded-full bg-gradient-to-tr from-[#003B46] to-[#005B66] shadow-xl flex flex-col items-center justify-center p-4 border border-white/40"
                        >
                          <div className="absolute inset-0 rounded-full bg-white/10 blur-sm animate-pulse" />
                          <span className="text-[9px] font-mono font-bold text-white tracking-widest relative z-10">CORE B</span>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* High Premium Telemetry Grid Panel */}
                    <AnimatePresence>
                      {step === 1 && subStep === 1 && (
                        <motion.div
                          initial={{ opacity: 0, backdropFilter: "blur(0px)", x: 100 }}
                          animate={{ opacity: 1, backdropFilter: "blur(12px)", x: 0 }}
                          exit={{ opacity: 0, x: -50 }}
                          className="absolute -right-16 top-10 p-6 rounded-2xl bg-white/40 border border-white/60 shadow-lg max-w-[200px] font-mono z-20"
                        >
                          <div className="text-[9px] text-[#003B46] font-bold mb-1">● STREAM INTERCEPT</div>
                          <div className="text-[11px] text-[#1a1a1a] font-bold tracking-tight">NODE_ORBIT_LOADED</div>
                          <div className="w-full h-[1px] bg-neutral-300 my-2" />
                          <p className="text-[8px] text-[#6a6a6a] leading-normal">System initialized. Floating particle vectors mapping coordinates into layout alignment indexes.</p>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Premium Background Interaction Matrix */}
                    <AnimatePresence>
                      {step === 1 && subStep === 4 && (
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="absolute inset-0 w-[600px] h-[600px] grid grid-cols-4 grid-rows-4 gap-4 p-8 pointer-events-none"
                        >
                          {Array.from({ length: 16 }).map((_, idx) => (
                            <motion.div
                              key={idx}
                              initial={{ scale: 0, opacity: 0 }}
                              animate={{ scale: 1, opacity: 0.3 }}
                              transition={{ delay: idx * 0.02, type: "spring", stiffness: 100 }}
                              className="border border-neutral-400/40 rounded-lg flex items-center justify-center text-[8px] font-mono text-neutral-400"
                            >
                              +{idx.toString(16).toUpperCase()}
                            </motion.div>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Layout Section 2: 3-Column Grid View */}
        <AnimatePresence>
          {step === 2 && (
            <motion.div
              initial={{ opacity: 0, y: 120 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 120 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0 w-full flex flex-col justify-between h-full pt-4"
            >
              <div className="flex items-end justify-between mb-8">
                <div>
                  <span className="text-[11px] font-mono tracking-widest text-[#8a8a8a] block mb-2">02 / 03</span>
                  <h2 className="text-3xl font-bold tracking-tight text-[#1a1a1a]">DISCOVER OUR SERVICES</h2>
                </div>
                <p className="text-xs text-[#5a5a5a] max-w-[320px] text-right leading-relaxed mr-12">
                  We deliver complete AI automation services under one roof.
                </p>
                <div className="flex gap-1.5 pb-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#1a1a1a]" />
                  <div className="w-1.5 h-1.5 rounded-full bg-[#1a1a1a]/30" />
                </div>
              </div>

              {/* 3 Columns */}
              <div className="grid grid-cols-3 gap-8 w-full flex-grow items-stretch max-h-[50vh]">
                <ServiceCard 
                  title="Workflow Optimization" 
                  desc="We automate your workflows by connecting your favorite applications, boosting efficiency and enhancing productivity."
                  iconType="toroid"
                  delay={0.05}
                />
                <ServiceCard 
                  title="Business consulting" 
                  desc="We develop business logistics that are reactive, understand nuances, and are capable of solving extremely complicated queries."
                  iconType="delta"
                  delay={0.1}
                />
                <ServiceCard 
                  title="Chatbot development" 
                  desc="Using our expertise, we delve deep into your organization and ensure that you have AI-driven automation; creating an enhanced user journey."
                  iconType="bubble"
                  delay={0.15}
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* 3. Sticky Bottom Controls */}
      <footer className="flex items-center justify-between z-20 pt-6 border-t border-neutral-300/40 max-w-[1440px] w-full mx-auto">
        <div className="w-32">
          {step === 0 && (
            <p className="text-[10px] leading-relaxed text-[#7a7a7a] max-w-[200px]">
              Helping forward-thinking companies thrive with custom AI solutions.
            </p>
          )}
        </div>
        
        {/* Scroll Dot Tracking Indicator */}
        <div className="flex flex-col items-center gap-1">
          <div className="w-5 h-10 border-2 border-[#1a1a1a]/80 rounded-full flex justify-center p-1">
            <motion.div 
              animate={{ y: step === 0 ? 0 : step === 1 ? 6 : step === 2 ? 12 : 18 }}
              className="w-1 h-1 bg-[#1a1a1a] rounded-full" 
            />
          </div>
        </div>

        <button className="text-[10px] font-bold tracking-widest text-[#7a7a7a] hover:text-[#1a1a1a] flex items-center gap-1">
          <span className="text-[8px]">&lt;</span> SHARE
        </button>
      </footer>
    </div>
  );
}

// Sub-component stays pristine
function ServiceCard({ title, desc, iconType, delay }: { title: string; desc: string; iconType: string; delay: number }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -6 }}
      className="flex flex-col justify-between rounded-[24px] bg-[#ededed] p-10 border border-white/60 shadow-[4px_4px_25px_rgba(0,0,0,0.015)]"
    >
      <div className="h-40 w-full flex items-center justify-center relative mb-6">
        <div className="absolute w-24 h-24 bg-gradient-to-b from-white/40 to-transparent blur-md rounded-full" />
        <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-white to-neutral-300 shadow-[inset_-2px_-2px_6px_rgba(0,0,0,0.1),4px_4px_12px_rgba(0,0,0,0.08)] flex items-center justify-center border border-white">
          <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-500">{iconType}</span>
        </div>
      </div>
      <div>
        <h3 className="text-base font-bold text-[#1a1a1a] mb-3 tracking-tight">{title}</h3>
        <p className="text-xs leading-relaxed text-[#6a6a6a]">{desc}</p>
      </div>
    </motion.div>
  );
}