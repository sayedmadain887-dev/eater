"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import AnimatedSection from "@/components/ui/AnimatedSection";
import { sectors } from "@/data/mock";

export default function SectorsPage() {
  return (
    <div className="pt-20">
      <section className="relative py-24 bg-graphite-950">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-r from-graphite-950 via-graphite-950/95 to-graphite-900/80" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block px-4 py-1.5 rounded-full bg-copper-600/10 text-copper-400 text-sm font-semibold mb-6">
            قطاعاتنا
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white font-display mb-6">
            أنظمة متخصصة لكل احتياج
          </h1>
          <p className="text-xl text-metallic-300 max-w-2xl mx-auto">
            أربع أنظمة مختلفة تناسب كل المساحات والاستخدامات
          </p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-20">
            {sectors.map((sector, index) => (
              <AnimatedSection key={sector.id}>
                <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? "" : ""}`}>
                  <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                    <div className="relative rounded-2xl overflow-hidden shadow-xl">
                      <Image
                        src={sector.image}
                        alt={sector.name}
                        width={600}
                        height={400}
                        className="w-full h-[400px] object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-graphite-950/30 to-transparent" />
                    </div>
                  </div>
                  <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                    <h2 className="text-3xl md:text-4xl font-bold text-graphite-900 font-display mb-4">{sector.name}</h2>
                    <p className="text-metallic-600 leading-relaxed mb-6">{sector.description}</p>

                    <div className="mb-6">
                      <h3 className="font-bold text-graphite-900 mb-3">المميزات:</h3>
                      <ul className="space-y-2">
                        {sector.features.map((f) => (
                          <li key={f} className="flex items-center gap-2 text-metallic-600">
                            <CheckCircle2 className="h-5 w-5 text-copper-500 shrink-0" />
                            {f}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mb-8">
                      <h3 className="font-bold text-graphite-900 mb-3">الاستخدامات:</h3>
                      <div className="flex flex-wrap gap-2">
                        {sector.applications.map((app) => (
                          <span key={app} className="px-3 py-1 bg-graphite-100 text-graphite-700 text-sm rounded-full">
                            {app}
                          </span>
                        ))}
                      </div>
                    </div>

                    <Link
                      href={`/sectors/${sector.slug}`}
                      className="inline-flex items-center gap-2 bg-copper-600 hover:bg-copper-700 text-white px-6 py-3 rounded-xl font-semibold transition-all"
                    >
                      اكتشف المزيد
                      <ArrowLeft className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
