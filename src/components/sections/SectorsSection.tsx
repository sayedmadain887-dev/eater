"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import AnimatedSection from "@/components/ui/AnimatedSection";
import { sectors } from "@/data/mock";

export default function SectorsSection() {
  return (
    <section className="py-24 bg-graphite-950">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="قطاعاتنا"
          subtitle="أنظمتنا المتخصصة"
          light
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {sectors.map((sector, index) => (
            <AnimatedSection key={sector.id} delay={0.1 * index}>
              <motion.div
                whileHover={{ y: -5 }}
                className="group relative rounded-2xl overflow-hidden"
              >
                <div className="relative h-80">
                  <Image
                    src={sector.image}
                    alt={sector.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-graphite-950 via-graphite-950/50 to-transparent" />
                </div>
                <div className="absolute bottom-0 right-0 left-0 p-6">
                  <h3 className="text-2xl font-bold text-white mb-2 font-display">{sector.name}</h3>
                  <p className="text-metallic-300 text-sm mb-4 line-clamp-2">{sector.description}</p>
                  <Link
                    href={`/sectors/${sector.slug}`}
                    className="inline-flex items-center gap-2 text-copper-400 font-semibold hover:text-copper-300 transition-colors"
                  >
                    اكتشف المزيد
                    <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
                  </Link>
                </div>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
