"use client";

import React from "react";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Business Owner",
    rating: 5,
    text: "LeadPath Consulting transformed our business. Their strategic guidance helped us scale from a small team to a thriving organization.",
  },
  {
    name: "Michael Chen",
    role: "HR Director",
    rating: 5,
    text: "The HR consulting services were exceptional. They helped us build a strong, motivated team that drives results.",
  },
  {
    name: "Emily Rodriguez",
    role: "Career Professional",
    rating: 5,
    text: "The career counselling sessions gave me clarity and direction. I landed my dream job within 3 months!",
  },
];

export default function Testimonials() {
  return (
    <section className="w-full bg-gray-50 py-20 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 font-inter">
            What Our Clients Say
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto font-inter">
            Real stories from real people who have transformed their careers and businesses with us.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300"
            >
              {/* Quote Icon */}
              <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mb-6">
                <Quote className="w-6 h-6 text-gray-900" />
              </div>

              {/* Rating */}
              <div className="flex items-center gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                ))}
              </div>

              {/* Text */}
              <p className="text-gray-600 leading-relaxed mb-6 font-inter">
                {testimonial.text}
              </p>

              {/* Author */}
              <div>
                <h4 className="text-lg font-bold text-gray-900 font-inter">
                  {testimonial.name}
                </h4>
                <p className="text-gray-500 font-inter">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
