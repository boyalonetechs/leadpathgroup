"use client";

import React, { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Nav() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <div className="relative z-20 w-full max-w-7xl mx-auto px-4 pt-6 bg-transparent">
        <nav className="flex items-center justify-between w-full bg-transparent">
          <div className="liquid-glass-nav flex items-center gap-2 px-5 py-2 rounded-4xl">
            <div className="w-5 h-5 border-2 border-gray-800/80 rounded-2xl" />
            <span className="text-gray-800 font-bold text-lg tracking-tight font-unbounded">
              Leadpath
            </span>
          </div>

          <div className="hidden md:flex liquid-glass-nav items-center gap-8 px-8 py-3 rounded-4xl">
            {[
              { label: "Explore", href: "#" },
              { label: "Experiences", href: "#" },
              { label: "Technology", href: "#" },
              { label: "About Us", href: "/about" },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-gray-700 text-sm font-semibold hover:text-gray-900 transition-colors font-inter"
              >
                {item.label}
              </a>
            ))}
          </div>

          <button className="hidden md:block liquid-glass-nav px-6 py-3 rounded-4xl text-gray-800 text-sm font-semibold hover:bg-white/30 transition-all font-inter">
            Get Started
          </button>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden liquid-glass-nav p-3 rounded-4xl text-gray-800"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </nav>
      </div>

      {isOpen && (
        <div className="md:hidden fixed inset-0 z-50 bg-[#b8c9d4]/95 backdrop-blur-xl">
          <div className="flex flex-col items-center justify-center h-full gap-8 px-6">
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-6 right-6 liquid-glass-nav p-3 rounded-4xl text-gray-800"
              aria-label="Close menu"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="liquid-glass-nav px-8 py-3 rounded-4xl mb-4">
              <span className="text-gray-800 font-bold text-lg tracking-tight font-unbounded">
                Leadpath
              </span>
            </div>

            {[
              { label: "Explore", href: "#" },
              { label: "Experiences", href: "#" },
              { label: "Technology", href: "#" },
              { label: "About Us", href: "/about" },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-gray-800 text-xl font-semibold font-inter hover:text-gray-900 transition-colors"
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </a>
            ))}

            <button
              className="liquid-glass-nav px-8 py-4 rounded-4xl text-gray-800 text-base font-semibold hover:bg-white/30 transition-all font-inter mt-2"
              onClick={() => setIsOpen(false)}
            >
              Get Started
            </button>
          </div>
        </div>
      )}
    </>
  );
}
