"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, Play, Phone } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-graphite-950">
      {/* Background Image */}
      <div className="absolute inset-0">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920&q=80')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-graphite-950 via-graphite-950/90 to-graphite-950/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-graphite-950 via-transparent to-transparent" />
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-copper-600/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-metallic-600/5 rounded-full blur-3xl" />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-32">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6"
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-copper-600/10 border border-copper-600/20 text-copper-400 text-sm font-medium">
              <span className="w-2 h-2 rounded-full bg-copper-500 animate-pulse" />
              ورشة متخصصة في الألمنيوم والمونتال
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="text-5xl md:text-6xl lg:text-7xl font-bold font-display text-white leading-tight mb-6"
          >
            نصنع الجودة
            <span className="block text-copper-400">ونركّبها صح</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-lg md:text-xl text-metallic-300 leading-relaxed mb-10 max-w-2xl"
          >
            ورشة إطار متخصصة في تصنيع وتركيب شبابيك وأبواب الألمنيوم والمونتال. 
            نستخدم أجود الخامات وأحدث التقنيات علشان نوفرلك منتج يدوم معاك سنين.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="flex flex-wrap items-center gap-4"
          >
            <Link
              href="/request-inspection"
              className="group inline-flex items-center gap-2 bg-copper-600 hover:bg-copper-700 text-white px-8 py-4 rounded-xl text-lg font-semibold transition-all hover:shadow-xl hover:shadow-copper-600/20 hover:-translate-y-0.5"
            >
              <Phone className="h-5 w-5" />
              اطلب معاينة
              <ArrowLeft className="h-5 w-5 group-hover:-translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/projects"
              className="group inline-flex items-center gap-2 bg-white/5 hover:bg-white/10 text-white border border-white/10 px-8 py-4 rounded-xl text-lg font-semibold transition-all hover:-translate-y-0.5"
            >
              <Play className="h-5 w-5" />
              شاهد أعمالنا
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mt-16 pt-8 border-t border-white/10 grid grid-cols-3 gap-8"
          >
            {[
              { value: "+١٠٠", label: "مشروع منفذ" },
              { value: "+٥٠٠", label: "عميل سعيد" },
              { value: "+١٥", label: "سنة خبرة" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="text-2xl md:text-3xl font-bold text-copper-400 font-display">{stat.value}</p>
                <p className="text-sm text-metallic-400 mt-1">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="w-6 h-10 border-2 border-white/20 rounded-full flex justify-center pt-2">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1.5 h-1.5 bg-copper-500 rounded-full"
          />
        </div>
      </motion.div>
    </section>
  );
}
