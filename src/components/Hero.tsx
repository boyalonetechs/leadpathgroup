"use client";

import React from "react";
import { Star, Lightbulb, Headset, ChevronRight } from "lucide-react";
import Image from "next/image";
import Nav from "./Nav";

// ─── Data for bottom cards ───────────────────────────────────────
const bottomCards = [
  {
    id: 1,
    icon: <Lightbulb className="w-5 h-5 text-gray-400" />,
    title: "Empowering Businesses With Next-Generation VR Technology.",
    action: "Learn More",
    hasAction: true,
  },
  {
    id: 2,
    icon: null,
    title: "Discover Advanced VR Innovation",
    subtitle:
      "Step Into Immersive Virtual Worlds And Experience Next-Generation Innovation Through Cutting-Edge VR",
    hasAction: false,
    isCenter: true,
  },
  {
    id: 3,
    icon: null,
    rating: 4.9,
    reviews: 750,
    avatars: ["avatar1", "avatar2", "avatar3"],
    subtitle:
      "The perfect VR team to build immersive worlds you can truly experience.",
    hasAction: false,
  },
];

export default function MetaLeafPage() {
  return (
    <main className="relative min-h-screen w-full overflow-hidden bg-[#b8c9d4] rounded-4xl">
      {/* ─── Global Styles for precise shapes ─────────────────── */}
      <style>{`
        .font-inter {
          font-family: "Inter", sans-serif;
        }

        .liquid-glass-nav {
          background: linear-gradient(
            135deg,
            rgba(255, 255, 255, 0.28) 0%,
            rgba(255, 255, 255, 0.08) 100%
          );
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

        .hero-gradient {
          background: linear-gradient(to bottom, transparent 0%, rgba(165, 184, 197, 0.4) 100%);
        }
      `}</style>

      {/* ═══════════════════════════════════════════════════════════
          HERO SECTION
          ═══════════════════════════════════════════════════════════ */}
      <section className="relative w-full h-[100vh] min-h-[560px] ">
        {/* Background Image Layer */}
        <div className="absolute translate-y-20 inset-0 z-0 mx-5">
          <Image
            src="/leadpath.png"
            alt="VR Headset Hero"
            fill
            className="object-cover object-center"
            priority
            quality={100}
          />
          {/* Gradient overlay for text readability */}
          <div className="absolute inset-0 hero-gradient" />
        </div>

        <Nav />

        {/* ─── Hero Content ─── */}
        <div className="relative z-10 flex flex-col items-center justify-center h-full px-4 -mt-16">
          {/* Large overlapping text */}
          <div className="relative w-full max-w-6xl mx-auto">
            {/* "FUTURE" - top left */}
            <h1 className="text-hero text-[clamp(3rem,8vw,7.5rem)] font-black text-white tracking-tight leading-none font-inter absolute top-0 left-0 md:left-4">
              FUTURE
            </h1>

            {/* "VISION" - bottom right */}
            <h1 className="text-hero text-[clamp(3rem,8vw,7.5rem)] font-black text-white tracking-tight leading-none font-inter absolute bottom-0 right-0 md:right-4">
              VISION
            </h1>
          </div>

          {/* ─── Floating Info Cards ─── */}
          {/* Left Card: Prism VR */}
          <div className="absolute left-4 md:left-12 bottom-32 -translate-y-60 md:bottom-40 z-20">
            <div className="glass-card rounded-2xl p-5 flex items-center gap-5 max-w-[380px]">
              <div className="w-24 h-24 bg-white/30 rounded-xl flex items-center justify-center flex-shrink-0 shadow-sm">
                <Headset className="w-12 h-12 text-gray-700" />
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="text-[12px] text-gray-800 uppercase tracking-wider font-bold font-inter">
                  Prism VR
                </span>
                <span className="text-[12px] text-gray-800 uppercase tracking-wider font-bold font-inter">
                  Headset
                </span>
                <span className="text-[12px] text-gray-800 uppercase tracking-wider font-bold font-inter">
                  Concept
                </span>
              </div>
            </div>
            {/* Connecting dot */}
            <div className="absolute -right-2 top-1/2 w-3 h-3 bg-white rounded-full connect-dot -translate-y-1/2" />
          </div>

          {/* Right Card: Ultramodern */}
          <div className="absolute right-4 md:right-16 top-28 translate-y-70 md:top-32 z-20">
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
            {/* Connecting dot */}
            <div className="absolute -left-2 top-1/2 w-3 h-3 bg-white rounded-full connect-dot -translate-y-1/2" />
          </div>

          {/* ─── Buy Now Button (Floating Pill) ─── */}
        </div>
        {/* Floating Call to Action Pill */}
        <div className="absolute bottom-[230px] left-1/2 z-40 -translate-x-1/2 transform"></div>

        {/* Lower Polygon Three-Card Grid Layout using clip-path */}
        <div className="relative hiddenn z-30 grid h-[260px] w-full grid-cols-12 gap-0 bg-transparent px-2 pb-2">
          {/* Left Polygon Card */}
          <div
            className="col-span-4 bg-white/95 px-8 pt-10 pb-6 shadow-inner flex flex-col justify-between"
            style={{ clipPath: "polygon(0 0, 88% 0, 100% 100%, 0 100%)" }}
          >
            <div className="flex gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-full border border-neutral-200 bg-transparent">
                <span className="text-xs">🕶️</span>
              </div>
              <div className="flex h-8 w-8 items-center justify-center rounded-full border border-neutral-200 bg-transparent">
                <span className="text-xs">💡</span>
              </div>
            </div>
            <div>
              <p className="max-w-[240px] text-[15px] font-semibold tracking-tight text-neutral-900">
                Empowering Businesses With Next-Generation VR Technology.
              </p>
              <a
                href="#"
                className="mt-4 inline-block text-xs font-bold underline text-neutral-900"
              >
                Learn More
              </a>
            </div>
          </div>

          {/* Center Trapezoid Polygon Card */}
          <div
            className="col-span-4 bg-white/80 px-10 pt-10 pb-6 text-center backdrop-blur-md flex flex-col justify-between items-center"
            style={{ clipPath: "polygon(8% 0, 92% 0, 100% 100%, 0 100%)" }}
          >
            <div className="max-w-[280px]">
              <h3 className="text-xl font-medium tracking-tight text-neutral-900">
                Discover Advanced VR Innovation
              </h3>
              <p className="mt-3 text-[10px] leading-relaxed text-neutral-500">
                Step Into Immersive Virtual Worlds And Experience
                Next-Generation Innovation Through Cutting-Edge VR
              </p>
            </div>
            <div className="h-1 w-12 bg-neutral-300 rounded-full" />
          </div>

          {/* Right Polygon Card */}
          <div
            className="col-span-4 bg-white/95 px-10 pt-10 pb-6 flex flex-col justify-between"
            style={{ clipPath: "polygon(12% 0, 100% 0, 100% 100%, 0 100%)" }}
          >
            <div className="flex items-center gap-1">
              <span className="text-yellow-400 text-sm">★</span>
              <span className="text-lg font-bold text-neutral-900">4.9</span>
            </div>
            <div>
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2 overflow-hidden">
                  {/* Miniature Avatars */}
                  <div className="inline-block h-7 w-7 rounded-full bg-neutral-300 ring-2 ring-white" />
                  <div className="inline-block h-7 w-7 rounded-full bg-neutral-400 ring-2 ring-white" />
                  <div className="inline-block h-7 w-7 rounded-full bg-neutral-500 ring-2 ring-white" />
                </div>
                <div className="text-lg font-extrabold tracking-tight text-neutral-900">
                  750+{" "}
                  <span className="text-[10px] font-normal text-neutral-400 tracking-normal ml-0.5">
                    Reviews
                  </span>
                </div>
              </div>
              <p className="mt-2 max-w-[220px] text-[10px] leading-relaxed text-neutral-500">
                The perfect VR team to build immersive worlds you can truly
                experience.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
