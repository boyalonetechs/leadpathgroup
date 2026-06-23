"use client";

import React from "react";

const teamMembers = [
  {
    name: "Lucas Alax",
    role: "CEO & Founder",
    image: "L",
  },
  {
    name: "Emma Watson",
    role: "UI/UX Designer",
    image: "E",
  },
  {
    name: "Raj Patel",
    role: "Full Stack Dev",
    image: "R",
  },
  {
    name: "Sophia Rose",
    role: "Product Manager",
    image: "S",
  },
];

export default function Team() {
  return (
    <section className="w-full bg-white py-20 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 font-inter">
            Meet Our Team
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto font-inter">
            Join our community of experts dedicated to your growth and success.
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member, index) => (
            <div
              key={index}
              className="group bg-gray-50 rounded-2xl p-6 hover:shadow-lg transition-all duration-300"
            >
              {/* Avatar */}
              <div className="w-20 h-20 bg-gray-900 rounded-full flex items-center justify-center mb-6 mx-auto group-hover:scale-110 transition-transform">
                <span className="text-white text-2xl font-bold font-inter">
                  {member.image}
                </span>
              </div>

              {/* Name */}
              <h3 className="text-xl font-bold text-gray-900 text-center mb-2 font-inter">
                {member.name}
              </h3>

              {/* Role */}
              <p className="text-gray-600 text-center font-inter">{member.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
