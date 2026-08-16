"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, MapPin, Maximize2 } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import AnimatedSection from "@/components/ui/AnimatedSection";
import { projects } from "@/data/mock";

export default function ProjectsSection() {
  return (
    <section className="py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="أعمالنا"
          subtitle="مشاريع منفذة"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <AnimatedSection key={project.id} delay={0.1 * index}>
              <motion.div
                whileHover={{ y: -5 }}
                className="group bg-white rounded-2xl overflow-hidden shadow-lg shadow-graphite-900/5 hover:shadow-xl transition-all border border-graphite-100"
              >
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={project.images[0]}
                    alt={project.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-graphite-950/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="absolute top-4 right-4 flex gap-2">
                    <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-graphite-900 text-xs font-semibold rounded-full">
                      {project.type}
                    </span>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-bold text-graphite-900 mb-2 font-display line-clamp-1">{project.name}</h3>
                  <div className="flex items-center gap-4 text-sm text-metallic-500 mb-3">
                    <span className="flex items-center gap-1">
                      <MapPin className="h-4 w-4" />
                      {project.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <Maximize2 className="h-4 w-4" />
                      {project.area}
                    </span>
                  </div>
                  <p className="text-sm text-metallic-500 line-clamp-2 mb-4">{project.description}</p>
                  <Link
                    href={`/projects/${project.slug}`}
                    className="inline-flex items-center gap-2 text-copper-600 font-semibold hover:text-copper-700 transition-colors"
                  >
                    شوف التفاصيل
                    <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
                  </Link>
                </div>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection delay={0.4} className="text-center mt-12">
          <Link
            href="/projects"
            className="group inline-flex items-center gap-2 bg-graphite-900 hover:bg-graphite-800 text-white px-8 py-4 rounded-xl text-lg font-semibold transition-all hover:shadow-xl hover:-translate-y-0.5"
          >
            شوف كل المشاريع
            <ArrowLeft className="h-5 w-5 group-hover:-translate-x-1 transition-transform" />
          </Link>
        </AnimatedSection>
      </div>
    </section>
  );
}
