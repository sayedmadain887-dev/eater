"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Phone, ArrowLeft, MessageCircle } from "lucide-react";
import AnimatedSection from "@/components/ui/AnimatedSection";

export default function FinalCTA() {
  return (
    <section className="py-24 bg-graphite-950 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-copper-600/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-metallic-600/5 rounded-full blur-3xl" />

      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
        <AnimatedSection>
          <h2 className="text-4xl md:text-5xl font-bold text-white font-display mb-6">
            جاهز تبدأ مشروعك؟
          </h2>
        </AnimatedSection>
        <AnimatedSection delay={0.1}>
          <p className="text-xl text-metallic-300 mb-10 max-w-2xl mx-auto">
            متستناش. اطلب معاينة مجانية دلوقتي وهنساعدك تختار الأنظمة والمواصفات المناسبة لميزانيتك.
          </p>
        </AnimatedSection>
        <AnimatedSection delay={0.2}>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/request-inspection"
              className="group inline-flex items-center gap-2 bg-copper-600 hover:bg-copper-700 text-white px-8 py-4 rounded-xl text-lg font-semibold transition-all hover:shadow-xl hover:shadow-copper-600/20"
            >
              <Phone className="h-5 w-5" />
              اطلب معاينة مجانية
              <ArrowLeft className="h-5 w-5 group-hover:-translate-x-1 transition-transform" />
            </Link>
            <Link
              href="https://wa.me/201001234567"
              target="_blank"
              className="group inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-xl text-lg font-semibold transition-all hover:shadow-xl"
            >
              <MessageCircle className="h-5 w-5" />
              تواصل على واتساب
            </Link>
          </div>
        </AnimatedSection>
        <AnimatedSection delay={0.3}>
          <p className="text-metallic-500 mt-8 text-sm">
            أو اتصل بينا مباشرة على <span className="text-copper-400 font-semibold">0100 123 4567</span>
          </p>
        </AnimatedSection>
      </div>
    </section>
  );
}
