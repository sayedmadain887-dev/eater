"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Star, ChevronRight, ChevronLeft, Quote } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import AnimatedSection from "@/components/ui/AnimatedSection";
import { reviews } from "@/data/mock";

export default function ReviewsSection() {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((prev) => (prev + 1) % reviews.length);
  const prev = () => setCurrent((prev) => (prev - 1 + reviews.length) % reviews.length);

  return (
    <section className="py-24 bg-graphite-950 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 right-0 w-96 h-96 bg-copper-500 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-metallic-500 rounded-full blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          title="ماذا يقول علينا عملائنا"
          subtitle="آراء حقيقية"
          light
        />

        <AnimatedSection>
          <div className="relative max-w-4xl mx-auto">
            {/* Quote Icon */}
            <div className="absolute -top-8 right-0 opacity-10">
              <Quote className="h-24 w-24 text-copper-500" />
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.4 }}
                className="text-center"
              >
                {/* Stars */}
                <div className="flex items-center justify-center gap-1 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-6 w-6 ${i < reviews[current].rating ? "text-copper-400 fill-copper-400" : "text-metallic-700"}`}
                    />
                  ))}
                </div>

                {/* Quote */}
                <blockquote className="text-xl md:text-2xl text-metallic-200 leading-relaxed mb-8 font-display">
                  "{reviews[current].comment}"
                </blockquote>

                {/* Author */}
                <div className="flex items-center justify-center gap-4">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-copper-500 to-copper-700 flex items-center justify-center text-white font-bold text-lg">
                    {reviews[current].name[0]}
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-white">{reviews[current].name}</p>
                    {reviews[current].project && (
                      <p className="text-sm text-copper-400">{reviews[current].project}</p>
                    )}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation */}
            <div className="flex items-center justify-center gap-4 mt-10">
              <button
                onClick={prev}
                className="p-3 rounded-full bg-white/5 hover:bg-white/10 text-white transition-colors"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
              <div className="flex gap-2">
                {reviews.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrent(i)}
                    className={`h-2 rounded-full transition-all ${i === current ? "w-8 bg-copper-500" : "w-2 bg-white/20 hover:bg-white/40"}`}
                  />
                ))}
              </div>
              <button
                onClick={next}
                className="p-3 rounded-full bg-white/5 hover:bg-white/10 text-white transition-colors"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
