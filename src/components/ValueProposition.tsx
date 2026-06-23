"use client";

import React from "react";
import { CheckCircle, DollarSign, Clock } from "lucide-react";

const features = [
  {
    icon: <CheckCircle className="w-6 h-6" />,
    title: "Actionable Strategies",
    description: "We provide clear, practical strategies you can implement immediately.",
  },
  {
    icon: <CheckCircle className="w-6 h-6" />,
    title: "Confidential Partnership",
    description: "Your information is safe with us. We value trust and privacy.",
  },
];

export default function ValueProposition() {
  return (
    <section className="w-full bg-gray-50 py-20 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Main Value Proposition */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 font-inter">
            Your Growth, Our Strategy
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed font-inter">
            We're dedicated to helping you grow — in your career, your team, and your business. Whether you're seeking clarity in your professional path, stronger performance from your people, or strategies to scale your organization, we work with you every step of the way. We listen, strategize, and create actionable plans that lead to real transformation and lasting success.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 hover:shadow-lg transition-all duration-300"
            >
              <div className="w-14 h-14 bg-gray-900 rounded-xl flex items-center justify-center mb-6">
                <div className="text-white">{feature.icon}</div>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3 font-inter">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed font-inter">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <button className="bg-gray-900 text-white px-8 py-4 rounded-full font-semibold hover:bg-gray-800 transition-all duration-300 font-inter">
            Start Here
          </button>
        </div>

        {/* Additional Value Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-16">
          {/* Anything You Need */}
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center">
                <Clock className="w-6 h-6 text-gray-900" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 font-inter">
                Anything You Need
              </h3>
            </div>
            <p className="text-gray-600 leading-relaxed font-inter">
              Whatever you're facing, we've got you. Together, we'll find the way forward.
            </p>
          </div>

          {/* Friendly Price Package */}
          <div className="bg-gray-900 rounded-2xl p-8 shadow-lg">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white font-inter">
                Friendly Price Package
              </h3>
            </div>
            <p className="text-gray-300 leading-relaxed font-inter">
              Quality consulting shouldn't break the bank. Our pricing is friendly and flexible.
            </p>
            <p className="text-gray-400 mt-4 font-inter">
              Clarity that fits your budget
            </p>
          </div>
        </div>

        {/* When You Need It Most */}
        <div className="mt-16 bg-white rounded-2xl p-8 md:p-12 shadow-lg">
          <h3 className="text-3xl font-bold text-gray-900 mb-6 font-inter text-center">
            When You Need It Most
          </h3>
          <p className="text-gray-600 leading-relaxed max-w-3xl mx-auto text-center font-inter">
            You don't have to have it all figured out — that's what we're here for. Whether you're navigating career choices, building a stronger team, or trying to take your business to the next level, we help you find clarity in the process. We'll help you understand your options, make sense of your goals, and choose the path that truly feels right for you. With honest guidance and practical support, you'll move forward with confidence — knowing you're making the right decisions at the right time.
          </p>
          <div className="flex flex-wrap justify-center gap-4 mt-8">
            <button className="bg-gray-900 text-white px-6 py-3 rounded-full font-semibold hover:bg-gray-800 transition-all duration-300 font-inter">
              Membership Package
            </button>
            <button className="border-2 border-gray-900 text-gray-900 px-6 py-3 rounded-full font-semibold hover:bg-gray-900 hover:text-white transition-all duration-300 font-inter">
              Flexible Payment
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
