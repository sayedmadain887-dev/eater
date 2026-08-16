"use client";

import Image from "next/image";
import Link from "next/link";
import { MapPin, Maximize2, ArrowLeft, Building2, Home } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import AnimatedSection from "@/components/ui/AnimatedSection";
import { projects } from "@/data/mock";

export default function ProjectsPage() {
  return (
    <div className="pt-20">
      <section className="relative py-24 bg-graphite-950">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-r from-graphite-950 via-graphite-950/95 to-graphite-900/80" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block px-4 py-1.5 rounded-full bg-copper-600/10 text-copper-400 text-sm font-semibold mb-6">
            أعمالنا
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white font-display mb-6">
            مشاريع منفذة بإتقان
          </h1>
          <p className="text-xl text-metallic-300 max-w-2xl mx-auto">
            شوف بنفسك جودة الشغل اللي بنقدمه
          </p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <AnimatedSection key={project.id} delay={0.1 * index}>
                <Link href={`/projects/${project.slug}`}>
                  <div className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all border border-graphite-100">
                    <div className="relative h-64 overflow-hidden">
                      <Image
                        src={project.images[0]}
                        alt={project.name}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-graphite-950/60 to-transparent" />
                      <div className="absolute top-4 right-4">
                        <span className={`px-3 py-1 text-white text-xs font-semibold rounded-full ${project.type === "سكني" ? "bg-copper-600" : "bg-graphite-700"}`}>
                          {project.type === "سكني" ? <Home className="h-3 w-3 inline ml-1" /> : <Building2 className="h-3 w-3 inline ml-1" />}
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
                      <span className="inline-flex items-center gap-2 text-copper-600 font-semibold text-sm">
                        شوف التفاصيل
                        <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
                      </span>
                    </div>
                  </div>
                </Link>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
