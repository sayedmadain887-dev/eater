"use client";

import { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import SectionHeader from "@/components/ui/SectionHeader";
import AnimatedSection from "@/components/ui/AnimatedSection";
import { faqs } from "@/data/mock";

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="pt-20">
      <section className="relative py-24 bg-graphite-950">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-r from-graphite-950 via-graphite-950/95 to-graphite-900/80" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block px-4 py-1.5 rounded-full bg-copper-600/10 text-copper-400 text-sm font-semibold mb-6">
            الأسئلة الشائعة
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white font-display mb-6">
            عندك سؤال؟
          </h1>
          <p className="text-xl text-metallic-300 max-w-2xl mx-auto">
            إليك إجابات على أكتر الأسئلة اللي بنتسأل فيها
          </p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <AnimatedSection key={faq.id} delay={0.05 * index}>
                <div className="bg-graphite-50 rounded-2xl overflow-hidden">
                  <button
                    onClick={() => setOpenIndex(openIndex === index ? null : index)}
                    className="w-full flex items-center justify-between p-6 text-right"
                  >
                    <div className="flex items-center gap-3">
                      <HelpCircle className="h-5 w-5 text-copper-600 shrink-0" />
                      <span className="font-bold text-graphite-900">{faq.question}</span>
                    </div>
                    <ChevronDown
                      className={`h-5 w-5 text-metallic-400 shrink-0 transition-transform ${openIndex === index ? "rotate-180" : ""}`}
                    />
                  </button>
                  <AnimatePresence>
                    {openIndex === index && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <div className="px-6 pb-6 pr-14">
                          <p className="text-metallic-600 leading-relaxed">{faq.answer}</p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
