// app/page.tsx
"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Headset } from "lucide-react";
import Image from "next/image";
import { TEAM_MEMBERS } from "@/data/team";

const NAV_ITEMS = ["HOME", "SERVICES", "WORK", "TEAM", "CONTACT"];

const OFFERING_CARDS = [
  {
    title: "Career Development",
    desc: "A transformational 30-day work readiness program designed to help you develop the capacity, character and competence needed to stand out and succeed in today's workplace.",
    iconType: "career",
  },
  {
    title: "Business Consulting",
    desc: "We create and execute strategies, aligning with stakeholders to achieve objectives. Our innovative, capital-efficient model is field-tested and simply works.",
    iconType: "delta",
  },
  {
    title: "Digital Skills Training",
    desc: "Learn in-demand digital skills through physical and online programs built for real-world success. Content creation, social media marketing, and paid ads that drive real sales.",
    iconType: "bubble",
  },
  {
    title: "Transformation",
    desc: "We are dedicated to helping you achieve the result you seek.",
    iconType: "T",
  },
  {
    title: "Growth",
    desc: "We put you first. Your growth is our priority",
    iconType: "G",
  },
  {
    title: "Dplearn",
    desc: "Our learning platform for structured digital and tech training. Master in-demand skills at your own pace.",
    iconType: "D",
  },
  {
    title: "Co Working Space",
    desc: "A focused environment for creators, founders, and professionals to build, collaborate, and grow together.",
    iconType: "CW",
  },
  {
    title: "Dreamjob9ja",
    desc: "Your gateway to real job opportunities, career training, and employability — all in one place.",
    iconType: "DJ",
  },
  {
    title: "Dreamjob Made Easy",
    desc: "An audio guide that shows you how to land your dream job with practical, proven strategies from industry experts.",
    iconType: "H",
  },
  {
    title: "Hackathon & VC Investments",
    desc: "We host innovation challenges that fund and support the next generation of builders and founders.",
    iconType: "$",
  },
  {
    title: "In-Person Training",
    desc: "Learn in-demand digital skills through physical and online programs built for real-world application.",
    iconType: "P",
  },
  {
    title: "Aba Productivity Program",
    desc: "We help businesses grow through content creation, social media marketing, and paid ads that drive real sales.",
    iconType: "A",
  },
];

const PLATFORM_OFFERINGS = [
  {
    title: "Dplearn",
    desc: "Our learning platform for structured digital and tech training. Master in-demand skills at your own pace.",
    icon: "D",
  },
  {
    title: "Co Working Space",
    desc: "A focused environment for creators, founders, and professionals to build, collaborate, and grow together.",
    icon: "CW",
  },
  {
    title: "Dreamjob9ja",
    desc: "Your gateway to real job opportunities, career training, and employability — all in one place.",
    icon: "DJ",
  },
  {
    title: "Dreamjob Made Easy",
    desc: "An audio guide that shows you how to land your dream job with practical, proven strategies from industry experts.",
    icon: "H",
  },
  {
    title: "Hackathon & VC Investments",
    desc: "We host innovation challenges that fund and support the next generation of builders and founders.",
    icon: "$",
  },
  {
    title: "In-Person Training",
    desc: "Learn in-demand digital skills through physical and online programs built for real-world application.",
    icon: "P",
  },
  {
    title: "Aba Productivity Program",
    desc: "We help businesses grow through content creation, social media marketing, and paid ads that drive real sales.",
    icon: "A",
  },
];

const CORE_VALUES = [
  {
    title: "Passion",
    desc: "We show up fully — every time. Your goals become our mission, your challenges become our fuel. We care too deeply to give you anything less than our best.",
    tag: "DRIVE",
  },
  {
    title: "Integrity",
    desc: "We don't just tell the truth, we stand in it. You can trust that every decision, every recommendation, and every step we take is guided by honesty and what truly serves you.",
    tag: "TRUST",
  },
  {
    title: "Excellence",
    desc: "Good isn't good enough. We obsess over details, chase smarter solutions, and push boundaries so you get results that exceed expectations, every single time.",
    tag: "QUALITY",
  },
];

// ─── Intro Animation Component ───────────────────────────────────
function IntroAnimation({ onComplete }: { onComplete: () => void }) {
  const text = "leadpathgroup";
  const [phase, setPhase] = useState<"typing" | "grid">("typing");
  const [charsVisible, setCharsVisible] = useState(0);

  useEffect(() => {
    if (phase !== "typing") return;
    if (charsVisible < text.length) {
      const delay = charsVisible === 0 ? 600 : 80;
      const t = setTimeout(() => setCharsVisible((p) => p + 1), delay);
      return () => clearTimeout(t);
    } else {
      const t = setTimeout(() => setPhase("grid"), 600);
      return () => clearTimeout(t);
    }
  }, [phase, charsVisible]);

  useEffect(() => {
    if (phase !== "grid") return;
    const t = setTimeout(onComplete, 2800);
    return () => clearTimeout(t);
  }, [phase, onComplete]);

  return (
    <div className="fixed inset-0 z-50">
      {phase === "typing" ? (
        <div className="flex items-center justify-center h-full bg-white">
          <div className="flex items-center gap-6">
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="w-16 h-16 md:w-24 md:h-24 relative flex-shrink-0"
            >
              <Image
                src="/logo.png"
                alt="Leadpath"
                fill
                className="object-contain"
                sizes="96px"
              />
            </motion.div>
            <span className="text-[clamp(2rem,5vw,4rem)] font-black text-[#0D5863] tracking-tight font-unbounded uppercase">
              {text.split("").map((char, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: i < charsVisible ? 1 : 0 }}
                  transition={{ duration: 0.08 }}
                  className="inline-block"
                >
                  {char}
                </motion.span>
              ))}
            </span>
          </div>
        </div>
      ) : (
        <div className="flex h-full w-full">
          {Array.from({ length: 6 }).map((_, i) => (
            <motion.div
              key={i}
              initial={{ y: 0 }}
              animate={{ y: "-100%" }}
              transition={{
                duration: 1.8,
                delay: i * 0.05,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="w-1/6 h-full bg-white border-r border-gray-100"
            />
          ))}
        </div>
      )}
    </div>
  );
}

// ─── MetaLeafPage Hero Component ───────────────────────────────────
function MetaLeafPage({
  activeNav,
  setStep,
  setSubStep,
  setTeamIndex,
}: {
  activeNav: string;
  setStep: (s: number) => void;
  setSubStep: (s: number) => void;
  setTeamIndex: (s: number) => void;
}) {
  return (
    <main className="relative min-h-screen w-full overflow-hidden bg-[#C6D8F3]">
      <style>{`
        .font-inter {
          font-family: "Inter", sans-serif;
        }

        .liquid-glass-nav {

          backdrop-filter: blur(20px) saturate(140%);
          -webkit-backdrop-filter: blur(20px) saturate(140%);
          border: 1px solid rgba(255, 255, 255, 0.38);
          border-top: 1px solid rgba(255, 255, 255, 0.65);
          box-shadow:
            0 1px 0 0 rgba(255, 255, 255, 0.2) inset,
            0 8px 24px -8px rgba(0, 0, 0, 0.1);
        }

        .glass-card {
          background: rgba(255, 255, 255, 0.15);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border: 1px solid rgba(255, 255, 255, 0.25);
          box-shadow: 0 4px 24px rgba(0, 0, 0, 0.08);
        }

        .connect-dot {
          box-shadow:
            0 0 0 2px rgba(255, 255, 255, 0.49),
            0 0 0 4px rgba(255, 255, 255, 0.1);
        }

        .text-hero {
          text-shadow: 0 2px 40px rgba(0, 0, 0, 0.1);
        }


      `}</style>

      <section className="relative w-full h-[100vh] min-h-[560px] px-4">
        <div className="relative z-20 w-full max-w-7xl mx-auto px-4 pt-6">
          <div className="flex items-center justify-between">
            <div className="liquid-glass-nav flex items-center gap-2 px-5 py-2 rounded-4xl">
              <div className="w-7 h-7 relative">
                <Image
                  src="/logo.png"
                  alt="Leadpath"
                  fill
                  className="object-contain"
                  sizes="28px"
                />
              </div>
              <span className="text-gray-800 font-bold text-lg tracking-tight font-unbounded">
                LEADPATH
              </span>
            </div>
            <div className="hidden md:flex liquid-glass-nav items-center gap-8 px-8 py-3 rounded-4xl">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item}
                  onClick={() => {
                    if (item === "HOME") {
                      setStep(0);
                      setSubStep(0);
                    }
                    if (item === "SERVICES") {
                      setStep(3);
                    }
                    if (item === "WORK") {
                      setStep(4);
                      setSubStep(0);
                    }
                    if (item === "TEAM") {
                      setStep(5);
                      setTeamIndex(0);
                    }
                    if (item === "CONTACT") {
                      setStep(7);
                      setSubStep(0);
                    }
                  }}
                  className={`relative text-sm font-semibold transition-colors duration-300 ${
                    activeNav === item ? "text-gray-900" : "text-gray-700"
                  } hover:text-gray-900 font-inter`}
                >
                  {item}
                  {activeNav === item && (
                    <div className="absolute -bottom-1 left-0 right-0 h-[2px] bg-gray-800 rounded-full" />
                  )}
                </button>
              ))}
            </div>
            <button
              onClick={() => setStep(7)}
              className="hidden md:block liquid-glass-nav px-6 py-3 rounded-4xl text-gray-800 text-sm font-semibold hover:bg-white/30 transition-all font-inter"
            >
              Get Started
            </button>
            <button
              className="md:hidden liquid-glass-nav px-3 py-2 rounded-2xl text-gray-800"
              onClick={() => {
                setStep(1);
                setSubStep(0);
              }}
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
        <div className="absolute translate-y-20 inset-0 z-0">
          <video
            autoPlay
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover object-center"
          >
            <source src="/hero_video.mp4" type="video/mp4" />
          </video>
          {/* <div className="absolute inset-0 hero-gradient" /> */}
        </div>

        <div className="relative z-10 flex flex-col items-center justify-center h-full px-4 -mt-16">
          <div className="relative w-full max-w-6xl mx-auto">
            <motion.h1
              initial={{ opacity: 0, x: -60 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                duration: 0.8,
                delay: 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="text-hero text-[clamp(3rem,8vw,7.5rem)] font-black text-white tracking-tight leading-none font-inter absolute top-0 left-0 md:left-4 flex flex-col items-start"
            >
              <span className="relative">
                FUTURE
                <div className="md:hidden absolute -top-2 -right-4 w-4 h-4 bg-amber-400/30 blur-md rounded-full" />
              </span>
              <span className="md:hidden block mt-2 w-16 h-[3px] rounded-full bg-gradient-to-r from-amber-400/80 to-transparent" />
              <span className="md:hidden block mt-2 text-[9px] font-mono tracking-[0.3em] text-white/60 font-normal">
                LEADPATH GROUP
              </span>
              <span className="hidden md:block mt-2 w-24 h-[3px] rounded-full bg-gradient-to-r from-amber-400/60 to-transparent" />
            </motion.h1>

            <motion.h1
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                duration: 0.8,
                delay: 0.2,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="text-hero text-[clamp(3rem,8vw,7.5rem)] font-black text-white tracking-tight leading-none font-inter absolute bottom-0 right-0 md:right-4 flex flex-col items-end"
            >
              <span className="hidden md:block mb-2 w-24 h-[3px] rounded-full bg-gradient-to-l from-amber-400/60 to-transparent" />
              <span className="md:hidden block mb-1 w-16 h-[3px] rounded-full bg-gradient-to-l from-amber-400/80 to-transparent" />
              <span className="relative">
                VISION
                <div className="md:hidden absolute -bottom-2 -left-4 w-4 h-4 bg-amber-400/30 blur-md rounded-full" />
              </span>
            </motion.h1>
          </div>

          {/* Mobile Hero Box */}
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden absolute bottom-24 left-4 right-4 z-20 mx-auto max-w-[320px]"
          >
            <div className="relative overflow-hidden rounded-2xl bg-white/20 backdrop-blur-2xl border border-white/40 shadow-[0_8px_32px_rgba(0,0,0,0.12)]">
              <div className="absolute -top-6 -right-6 w-16 h-16 bg-gradient-to-bl from-white/30 to-transparent blur-xl rounded-full" />
              <div className="absolute -bottom-4 -left-4 w-12 h-12 bg-gradient-to-tr from-amber-200/20 to-transparent blur-lg rounded-full" />
              <div className="relative p-5">
                <div className="flex items-center gap-2 mb-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shadow-[0_0_6px_rgba(251,191,36,0.6)]" />
                  <span className="text-[8px] font-mono tracking-[0.25em] text-gray-100 font-semibold uppercase">
                    Welcome to
                  </span>
                </div>
                <p className="text-[13px] text-gray-100 font-bold font-inter leading-snug">
                  Empowering careers &amp; businesses with strategy, skills, and
                  sustainable growth.
                </p>
                <div className="w-full h-[1px] bg-gradient-to-r from-white/60 via-white/20 to-transparent my-4" />
                <div className="flex items-center gap-3">
                  <div className="flex -space-x-2">
                    {["#003B46", "#D4A853", "#1a1a1a"].map((c, i) => (
                      <div
                        key={i}
                        className="w-6 h-6 rounded-full border-2 border-white/80 shadow-sm"
                        style={{ background: c }}
                      />
                    ))}
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] font-extrabold text-gray-50 tracking-tight font-inter leading-none">
                      750+
                    </span>
                    <span className="text-[7px] text-gray-100 font-medium font-inter tracking-wide uppercase">
                      Success Stories
                    </span>
                  </div>
                  <div className="ml-auto flex">
                    {[0, 1, 2].map((i) => (
                      <div
                        key={i}
                        className="w-1 h-1 rounded-full bg-white/50 mx-[2px]"
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Desktop Bottom-Left Box */}
          <div className="hidden lg:block absolute left-6 bottom-16 z-20">
            <div className="glass-card rounded-2xl p-4 max-w-[260px]">
              <span className="text-[14px] text-gray-800 font-bold tracking-wider font-inter">
                LEADPATH GROUP
              </span>
              <p className="text-[11px] text-gray-600 mt-1.5 leading-relaxed font-inter">
                Your trusted partner in career development and business
                transformation.
              </p>
            </div>
          </div>

          <div className="hidden lg:block absolute left-4 md:left-12 bottom-32 -translate-y-60 2xl:-translate-y-90 md:bottom-40 z-20">
            <div className="glass-card rounded-2xl p-5 flex items-center gap-5 max-w-[380px]">
              <div className="w-24 h-24 bg-white/30 rounded-xl flex items-center justify-center flex-shrink-0 shadow-sm">
                <Headset className="w-12 h-12 text-gray-700" />
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="text-[12px] text-gray-800 uppercase tracking-wider font-bold font-inter">
                  Growth
                </span>
                <span className="text-[12px] text-gray-800 uppercase tracking-wider font-bold font-inter">
                  Excellence
                </span>
                <span className="text-[12px] text-gray-800 uppercase tracking-wider font-bold font-inter">
                  Transformation
                </span>
              </div>
            </div>
            <div className="absolute -right-2 top-1/2 w-3 h-3 bg-white rounded-full connect-dot -translate-y-1/2" />
          </div>

          <div className="hidden lg:block absolute right-4 md:right-16 top-28 translate-y-70 2xl:translate-y-100 md:top-32 z-20">
            <div className="glass-card rounded-2xl p-4 flex items-center gap-4 max-w-[360px]">
              <div className="flex flex-col gap-2">
                <span className="text-[14px] text-gray-700 uppercase tracking-wider font-bold font-inter leading-tight">
                  creating sustainable pathways for your success
                </span>
                <span className="text-[10px] text-gray-500 font-medium font-inter normal-case leading-normal">
                  We have the strength, skill and savvy to give that giant leap
                  forward.
                </span>
              </div>
              <div className="w-26 h-26 bg-white/30 rounded-xl flex items-center justify-center overflow-hidden flex-shrink-0 shadow-sm">
                <div className="w-12 h-12 bg-gray-800 rounded-full relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-gray-600 to-gray-900 rounded-full" />
                </div>
              </div>
            </div>
            <div className="absolute -left-2 top-1/2 w-3 h-3 bg-white rounded-full connect-dot -translate-y-1/2" />
          </div>
        </div>

        <div className="absolute bottom-[230px] left-1/2 z-40 -translate-x-1/2 transform"></div>
      </section>
    </main>
  );
}

export default function OptimindLanding() {
  // Main structural steps: 0 = Hero, 1 = Agency, 2 = Offerings (horizontal scroll), 3 = Team
  const [step, setStep] = useState(0);

  // Sub-steps for Step 1 (0-4), Step 2 (0-2)
  const [subStep, setSubStep] = useState(0);

  const [teamIndex, setTeamIndex] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isTransitioning = useRef(false);
  const [isMobile, setIsMobile] = useState(false);
  const [introComplete, setIntroComplete] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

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
          setTimeout(() => {
            isTransitioning.current = false;
          }, 1000);
        } else if (step === 1) {
          setStep(2);
          setSubStep(0);
          setTimeout(() => {
            isTransitioning.current = false;
          }, 1000);
        } else if (step === 2) {
          if (subStep < 4) {
            setSubStep((prev) => prev + 1);
            setTimeout(() => {
              isTransitioning.current = false;
            }, 900);
          } else {
            setStep(3);
            setSubStep(0);
            setTimeout(() => {
              isTransitioning.current = false;
            }, 1000);
          }
        } else if (step === 3) {
          if (subStep < 2) {
            setSubStep((prev) => prev + 1);
            setTimeout(() => {
              isTransitioning.current = false;
            }, 900);
          } else {
            setStep(4);
            setSubStep(0);
            setTimeout(() => {
              isTransitioning.current = false;
            }, 1000);
          }
        } else if (step === 4) {
          if (subStep < 2) {
            setSubStep((prev) => prev + 1);
            setTimeout(() => {
              isTransitioning.current = false;
            }, 900);
          } else {
            setStep(5);
            setTeamIndex(0);
            setTimeout(() => {
              isTransitioning.current = false;
            }, 1000);
          }
        } else if (step === 5) {
          if (teamIndex < TEAM_MEMBERS.length - 1) {
            setTeamIndex((prev) => prev + 1);
            setTimeout(() => {
              isTransitioning.current = false;
            }, 800);
          } else {
            setStep(6);
            setTimeout(() => {
              isTransitioning.current = false;
            }, 1000);
          }
        } else if (step === 6) {
          setStep(7);
          setTimeout(() => {
            isTransitioning.current = false;
          }, 1000);
        } else if (step === 7) {
          setTimeout(() => {
            isTransitioning.current = false;
          }, 1000);
        }
      } else {
        // --- SCROLLING UP ---
        if (step === 7) {
          setStep(6);
          setTimeout(() => {
            isTransitioning.current = false;
          }, 1000);
        } else if (step === 6) {
          setStep(5);
          setTeamIndex(TEAM_MEMBERS.length - 1);
          setTimeout(() => {
            isTransitioning.current = false;
          }, 1000);
        } else if (step === 5) {
          if (teamIndex > 0) {
            setTeamIndex((prev) => prev - 1);
            setTimeout(() => {
              isTransitioning.current = false;
            }, 800);
          } else {
            setStep(4);
            setSubStep(2);
            setTimeout(() => {
              isTransitioning.current = false;
            }, 1000);
          }
        } else if (step === 4) {
          if (subStep > 0) {
            setSubStep((prev) => prev - 1);
            setTimeout(() => {
              isTransitioning.current = false;
            }, 900);
          } else {
            setStep(3);
            setSubStep(2);
            setTimeout(() => {
              isTransitioning.current = false;
            }, 1000);
          }
        } else if (step === 3) {
          if (subStep > 0) {
            setSubStep((prev) => prev - 1);
            setTimeout(() => {
              isTransitioning.current = false;
            }, 900);
          } else {
            setStep(2);
            setSubStep(2);
            setTimeout(() => {
              isTransitioning.current = false;
            }, 1000);
          }
        } else if (step === 2) {
          if (subStep > 0) {
            setSubStep((prev) => prev - 1);
            setTimeout(() => {
              isTransitioning.current = false;
            }, 900);
          } else {
            setStep(1);
            setSubStep(4);
            setTimeout(() => {
              isTransitioning.current = false;
            }, 1000);
          }
        } else if (step === 1) {
          setStep(0);
          setTimeout(() => {
            isTransitioning.current = false;
          }, 1000);
        } else {
          isTransitioning.current = false;
        }
      }
    };

    window.addEventListener("wheel", handleWheel, { passive: false });
    return () => window.removeEventListener("wheel", handleWheel);
  }, [step, subStep, teamIndex]);

  // Touch/swipe support for mobile navigation
  useEffect(() => {
    let startY = 0;
    let startX = 0;

    const onTouchStart = (e: TouchEvent) => {
      startY = e.touches[0].clientY;
      startX = e.touches[0].clientX;
    };

    const onTouchEnd = (e: TouchEvent) => {
      if (isTransitioning.current) return;
      const dy = startY - e.changedTouches[0].clientY;
      const dx = startX - e.changedTouches[0].clientX;
      if (Math.abs(dy) < 50 || Math.abs(dx) > Math.abs(dy)) return;

      isTransitioning.current = true;
      const goDown = dy > 0;

      if (goDown) {
        if (step === 0) {
          setStep(1);
          setSubStep(0);
        } else if (step === 1) {
          setStep(2);
          setSubStep(0);
        } else if (step === 2) {
          if (subStep < 4) setSubStep((s) => s + 1);
          else {
            setStep(3);
            setSubStep(0);
          }
        } else if (step === 3) {
          if (subStep < 2) setSubStep((s) => s + 1);
          else {
            setStep(4);
            setSubStep(0);
          }
        } else if (step === 4) {
          if (subStep < 2) setSubStep((s) => s + 1);
          else {
            setStep(5);
            setTeamIndex(0);
          }
        } else if (step === 5) {
          if (teamIndex < TEAM_MEMBERS.length - 1) setTeamIndex((t) => t + 1);
          else setStep(6);
        } else if (step === 6) setStep(7);
      } else {
        if (step === 7) setStep(6);
        else if (step === 6) {
          setStep(5);
          setTeamIndex(TEAM_MEMBERS.length - 1);
        } else if (step === 5) {
          if (teamIndex > 0) setTeamIndex((t) => t - 1);
          else {
            setStep(4);
            setSubStep(2);
          }
        } else if (step === 4) {
          if (subStep > 0) setSubStep((s) => s - 1);
          else {
            setStep(3);
            setSubStep(2);
          }
        } else if (step === 3) {
          if (subStep > 0) setSubStep((s) => s - 1);
          else {
            setStep(2);
            setSubStep(2);
          }
        } else if (step === 2) {
          if (subStep > 0) setSubStep((s) => s - 1);
          else {
            setStep(1);
            setSubStep(4);
          }
        } else if (step === 1) setStep(0);
        else {
          isTransitioning.current = false;
          return;
        }
      }

      setTimeout(() => {
        isTransitioning.current = false;
      }, 800);
    };

    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    return () => {
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchend", onTouchEnd);
    };
  }, [step, subStep, teamIndex]);

  // Keyboard navigation (ArrowDown / ArrowUp)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isTransitioning.current) return;
      const isDown = e.key === "ArrowDown" || e.key === "PageDown";
      const isUp = e.key === "ArrowUp" || e.key === "PageUp";
      if (!isDown && !isUp) return;

      e.preventDefault();
      isTransitioning.current = true;

      if (isDown) {
        if (step === 0) {
          setStep(1);
          setSubStep(0);
          setTimeout(() => {
            isTransitioning.current = false;
          }, 1000);
        } else if (step === 1) {
          setStep(2);
          setSubStep(0);
          setTimeout(() => {
            isTransitioning.current = false;
          }, 1000);
        } else if (step === 2) {
          if (subStep < 4) {
            setSubStep((s) => s + 1);
            setTimeout(() => {
              isTransitioning.current = false;
            }, 900);
          } else {
            setStep(3);
            setSubStep(0);
            setTimeout(() => {
              isTransitioning.current = false;
            }, 1000);
          }
        } else if (step === 3) {
          if (subStep < 2) {
            setSubStep((s) => s + 1);
            setTimeout(() => {
              isTransitioning.current = false;
            }, 900);
          } else {
            setStep(4);
            setSubStep(0);
            setTimeout(() => {
              isTransitioning.current = false;
            }, 1000);
          }
        } else if (step === 4) {
          if (subStep < 2) {
            setSubStep((s) => s + 1);
            setTimeout(() => {
              isTransitioning.current = false;
            }, 900);
          } else {
            setStep(5);
            setTeamIndex(0);
            setTimeout(() => {
              isTransitioning.current = false;
            }, 1000);
          }
        } else if (step === 5) {
          if (teamIndex < TEAM_MEMBERS.length - 1) {
            setTeamIndex((t) => t + 1);
            setTimeout(() => {
              isTransitioning.current = false;
            }, 800);
          } else {
            setStep(6);
            setTimeout(() => {
              isTransitioning.current = false;
            }, 1000);
          }
        } else if (step === 6) {
          setStep(7);
          setTimeout(() => {
            isTransitioning.current = false;
          }, 1000);
        } else {
          isTransitioning.current = false;
        }
      } else {
        if (step === 7) {
          setStep(6);
          setTimeout(() => {
            isTransitioning.current = false;
          }, 1000);
        } else if (step === 6) {
          setStep(5);
          setTeamIndex(TEAM_MEMBERS.length - 1);
          setTimeout(() => {
            isTransitioning.current = false;
          }, 1000);
        } else if (step === 5) {
          if (teamIndex > 0) {
            setTeamIndex((t) => t - 1);
            setTimeout(() => {
              isTransitioning.current = false;
            }, 800);
          } else {
            setStep(4);
            setSubStep(2);
            setTimeout(() => {
              isTransitioning.current = false;
            }, 1000);
          }
        } else if (step === 4) {
          if (subStep > 0) {
            setSubStep((s) => s - 1);
            setTimeout(() => {
              isTransitioning.current = false;
            }, 900);
          } else {
            setStep(3);
            setSubStep(2);
            setTimeout(() => {
              isTransitioning.current = false;
            }, 1000);
          }
        } else if (step === 3) {
          if (subStep > 0) {
            setSubStep((s) => s - 1);
            setTimeout(() => {
              isTransitioning.current = false;
            }, 900);
          } else {
            setStep(2);
            setSubStep(2);
            setTimeout(() => {
              isTransitioning.current = false;
            }, 1000);
          }
        } else if (step === 2) {
          if (subStep > 0) {
            setSubStep((s) => s - 1);
            setTimeout(() => {
              isTransitioning.current = false;
            }, 900);
          } else {
            setStep(1);
            setSubStep(4);
            setTimeout(() => {
              isTransitioning.current = false;
            }, 1000);
          }
        } else if (step === 1) {
          setStep(0);
          setTimeout(() => {
            isTransitioning.current = false;
          }, 1000);
        } else {
          isTransitioning.current = false;
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [step, subStep, teamIndex]);

  const activeNav =
    step === 7
      ? "CONTACT"
      : step === 6
        ? "PLANS"
        : step === 5
          ? "TEAM"
          : step === 4
            ? "WORK"
            : step === 3
              ? "SERVICES"
              : "HOME";
  const currentMember = TEAM_MEMBERS[teamIndex];
  const PLATFORM_GROUPS = [
    PLATFORM_OFFERINGS.slice(0, 3),
    PLATFORM_OFFERINGS.slice(3, 6),
    PLATFORM_OFFERINGS.slice(6, 7),
  ];
  const currentPlatformGroup = PLATFORM_GROUPS[subStep] || [];

  return (
    <div className="relative w-screen bg-[#e6e6e6] font-sans select-none antialiased">
      <AnimatePresence mode="popLayout">
        {step === 0 ? (
          <motion.div
            key="hero"
            layout
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <MetaLeafPage
              activeNav={activeNav}
              setStep={setStep}
              setSubStep={setSubStep}
              setTeamIndex={setTeamIndex}
            />
          </motion.div>
        ) : (
          <motion.div
            key="main"
            layout
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex h-screen w-full flex-col justify-between px-4 md:px-8 lg:px-16 py-4 md:py-6 lg:py-12 overflow-hidden">
              {/* 1. Header Navigation */}
              <motion.header
                layout
                className="flex items-center justify-between z-20 bg-transparent backdrop-blur-sm rounded-2xl px-4 md:px-5 lg:px-6 py-2 md:py-2.5 lg:py-3 -mt-2 md:-mt-2.5 lg:-mt-3"
              >
                <motion.div
                  layoutId="brand"
                  className="flex items-center gap-2"
                >
                  <div className="w-7 h-7 relative">
                    <Image
                      src="/logo.png"
                      alt="Leadpath"
                      fill
                      className="object-contain"
                      sizes="28px"
                    />
                  </div>
                  <span className="text-sm font-black tracking-[0.25em] text-[#1a1a1a]">
                    LEADPATH
                  </span>
                </motion.div>
                <nav className="hidden md:flex items-center gap-4 md:gap-6 lg:gap-10">
                  {NAV_ITEMS.map((item) => (
                    <motion.button
                      layoutId={`nav-${item}`}
                      key={item}
                      onClick={() => {
                        if (item === "HOME") {
                          setStep(0);
                          setSubStep(0);
                        }
                        if (item === "SERVICES") {
                          setStep(3);
                        }
                        if (item === "WORK") {
                          setStep(4);
                          setSubStep(0);
                        }
                        if (item === "TEAM") {
                          setStep(5);
                          setTeamIndex(0);
                        }
                        if (item === "CONTACT") {
                          setStep(7);
                          setSubStep(0);
                        }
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
                          transition={{
                            type: "spring",
                            stiffness: 120,
                            damping: 20,
                          }}
                        />
                      )}
                    </motion.button>
                  ))}
                </nav>
                <button
                  className="md:hidden relative z-50 p-2 text-[#1a1a1a]"
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                >
                  {mobileMenuOpen ? (
                    <X className="w-5 h-5" />
                  ) : (
                    <Menu className="w-5 h-5" />
                  )}
                </button>
              </motion.header>

              {/* Mobile Menu Overlay */}
              {mobileMenuOpen && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="fixed inset-0 z-40 bg-[#e6e6e6]/95 backdrop-blur-xl md:hidden flex flex-col items-center justify-center gap-8"
                >
                  <button
                    className="absolute top-6 right-6 p-2 text-[#1a1a1a]"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <X className="w-6 h-6" />
                  </button>
                  {NAV_ITEMS.map((item) => (
                    <button
                      key={item}
                      onClick={() => {
                        if (item === "HOME") {
                          setStep(0);
                          setSubStep(0);
                        }
                        if (item === "SERVICES") {
                          setStep(3);
                        }
                        if (item === "WORK") {
                          setStep(4);
                          setSubStep(0);
                        }
                        if (item === "TEAM") {
                          setStep(5);
                          setTeamIndex(0);
                        }
                        if (item === "CONTACT") {
                          setStep(7);
                          setSubStep(0);
                        }
                        setMobileMenuOpen(false);
                      }}
                      className={`text-xl font-semibold tracking-[0.15em] transition-colors ${
                        activeNav === item ? "text-[#1a1a1a]" : "text-[#7a7a7a]"
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </motion.div>
              )}

              {/* 2. Main Body Interactive Area */}
              <main className="relative flex items-center flex-grow z-10 my-2 md:my-4 lg:my-10 max-w-[1440px] w-full mx-auto h-[85vh] md:h-[78vh] lg:h-[72vh]">
                {/* Layout Sections 0, 1, and 3: Structural Split Layouts */}
                <AnimatePresence mode="wait">
                  {step !== 3 && (
                    <motion.div
                      key={
                        step === 6
                          ? "values-container"
                          : step === 5
                            ? "team-container"
                            : step === 4
                              ? "platform-container"
                              : "split-container"
                      }
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0, y: -20 }}
                      transition={{ duration: 0.5 }}
                      className="grid grid-cols-1 md:grid-cols-12 items-start md:items-center w-full h-full relative"
                    >
                      {/* Left Text Block Side */}
                      <motion.div
                        animate={{
                          y:
                            step === 2 && subStep === 3
                              ? 140
                              : step === 2 && subStep === 4
                                ? 220
                                : 0,
                          opacity: 1,
                        }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                        className="md:col-span-6 flex flex-col justify-center h-auto md:h-full pr-0 md:pr-8 lg:pr-16 z-10 pt-2 md:pt-0"
                      >
                        <span className="text-[11px] font-mono tracking-widest text-[#8a8a8a] mb-3 md:mb-4 lg:mb-6">
                          {step === 1
                            ? "01 / 07"
                            : step === 2
                              ? `02 / 07 • STAGE 1.${subStep}`
                              : step === 4
                                ? `03 / 07 • WORK ${subStep + 1}`
                                : step === 5
                                  ? `04 / 07 • TEAM ${teamIndex + 1}`
                                  : step === 6
                                    ? "05 / 07"
                                    : step === 7
                                      ? "06 / 07"
                                      : ""}
                        </span>

                        <div className="min-h-[100px] md:min-h-[130px] lg:min-h-[200px] flex flex-col justify-start">
                          <AnimatePresence mode="wait">
                            {step === 1 ? (
                              <motion.h1
                                key="hero-text"
                                initial={{ opacity: 0, y: 15 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -15 }}
                                transition={{
                                  duration: 0.6,
                                  ease: [0.16, 1, 0.3, 1],
                                }}
                                className="text-[28px] md:text-[36px] lg:text-[52px] font-bold leading-[1.12] tracking-tight text-[#1a1a1a]"
                              >
                                GROWING <br /> SMARTER WITH STRATEGY
                              </motion.h1>
                            ) : step === 2 ? (
                              <motion.h1
                                key={`agency-text-${subStep}`}
                                initial={{ opacity: 0, y: 15 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -15 }}
                                transition={{
                                  duration: 0.6,
                                  ease: [0.16, 1, 0.3, 1],
                                }}
                                className="text-[24px] md:text-[30px] lg:text-[40px] font-bold leading-[1.18] tracking-tight text-[#1a1a1a] max-w-full md:max-w-[380px] lg:max-w-[540px]"
                              >
                                {subStep === 0 && (
                                  <>
                                    WE'RE A FULL-SERVICE <br /> CAREER &
                                    BUSINESS CONSULTANCY.
                                  </>
                                )}
                                {subStep === 1 && (
                                  <>
                                    DEVELOPING CAPACITY <br /> & BUILDING
                                    CHARACTER.
                                  </>
                                )}
                                {subStep === 2 && (
                                  <>
                                    STRATEGIES THAT <br /> DELIVER RESULTS.
                                  </>
                                )}
                                {subStep === 3 && (
                                  <>
                                    DIGITAL SKILLS <br /> & INNOVATION HUBS.
                                  </>
                                )}
                                {subStep === 4 && (
                                  <>
                                    YOUR SUCCESS <br /> IS OUR MISSION.
                                  </>
                                )}
                              </motion.h1>
                            ) : step === 4 ? (
                              <motion.h1
                                key={`platform-text-${subStep}`}
                                initial={{ opacity: 0, y: 15 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -15 }}
                                transition={{
                                  duration: 0.6,
                                  ease: [0.16, 1, 0.3, 1],
                                }}
                                className="text-[24px] md:text-[30px] lg:text-[40px] font-bold leading-[1.18] tracking-tight text-[#1a1a1a] max-w-full md:max-w-[380px] lg:max-w-[540px]"
                              >
                                {subStep === 0 && (
                                  <>
                                    DIGITAL LEARNING <br /> & COLLABORATIVE
                                    SPACES.
                                  </>
                                )}
                                {subStep === 1 && (
                                  <>
                                    CAREER ACCESS <br /> & INNOVATION FUNDING.
                                  </>
                                )}
                                {subStep === 2 && (
                                  <>
                                    REAL-WORLD SKILLS <br /> & BUSINESS GROWTH.
                                  </>
                                )}
                              </motion.h1>
                            ) : step === 7 ? (
                              <motion.h1
                                key="contact-heading"
                                initial={{ opacity: 0, y: 15 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -15 }}
                                transition={{
                                  duration: 0.6,
                                  ease: [0.16, 1, 0.3, 1],
                                }}
                                className="text-[28px] md:text-[34px] lg:text-[44px] font-bold leading-[1.12] tracking-tight text-[#1a1a1a]"
                              >
                                GET IN <br /> TOUCH
                              </motion.h1>
                            ) : step === 6 ? (
                              <motion.h1
                                key="values-heading"
                                initial={{ opacity: 0, y: 15 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -15 }}
                                transition={{
                                  duration: 0.6,
                                  ease: [0.16, 1, 0.3, 1],
                                }}
                                className="text-[28px] md:text-[34px] lg:text-[44px] font-bold leading-[1.12] tracking-tight text-[#1a1a1a]"
                              >
                                OUR <br /> CORE VALUES
                              </motion.h1>
                            ) : (
                              <motion.div
                                key={currentMember.id}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 20 }}
                                transition={{
                                  duration: 0.5,
                                  ease: [0.16, 1, 0.3, 1],
                                }}
                              >
                                <span className="text-[10px] font-bold tracking-widest text-[#003B46] block mb-2">
                                  {currentMember.role}
                                </span>
                                <h1 className="text-[28px] md:text-[34px] lg:text-[44px] font-black leading-[1.1] tracking-tight text-[#1a1a1a]">
                                  {currentMember.name}
                                </h1>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>

                        <div className="min-h-[60px] lg:min-h-[80px] mt-3 lg:mt-4">
                          <AnimatePresence mode="wait">
                            {step === 1 ? (
                              <>
                                <motion.p
                                  key="desc-0"
                                  initial={{ opacity: 0 }}
                                  animate={{ opacity: 1 }}
                                  exit={{ opacity: 0 }}
                                  className="text-xs text-[#5a5a5a] max-w-full md:max-w-[380px] leading-relaxed"
                                >
                                  We have grown to become one of Africa's
                                  leading consulting companies with
                                  specialization in Career and Business
                                  Education and Development.
                                </motion.p>
                                <motion.div
                                  initial={{ opacity: 0, y: 20 }}
                                  animate={{ opacity: 1, y: 0 }}
                                  transition={{ delay: 0.3, duration: 0.6 }}
                                  className="flex items-center gap-6 mt-5"
                                >
                                  {[
                                    { value: "500+", label: "Clients" },
                                    { value: "10+", label: "Years" },
                                    { value: "50+", label: "Programs" },
                                  ].map((stat) => (
                                    <div
                                      key={stat.label}
                                      className="flex flex-col"
                                    >
                                      <span className="text-[18px] md:text-[22px] font-black text-[#003B46] tracking-tight leading-none font-inter">
                                        {stat.value}
                                      </span>
                                      <span className="text-[8px] text-[#7a7a7a] font-medium font-inter tracking-wide mt-0.5">
                                        {stat.label}
                                      </span>
                                    </div>
                                  ))}
                                  <div className="w-[1px] h-8 bg-neutral-300" />
                                  <div className="flex -space-x-1.5">
                                    {["#003B46", "#D4A853", "#1a1a1a"].map(
                                      (c, i) => (
                                        <div
                                          key={i}
                                          className="w-5 h-5 rounded-full border-2 border-white shadow-sm"
                                          style={{ background: c }}
                                        />
                                      ),
                                    )}
                                  </div>
                                </motion.div>
                              </>
                            ) : step === 2 ? (
                              <motion.p
                                key={`desc-1-${subStep}`}
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="text-xs text-[#5a5a5a] max-w-full md:max-w-[380px] leading-relaxed"
                              >
                                {subStep === 0 &&
                                  "We have grown to become one of Africa's leading consulting companies with specialization in Career and Business Education and Development."}
                                {subStep === 1 &&
                                  "A transformational 30 Day work Readiness Program designed to help you develop the Capacity, Character and Competence needed to stand out and succeed."}
                                {subStep === 2 &&
                                  "We create and execute strategies, aligning with stakeholders to achieve objectives. Our innovative, capital-efficient model is field-tested and simply works."}
                                {subStep === 3 &&
                                  "From Dplearn to hackathons and VC investments, we build platforms that train, fund, and support the next generation of builders."}
                                {subStep === 4 &&
                                  "Whether you're navigating career choices, building a stronger team, or scaling your business — we help you find clarity. Scroll once more to explore our services."}
                              </motion.p>
                            ) : step === 4 ? (
                              <motion.p
                                key={`desc-platform-${subStep}`}
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="text-xs text-[#5a5a5a] max-w-full md:max-w-[380px] leading-relaxed"
                              >
                                {subStep === 0 &&
                                  "Platforms designed to train, connect, and empower the next generation of digital talent and creators across every sector."}
                                {subStep === 1 &&
                                  "From audio career guides to VC investment challenges — we build real pathways to opportunity, funding, and career success."}
                                {subStep === 2 &&
                                  "Hands-on training and productivity programs that drive measurable business growth, sales results, and market impact."}
                              </motion.p>
                            ) : step === 7 ? (
                              <motion.p
                                key="contact-desc"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="text-xs text-[#5a5a5a] max-w-full md:max-w-[380px] leading-relaxed"
                              >
                                Reach out via WhatsApp or email, or send us a
                                message directly.
                              </motion.p>
                            ) : step === 6 ? (
                              <motion.p
                                key="values-desc"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="text-xs text-[#5a5a5a] max-w-full md:max-w-[380px] leading-relaxed"
                              >
                                The principles that guide every decision, every
                                relationship, and every result we deliver.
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
                        <div className="h-12 mt-3 md:mt-5 lg:mt-10">
                          {step === 1 && (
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
                          {step === 2 && (
                            <div className="flex gap-2">
                              {[0, 1, 2].map((i) => (
                                <div
                                  key={i}
                                  className={`h-1 rounded-full transition-all duration-500 ${
                                    i === subStep
                                      ? "w-6 bg-[#003B46]"
                                      : "w-2 bg-[#1a1a1a]/20"
                                  }`}
                                />
                              ))}
                            </div>
                          )}
                          {step === 4 && (
                            <div className="flex gap-2">
                              {[0, 1, 2].map((i) => (
                                <div
                                  key={i}
                                  className={`h-1 rounded-full transition-all duration-500 ${
                                    i === subStep
                                      ? "w-6 bg-[#003B46]"
                                      : "w-2 bg-[#1a1a1a]/20"
                                  }`}
                                />
                              ))}
                            </div>
                          )}
                          {step === 5 && (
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
                                      idx === teamIndex
                                        ? "bg-[#003B46]"
                                        : "bg-neutral-400/30"
                                    }`}
                                  />
                                ))}
                              </div>
                            </motion.div>
                          )}
                          {step === 7 && (
                            <motion.div
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              className="flex items-center gap-4"
                            >
                              <button className="rounded-full bg-[#003B46] px-7 py-3.5 text-[10px] font-bold tracking-widest text-white transition-transform active:scale-95">
                                SEND MESSAGE
                              </button>
                              <button className="text-[10px] font-bold tracking-widest text-[#1a1a1a] hover:underline">
                                mail@leadpathgroup.com
                              </button>
                            </motion.div>
                          )}
                        </div>
                      </motion.div>

                      {/* Right Side Visual Engine Frame */}
                      <div
                        className={`relative transition-all duration-1000 ease-in-out ${
                          step === 1
                            ? "col-span-12 md:col-span-6 h-[40vh] md:h-full flex justify-center md:justify-end"
                            : step === 2
                              ? "col-span-12 h-[40vh] md:h-full flex justify-center scale-110 md:scale-115"
                              : step === 6 || step === 7
                                ? "col-span-12 md:col-span-6 h-[45vh] md:h-full flex justify-center md:justify-end"
                                : "col-span-12 md:col-span-6 h-[40vh] md:h-full flex justify-center"
                        }`}
                      >
                        {step === 5 ? (
                          <div className="md:absolute md:top-1/2 md:-translate-y-1/2 md:-right-24 lg:-right-48 w-[280px] md:w-[400px] lg:w-[640px] h-[280px] md:h-[400px] lg:h-[640px] flex items-center justify-center">
                            <div className="absolute inset-0 rounded-full border-2 border-dashed border-neutral-400/20" />
                            <div className="absolute w-[80%] h-[80%] rounded-full border border-dashed border-neutral-400/10" />
                            <div className="absolute inset-0 bg-gradient-to-tr from-[#003B46]/10 via-transparent to-transparent blur-[100px] rounded-full" />

                            <div className="absolute inset-0 pointer-events-none">
                              <AnimatePresence mode="popLayout">
                                <motion.div
                                  key={currentMember.id}
                                  initial={{
                                    opacity: 0,
                                    x: 180,
                                    y: -180,
                                    scale: 0.6,
                                  }}
                                  animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
                                  exit={{
                                    opacity: 0,
                                    x: -180,
                                    y: 180,
                                    scale: 0.6,
                                  }}
                                  transition={{
                                    duration: 0.8,
                                    ease: [0.16, 1, 0.3, 1],
                                  }}
                                  className="absolute top-8 left-8 md:top-12 md:left-12 w-48 h-48 md:w-52 md:h-52 lg:w-64 lg:h-64 rounded-3xl bg-gradient-to-br from-white to-neutral-200 border border-white p-2 shadow-[20px_20px_50px_rgba(0,0,0,0.06)] flex flex-col justify-between overflow-hidden pointer-events-auto"
                                >
                                  <div className="w-full flex-grow rounded-2xl bg-neutral-300/60 shadow-inner flex items-center justify-center relative overflow-hidden">
                                    <Image
                                      src={currentMember.imageUrl}
                                      alt={currentMember.name}
                                      fill
                                      className="object-cover"
                                      sizes="256px"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-tr from-[#003B46]/20 via-transparent to-transparent opacity-60 mix-blend-overlay" />
                                  </div>
                                  <div className="p-3 pt-4">
                                    <div className="text-[11px] font-black text-[#1a1a1a] tracking-tight">
                                      {currentMember.name}
                                    </div>
                                    <div className="text-[8px] font-mono tracking-wider text-[#7a7a7a] mt-0.5">
                                      {currentMember.role}
                                    </div>
                                  </div>
                                </motion.div>
                              </AnimatePresence>
                            </div>
                          </div>
                        ) : step === 7 ? (
                          /* Contact — WhatsApp card + Clean Form side by side */
                          <motion.div
                            key="contact-visual"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.6 }}
                            className="relative w-full h-full flex flex-col md:flex-row items-start md:items-center justify-start md:justify-center gap-4 md:gap-6 lg:gap-10 overflow-y-auto md:overflow-visible pb-8 md:pb-0"
                          >
                            <div className="hidden md:block absolute inset-0 bg-gradient-radial from-[#003B46]/10 via-transparent to-transparent blur-[120px]" />
                            <div className="hidden md:block absolute w-[400px] h-[400px] rounded-full border border-[#003B46]/8 animate-[spin_90s_linear_infinite]" />
                            <div className="hidden md:block absolute w-[280px] h-[280px] rounded-full border border-[#D4A853]/10 animate-[spin_60s_linear_infinite_reverse]" />

                            {/* Clean Form — no border, no background, no shadow */}
                            <div className="w-full md:w-[280px] lg:w-[340px] flex-shrink-0">
                              <div className="space-y-4">
                                <div className="grid grid-cols-2 gap-3">
                                  <div>
                                    <label className="text-[9px] font-mono tracking-[0.2em] text-[#7a7a7a] mb-1.5 block">
                                      FIRST NAME
                                    </label>
                                    <input
                                      type="text"
                                      placeholder="John"
                                      className="w-full h-10 px-0 text-sm text-[#1a1a1a] placeholder:text-neutral-400 bg-transparent border-b border-neutral-300 outline-none focus:border-[#003B46] transition-colors"
                                    />
                                  </div>
                                  <div>
                                    <label className="text-[9px] font-mono tracking-[0.2em] text-[#7a7a7a] mb-1.5 block">
                                      LAST NAME
                                    </label>
                                    <input
                                      type="text"
                                      placeholder="Doe"
                                      className="w-full h-10 px-0 text-sm text-[#1a1a1a] placeholder:text-neutral-400 bg-transparent border-b border-neutral-300 outline-none focus:border-[#003B46] transition-colors"
                                    />
                                  </div>
                                </div>
                                <div>
                                  <label className="text-[9px] font-mono tracking-[0.2em] text-[#7a7a7a] mb-1.5 block">
                                    EMAIL
                                  </label>
                                  <input
                                    type="email"
                                    placeholder="john@example.com"
                                    className="w-full h-10 px-0 text-sm text-[#1a1a1a] placeholder:text-neutral-400 bg-transparent border-b border-neutral-300 outline-none focus:border-[#003B46] transition-colors"
                                  />
                                </div>
                                <div>
                                  <label className="text-[9px] font-mono tracking-[0.2em] text-[#7a7a7a] mb-1.5 block">
                                    SUBJECT
                                  </label>
                                  <input
                                    type="text"
                                    placeholder="How can we help?"
                                    className="w-full h-10 px-0 text-sm text-[#1a1a1a] placeholder:text-neutral-400 bg-transparent border-b border-neutral-300 outline-none focus:border-[#003B46] transition-colors"
                                  />
                                </div>
                                <div>
                                  <label className="text-[9px] font-mono tracking-[0.2em] text-[#7a7a7a] mb-1.5 block">
                                    MESSAGE
                                  </label>
                                  <textarea
                                    placeholder="Tell us about your project..."
                                    rows={3}
                                    className="w-full px-0 pt-2 text-sm text-[#1a1a1a] placeholder:text-neutral-400 bg-transparent border-b border-neutral-300 outline-none focus:border-[#003B46] transition-colors resize-none"
                                  />
                                </div>
                                <button className="w-full h-11 rounded-xl bg-[#003B46] text-white text-[10px] font-bold tracking-[0.2em] transition-transform active:scale-95">
                                  SEND MESSAGE
                                </button>
                              </div>
                            </div>

                            {/* Floating decorative elements */}
                            <motion.div
                              animate={{ y: [-8, 8, -8], rotate: [0, 5, 0] }}
                              transition={{
                                duration: 6,
                                repeat: Infinity,
                                ease: "easeInOut",
                              }}
                              className="absolute -top-8 -right-4 w-14 h-14 rounded-2xl bg-gradient-to-br from-[#D4A853]/20 to-transparent border border-[#D4A853]/20 backdrop-blur-sm"
                            />
                            <motion.div
                              animate={{ y: [6, -6, 6], rotate: [0, -5, 0] }}
                              transition={{
                                duration: 5,
                                repeat: Infinity,
                                ease: "easeInOut",
                                delay: 1,
                              }}
                              className="absolute -bottom-4 -left-6 w-10 h-10 rounded-xl bg-gradient-to-br from-[#003B46]/15 to-transparent border border-[#003B46]/15 backdrop-blur-sm"
                            />
                          </motion.div>
                        ) : step === 6 ? (
                          /* Core Values — Luxury Fan Reveal */
                          <motion.div
                            key="values-visual"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.6 }}
                            className="relative w-full h-full flex items-center justify-center overflow-visible"
                          >
                            {/* Premium ambient glow */}
                            <div className="absolute inset-0 bg-gradient-radial from-[#003B46]/12 via-transparent to-transparent blur-[140px]" />
                            <div className="absolute w-[360px] h-[360px] rounded-full bg-amber-500/8 blur-[120px] -top-10 -right-10" />

                            {/* Decorative orbital rings */}
                            <div className="absolute w-[440px] h-[440px] rounded-full border border-[#003B46]/10 animate-[spin_80s_linear_infinite]" />
                            <div className="absolute w-[280px] h-[280px] rounded-full border border-amber-500/10 animate-[spin_50s_linear_infinite_reverse]" />

                            {/* Luxury dot particles */}
                            {[...Array(8)].map((_, i) => (
                              <motion.div
                                key={i}
                                className="absolute rounded-full"
                                style={{
                                  width: i % 2 === 0 ? 3 : 2,
                                  height: i % 2 === 0 ? 3 : 2,
                                  background: i < 4 ? "#003B46" : "#D4A853",
                                  left: `${8 + i * 11}%`,
                                  top: `${5 + (i % 4) * 25}%`,
                                  opacity: 0.25,
                                }}
                                animate={{
                                  y: [0, -16 - i * 3, 0],
                                  opacity: [0.15, 0.45, 0.15],
                                }}
                                transition={{
                                  duration: 5 + i * 0.6,
                                  repeat: Infinity,
                                  ease: "easeInOut",
                                  delay: i * 0.5,
                                }}
                              />
                            ))}

                            {/* Fan container */}
                            <div className="relative w-full max-w-[500px] h-[300px] md:h-[400px] lg:h-[560px]">
                              {CORE_VALUES.map((value, idx) => {
                                const fanOpen = [
                                  {
                                    x: 0,
                                    y: isMobile ? -140 : -170,
                                    rotate: -3,
                                  },
                                  {
                                    x: isMobile ? -130 : -180,
                                    y: isMobile ? 80 : 110,
                                    rotate: 9,
                                  },
                                  {
                                    x: isMobile ? 130 : 180,
                                    y: isMobile ? 80 : 110,
                                    rotate: -9,
                                  },
                                ];
                                const o = fanOpen[idx];
                                const PIE_LABELS = ["P", "I", "E"];
                                const PIE_COLORS = [
                                  "from-[#003B46] to-[#006674]",
                                  "from-[#D4A853] to-[#B8943F]",
                                  "from-[#1a1a1a] to-[#444]",
                                ];
                                return (
                                  <motion.div
                                    key={value.title}
                                    className="absolute w-[200px] md:w-[220px] lg:w-[270px] left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
                                    style={{ zIndex: 30 - idx }}
                                    initial={{
                                      x: 0,
                                      y: 0,
                                      rotate: (idx - 1) * 7,
                                      opacity: 0.5,
                                      scale: 0.92,
                                    }}
                                    animate={{
                                      x: o.x,
                                      y: o.y,
                                      rotate: o.rotate,
                                      opacity: 1,
                                      scale: 1,
                                    }}
                                    transition={{
                                      delay: idx * 0.3,
                                      type: "spring",
                                      stiffness: 45,
                                      damping: 12,
                                    }}
                                  >
                                    <motion.div
                                      className="rounded-[20px] bg-white/75 backdrop-blur-xl border border-white/90 p-5 shadow-[0_15px_45px_rgba(0,59,70,0.08)]"
                                      whileHover={{
                                        y: -6,
                                        boxShadow:
                                          "0 20px 55px rgba(0,59,70,0.12)",
                                      }}
                                    >
                                      {/* Pie emblem */}
                                      <div className="flex justify-center mb-4">
                                        <div
                                          className={`w-16 h-16 rounded-full bg-gradient-to-br ${PIE_COLORS[idx]} flex items-center justify-center shadow-lg ring-2 ring-white/60`}
                                        >
                                          <span className="text-white text-xl font-black tracking-tight">
                                            {PIE_LABELS[idx]}
                                          </span>
                                        </div>
                                      </div>

                                      <div className="text-center">
                                        <div className="flex items-center justify-center gap-2 mb-1">
                                          <span className="w-1.5 h-1.5 rounded-full bg-[#D4A853]" />
                                          <span className="text-[8px] font-mono tracking-[0.25em] text-[#D4A853] font-semibold">
                                            {value.tag}
                                          </span>
                                        </div>
                                        <h3 className="text-lg font-bold text-[#1a1a1a] tracking-tight">
                                          {value.title}
                                        </h3>
                                        <div className="w-8 h-[2px] bg-gradient-to-r from-[#D4A853] to-transparent mx-auto my-3 rounded-full" />
                                        <p className="text-[10px] text-[#5a5a5a] leading-relaxed px-1">
                                          {value.desc}
                                        </p>
                                        <button className="mt-4 text-[9px] font-bold tracking-[0.25em] text-[#003B46] group">
                                          <span className="group-hover:mr-1 transition-all">
                                            BOOK A CALL
                                          </span>
                                          <span className="inline-block ml-1 group-hover:ml-2 transition-all">
                                            →
                                          </span>
                                        </button>
                                      </div>
                                    </motion.div>
                                  </motion.div>
                                );
                              })}
                            </div>

                            {/* Bottom tag chips */}
                            <motion.div
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              transition={{ delay: 3.2, duration: 0.6 }}
                              className="absolute -bottom-12 flex gap-6"
                            >
                              {[
                                "Growth",
                                "Excellence",
                                "Transformation",
                                "Passion",
                              ].map((tag) => (
                                <motion.span
                                  key={tag}
                                  className="text-[9px] font-mono tracking-[0.3em] text-[#8a8a8a]/70"
                                  whileHover={{ color: "#D4A853", y: -2 }}
                                >
                                  {tag}
                                </motion.span>
                              ))}
                            </motion.div>
                          </motion.div>
                        ) : step === 4 ? (
                          /* Platforms Circular Card Display */
                          <motion.div
                            key="platform-visual"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.6 }}
                            className="relative w-full max-w-[550px] aspect-square flex items-center justify-center scale-[0.85] md:scale-100 mt-[-50px] md:mt-0"
                          >
                            {/* Central Core Glow */}
                            <div className="absolute inset-0 bg-gradient-to-tr from-[#003B46]/15 via-transparent to-transparent blur-[100px] rounded-full" />

                            {/* Orbiting connection rings */}
                            <div className="absolute w-[320px] h-[320px] rounded-full border border-dashed border-neutral-400/20 animate-[spin_80s_linear_infinite]" />
                            <div className="absolute w-[220px] h-[220px] rounded-full border border-dashed border-neutral-400/10 animate-[spin_60s_linear_infinite_reverse]" />

                            {/* Floating Cards */}
                            <AnimatePresence mode="popLayout">
                              {currentPlatformGroup.map((item, idx) => {
                                const isSingle =
                                  currentPlatformGroup.length === 1;
                                const angle = isSingle ? 0 : idx * 120 - 90;
                                const radius = isSingle
                                  ? 0
                                  : isMobile
                                    ? 110
                                    : 180;
                                const cardScale = isSingle
                                  ? isMobile
                                    ? 1
                                    : 1.3
                                  : isMobile
                                    ? 0.75
                                    : 1;
                                const x = isSingle
                                  ? 0
                                  : Math.cos((angle * Math.PI) / 180) * radius;
                                const y = isSingle
                                  ? 0
                                  : Math.sin((angle * Math.PI) / 180) * radius;

                                return (
                                  <motion.div
                                    key={`${subStep}-${idx}`}
                                    initial={{
                                      opacity: 0,
                                      scale: 0.4,
                                      x: x * 1.5,
                                      y: y * 1.5,
                                    }}
                                    animate={{
                                      opacity: 1,
                                      scale: cardScale,
                                      x,
                                      y,
                                      rotate: isSingle ? 0 : idx * 8 - 8,
                                    }}
                                    exit={{
                                      opacity: 0,
                                      scale: 0.4,
                                      x: x * 0.5,
                                      y: y * 0.5,
                                    }}
                                    transition={{
                                      type: "spring",
                                      stiffness: 70,
                                      damping: 14,
                                      delay: idx * 0.08,
                                    }}
                                    className="absolute w-48 h-56 rounded-3xl bg-gradient-to-br from-white to-neutral-100 border border-white p-2 shadow-[15px_15px_40px_rgba(0,0,0,0.06)] flex flex-col justify-between overflow-hidden"
                                  >
                                    <div className="w-full h-28 rounded-2xl bg-neutral-300/50 shadow-inner flex items-center justify-center relative overflow-hidden">
                                      <span className="text-lg font-black text-neutral-400/60 font-mono">
                                        {item.icon}
                                      </span>
                                      <div className="absolute inset-0 bg-gradient-to-tr from-[#003B46]/15 via-transparent to-transparent opacity-50 mix-blend-overlay" />
                                    </div>
                                    <div className="p-3 pt-3">
                                      <div className="text-[11px] font-black text-[#1a1a1a] tracking-tight leading-tight">
                                        {item.title}
                                      </div>
                                      <div className="text-[7px] font-mono tracking-wider text-[#7a7a7a] mt-1 leading-relaxed line-clamp-2">
                                        {item.desc}
                                      </div>
                                    </div>
                                  </motion.div>
                                );
                              })}
                            </AnimatePresence>
                          </motion.div>
                        ) : (
                          /* Standard / Multi-Stage Interactive Canvas */
                          <motion.div
                            layoutId="meshSphere"
                            animate={{
                              // Core system container shifts right and up together during Step 2.2+
                              y:
                                step === 2 && subStep === 2
                                  ? -90
                                  : step === 2 && subStep === 3
                                    ? 160
                                    : step === 2 && subStep === 4
                                      ? -40
                                      : 0,
                              x: step === 2 && subStep === 2 ? 140 : 0,
                              scale:
                                step === 2 && subStep === 4
                                  ? 1.4
                                  : step === 2
                                    ? 1.15
                                    : 1,
                              rotate: step === 2 && subStep === 4 ? 45 : 0,
                            }}
                            transition={{
                              type: "spring",
                              stiffness: 70,
                              damping: 20,
                            }}
                            className="relative w-full max-w-[500px] aspect-square flex items-center justify-center scale-125 md:scale-100 mt-[-50px] md:mt-0"
                          >
                            {/* Ambient Core Glow */}
                            <div className="absolute inset-0 bg-gradient-to-tr from-[#003B46]/20 via-transparent to-transparent blur-[90px] rounded-full" />

                            {/* Step 1 Floating Accents */}
                            <AnimatePresence>
                              {step === 1 && (
                                <>
                                  <motion.div
                                    initial={{
                                      opacity: 0,
                                      scale: 0,
                                      x: -60,
                                      y: -80,
                                    }}
                                    animate={{
                                      opacity: 1,
                                      scale: 1,
                                      x: -60,
                                      y: -80,
                                    }}
                                    exit={{ opacity: 0, scale: 0 }}
                                    transition={{
                                      delay: 0.4,
                                      type: "spring",
                                      stiffness: 80,
                                      damping: 14,
                                    }}
                                    className="absolute w-24 h-24 rounded-2xl bg-white/80 backdrop-blur-md border border-white/90 shadow-lg flex flex-col items-center justify-center p-2"
                                  >
                                    <span className="text-[18px] font-black text-[#003B46] leading-none">
                                      500+
                                    </span>
                                    <span className="text-[6px] text-[#7a7a7a] font-mono tracking-wider mt-0.5">
                                      CLIENTS
                                    </span>
                                  </motion.div>
                                  <motion.div
                                    initial={{
                                      opacity: 0,
                                      scale: 0,
                                      x: 70,
                                      y: -40,
                                    }}
                                    animate={{
                                      opacity: 1,
                                      scale: 1,
                                      x: 70,
                                      y: -40,
                                    }}
                                    exit={{ opacity: 0, scale: 0 }}
                                    transition={{
                                      delay: 0.6,
                                      type: "spring",
                                      stiffness: 80,
                                      damping: 14,
                                    }}
                                    className="absolute w-20 h-20 rounded-full bg-gradient-to-br from-amber-300/80 to-amber-500/80 backdrop-blur-md border border-white/60 shadow-lg flex flex-col items-center justify-center"
                                  >
                                    <span className="text-[7px] font-black text-white tracking-tight leading-tight text-center px-1 font-inter">
                                      10+ YEARS
                                    </span>
                                  </motion.div>
                                  <motion.div
                                    initial={{
                                      opacity: 0,
                                      scale: 0,
                                      x: -30,
                                      y: 90,
                                    }}
                                    animate={{
                                      opacity: 1,
                                      scale: 1,
                                      x: -30,
                                      y: 90,
                                    }}
                                    exit={{ opacity: 0, scale: 0 }}
                                    transition={{
                                      delay: 0.8,
                                      type: "spring",
                                      stiffness: 80,
                                      damping: 14,
                                    }}
                                    className="absolute w-16 h-16 rounded-xl bg-white/80 backdrop-blur-md border border-white/90 shadow-lg flex items-center justify-center"
                                  >
                                    <span className="text-[8px] font-black text-[#1a1a1a] text-center leading-tight font-inter">
                                      #1 IN <br /> AFRICA
                                    </span>
                                  </motion.div>
                                </>
                              )}
                            </AnimatePresence>

                            {/* Primary Particle Mesh Ring Base (Core A) */}
                            <motion.div
                              animate={{
                                opacity: step === 2 && subStep === 4 ? 0.15 : 1,
                                x: step === 2 && subStep === 2 ? -120 : 0,
                              }}
                              transition={{
                                type: "spring",
                                stiffness: 80,
                                damping: 18,
                              }}
                              className="w-full h-full rounded-full border border-dashed border-neutral-400/30 flex items-center justify-center animate-[spin_120s_linear_infinite]"
                            >
                              <div className="w-[85%] h-[85%] rounded-full bg-gradient-to-b from-neutral-200 to-neutral-300 shadow-inner flex items-center justify-center">
                                <span className="text-[10px] tracking-widest text-neutral-400 font-mono">
                                  LeadPath Group
                                </span>
                              </div>
                            </motion.div>

                            {/* Stage 2.1+ Float In & Translation Shifts (Core B) */}
                            <AnimatePresence>
                              {step === 2 && subStep >= 1 && (
                                <motion.div
                                  initial={{
                                    opacity: 0,
                                    x: 400,
                                    y: -300,
                                    scale: 0.2,
                                  }}
                                  animate={{
                                    opacity: 1,
                                    // Complements Core A by creating an offset layout link when shifted top-right
                                    x: subStep === 2 ? 120 : 0,
                                    y:
                                      subStep === 2
                                        ? -60
                                        : subStep === 4
                                          ? -80
                                          : 0,
                                    scale: subStep === 4 ? 0.8 : 1,
                                  }}
                                  exit={{ opacity: 0, x: 300, y: -200 }}
                                  transition={{
                                    type: "spring",
                                    stiffness: 60,
                                    damping: 16,
                                  }}
                                  className="absolute w-48 h-48 rounded-full bg-gradient-to-tr from-[#003B46] to-[#005B66] shadow-xl flex flex-col items-center justify-center p-4 border border-white/40"
                                >
                                  <div className="absolute inset-0 rounded-full bg-white/10 blur-sm animate-pulse" />
                                  <span className="text-[9px] font-mono font-bold text-white tracking-widest relative z-10">
                                    P.I.E
                                  </span>
                                </motion.div>
                              )}
                            </AnimatePresence>

                            {/* High Premium Telemetry Grid Panel */}
                            <AnimatePresence>
                              {step === 2 && subStep === 1 && (
                                <motion.div
                                  initial={{
                                    opacity: 0,
                                    backdropFilter: "blur(0px)",
                                    x: 100,
                                    y: -50,
                                  }}
                                  animate={{
                                    opacity: 1,
                                    backdropFilter: "blur(12px)",
                                    x: 0,
                                    y: -50,
                                  }}
                                  exit={{ opacity: 0, x: -50 }}
                                  className="hidden md:block absolute -right-16 top-10 p-6 rounded-2xl bg-white/40 border border-white/60 shadow-lg max-w-[200px] font-mono z-20"
                                >
                                  <div className="text-[9px] text-[#003B46] font-bold mb-1">
                                    ● A PLACE
                                  </div>
                                  <div className="text-[11px] text-[#1a1a1a] font-bold tracking-tight">
                                    THAT HELPS YOU GROW
                                  </div>
                                  <div className="w-full h-[1px] bg-neutral-300 my-2" />
                                  <p className="text-[8px] text-[#6a6a6a] leading-normal">
                                    We give you the right strategies, skills,
                                    and support you need to achieve well-gounded
                                    growth and excellence.
                                  </p>
                                </motion.div>
                              )}
                            </AnimatePresence>

                            {/* Premium Background Interaction Matrix */}
                            <AnimatePresence>
                              {step === 2 && subStep === 4 && (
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
                                      animate={{ scale: 1, opacity: 0.55 }}
                                      transition={{
                                        delay: idx * 0.02,
                                        type: "spring",
                                        stiffness: 100,
                                      }}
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

                {/* Layout Section 2: Horizontal Services Slider */}
                <AnimatePresence>
                  {step === 3 && (
                    <motion.div
                      initial={{ opacity: 0, y: 120 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 120 }}
                      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute inset-0 w-full flex flex-col justify-between h-full pt-4"
                    >
                      <div className="flex flex-col md:flex-row md:items-end justify-between mb-6 lg:mb-8 gap-3 md:gap-4">
                        <div>
                          <span className="text-[11px] font-mono tracking-widest text-[#8a8a8a] block mb-2">
                            02 / 05
                          </span>
                          <h2 className="text-2xl md:text-2xl lg:text-3xl font-bold tracking-tight text-[#1a1a1a]">
                            WHAT WE OFFER
                          </h2>
                        </div>
                        <p className="text-xs text-[#5a5a5a] max-w-full md:max-w-[320px] md:text-right leading-relaxed md:mr-12">
                          We help you grow your career, team, and business with
                          proven consulting services.
                        </p>
                        <div className="flex gap-1.5 md:pb-0 lg:pb-2">
                          {[0, 1, 2, 3, 4].map((i) => (
                            <div
                              key={i}
                              className={`w-1.5 h-1.5 rounded-full transition-all duration-500 ${
                                i === subStep
                                  ? "bg-[#1a1a1a]"
                                  : "bg-[#1a1a1a]/20"
                              }`}
                            />
                          ))}
                        </div>
                      </div>

                      {/* Card Row — 1 per view on mobile, 3 per view on desktop, slides horizontally */}
                      <div className="relative w-full flex-grow overflow-hidden min-h-[360px] md:min-h-[400px] lg:min-h-[520px]">
                        <motion.div
                          animate={{
                            x: subStep === 0 ? "0%" : `-${subStep * 20}%`,
                          }}
                          transition={{
                            duration: 0.5,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                          className="flex h-full w-[500%] md:w-[250%] lg:w-[166.666%]"
                        >
                          {OFFERING_CARDS.slice(0, 5).map((card, i) => (
                            <motion.div
                              key={card.title}
                              initial={{ opacity: 0, y: 40 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{
                                delay: i * 0.08,
                                duration: 0.6,
                                ease: [0.16, 1, 0.3, 1],
                              }}
                              className="flex-shrink-0 h-full px-3"
                              style={{ width: `${100 / 5}%` }}
                            >
                              <ServiceCard
                                title={card.title}
                                desc={card.desc}
                                iconType={card.iconType}
                                delay={0}
                              />
                            </motion.div>
                          ))}
                        </motion.div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </main>

              {/* 3. Sticky Bottom Footer */}
              {step === 7 && (
                <footer className="flex flex-col md:flex-row items-center justify-between gap-3 md:gap-2 lg:gap-0 z-20 pt-4 border-t border-neutral-300/40 max-w-[1440px] w-full mx-auto">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 relative">
                      <Image
                        src="/logo.png"
                        alt="Leadpath"
                        fill
                        className="object-contain"
                        sizes="24px"
                      />
                    </div>
                    <span className="text-[10px] font-bold tracking-[0.2em] text-[#5a5a5a]">
                      LEADPATH
                    </span>
                  </div>
                  <div className="flex items-center gap-6 text-[9px] tracking-widest text-[#7a7a7a]">
                    <span>hello@leadpathgroup.com</span>
                    <span>+234 800 LEADPATH</span>
                    <span>Lagos, Nigeria</span>
                  </div>
                  <span className="text-[8px] text-[#9a9a9a]">
                    &copy; 2026 Leadpath Group
                  </span>
                </footer>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      {!introComplete && (
        <IntroAnimation onComplete={() => setIntroComplete(true)} />
      )}
    </div>
  );
}

// Sub-component stays pristine
function ServiceCard({
  title,
  desc,
  iconType,
  delay,
}: {
  title: string;
  desc: string;
  iconType: string;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -6 }}
      className="flex flex-col justify-between rounded-[24px] bg-[#ededed] p-4 md:p-6 lg:p-10 border border-white/60 shadow-[4px_4px_25px_rgba(0,0,0,0.015)]"
    >
      <div className="h-24 md:h-28 lg:h-40 w-full flex items-center justify-center relative mb-6">
        <div className="absolute w-24 h-24 bg-gradient-to-b from-white/40 to-transparent blur-md rounded-full" />
        <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-white to-neutral-300 shadow-[inset_-2px_-2px_6px_rgba(0,0,0,0.1),4px_4px_12px_rgba(0,0,0,0.08)] flex items-center justify-center border border-white">
          <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-500">
            {iconType}
          </span>
        </div>
      </div>
      <div>
        <h3 className="text-base font-bold text-[#1a1a1a] mb-3 tracking-tight">
          {title}
        </h3>
        <p className="text-xs leading-relaxed text-[#6a6a6a]">{desc}</p>
      </div>
    </motion.div>
  );
}
