"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";

interface MarqueeItem {
  title: string;
  description: string;
  image: string;
}

const gridCards = [
  {
    image: "/2.png",
    label: "about us",
    title: "Branding 36",
    description:
      "We create and execute strategies, aligning with stakeholders to achieve objectives. Honed at hundreds of technology companies, our innovative, capital-efficient model is field-tested and, quite simply, works.",
    href: "/contact",
  },
  {
    image: "/2.png",
    label: "our mission",
    title: "Vision 24",
    description:
      "We create and execute strategies, aligning with stakeholders to achieve objectives. Honed at hundreds of technology companies, our innovative, capital-efficient model is field-tested and, quite simply, works.",
    href: "/contact",
  },
];

const marqueeItems: MarqueeItem[] = [
  {
    title: "LeadPath Talent Factory",
    description:
      "A transformational 30 Day work Readiness Program Designed to help you develop the Capacity, Character and Competence needed to stand out, get noticed, and succeed in today's workplace.",
    image: "/2.png",
  },
  {
    title: "Dplearn",
    description: "Our learning platform for structured digital and tech training.",
    image: "/2.png",
  },
  {
    title: "Co Working Space",
    description:
      "A focused environment for creators, founders, and professionals to build and collaborate.",
    image: "/2.png",
  },
  {
    title: "Dreamjob9ja",
    description:
      "Your gateway to real job opportunities, career training, and employability.",
    image: "/2.png",
  },
  {
    title: "Dreamjob Made Easy",
    description:
      "An audio guide that shows you how to land your dream job with practical, proven strategies.",
    image: "/2.png",
  },
  {
    title: "Hackathon & VC Investments",
    description:
      "We host innovation challenges that fund and support the next generation of builders.",
    image: "/2.png",
  },
  {
    title: "In-Person Training",
    description:
      "Learn in-demand digital skills through physical and online programs built for real-world.",
    image: "/2.png",
  },
  {
    title: "Aba Productivity Program (App)",
    description:
      "We help businesses grow through content creation, social media marketing, and paid ads that drive real sales.",
    image: "/2.png",
  },
];

function MiniCard({ item }: { item: MarqueeItem }) {
  return (
    <div className="relative h-[260px] w-[240px] flex-shrink-0 overflow-hidden rounded-2xl">
      <Image
        src={item.image}
        alt={item.title}
        fill
        className="object-cover object-center"
        quality={100}
      />
      <div className="relative z-10 flex h-full w-full items-end justify-end px-4 pb-5">
        <div className="max-w-[190px] text-right">
          <h3 className="text-base font-bold text-black leading-tight">
            {item.title}
          </h3>
          <p className="mt-1 text-[10px] leading-relaxed text-black/70">
            {item.description}
          </p>
          <Link
            href="#"
            className="mt-2.5 inline-block bg-black px-3.5 py-1.5 text-[8px] font-semibold uppercase tracking-wider text-gray-200 transition-colors hover:bg-gray-900"
          >
            Learn more
          </Link>
        </div>
      </div>
    </div>
  );
}

function MarqueePair({ pair }: { pair: MarqueeItem[] }) {
  return (
    <div className="flex flex-shrink-0 gap-4">
      {pair.map((item, i) => (
        <MiniCard key={i} item={item} />
      ))}
    </div>
  );
}

export default function About() {
  const pairedItems: MarqueeItem[][] = [];
  for (let i = 0; i < marqueeItems.length; i += 2) {
    pairedItems.push(marqueeItems.slice(i, i + 2));
  }

  return (
    <>
      {/* 2-column grid */}
      <section className="w-full px-4 py-20 md:px-8">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 md:grid-cols-2">
          {gridCards.map((card, i) => (
            <div
              key={i}
              className="relative min-h-[400px] w-full overflow-hidden rounded-2xl"
            >
              <Image
                src={card.image}
                alt={card.label}
                fill
                className="object-cover object-center"
                quality={100}
              />
              {card.label === "our mission" && (
                <div className="absolute inset-0 md:hidden bg-white/10 backdrop-blur-sm z-[5]" />
              )}
              <div className="relative z-10 flex min-h-[400px] w-full items-end justify-end px-6 pb-8">
                <div className="max-w-xs text-right">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-black/70">
                    {card.label}
                  </span>
                  <h2 className="mt-2 text-2xl font-bold text-black md:text-3xl">
                    {card.title}
                  </h2>
                  <p className="mt-2 text-xs leading-relaxed text-black/70">
                    {card.description}
                  </p>
                  <Link
                    href={card.href}
                    className="mt-4 inline-block bg-black px-5 py-2 text-[10px] font-semibold uppercase tracking-wider text-gray-200 transition-colors hover:bg-gray-900"
                  >
                    read more
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Marquee — paired, infinite */}
      <section className="w-full overflow-hidden pb-20">
        <div className="flex gap-6 marquee-paired">
          {[...pairedItems, ...pairedItems].map((pair, i) => (
            <MarqueePair key={i} pair={pair} />
          ))}
        </div>

        <style>{`
          .marquee-paired {
            animation: scroll-left 30s linear infinite;
          }
          @keyframes scroll-left {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
        `}</style>
      </section>
    </>
  );
}
