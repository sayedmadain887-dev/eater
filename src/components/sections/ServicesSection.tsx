"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, PanelsTopLeft, DoorOpen, Wrench, Settings } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import AnimatedSection from "@/components/ui/AnimatedSection";

const services = [
  {
    icon: PanelsTopLeft,
    title: "تصنيع الشبابيك",
    desc: "تصنيع شبابيك الألمنيوم والمونتال بأعلى معايير الجودة وبمقاسات مخصصة حسب احتياجاتك.",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80",
  },
  {
    icon: DoorOpen,
    title: "تصنيع الأبواب",
    desc: "تصنيع أبواب الألمنيوم والمونتال بمختلف الأشكال والأحجام مع إمكانية التخصيص الكامل.",
    image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=600&q=80",
  },
  {
    icon: Wrench,
    title: "التركيب والتوريد",
    desc: "خدمات تركيب احترافية لفريق متخصص مع ضمان تركيب صحيح ودقيق.",
    image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=600&q=80",
  },
  {
    icon: Settings,
    title: "الصيانة",
    desc: "خدمات صيانة شاملة لجميع أنواع الشبابيك والأبواب والإكسسوارات.",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&q=80",
  },
];

export default function ServicesSection() {
  return (
    <section className="py-24 bg-graphite-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="خدماتنا"
          subtitle="إحنا بنقدم إيه"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((service, index) => (
            <AnimatedSection key={service.title} delay={0.1 * index}>
              <motion.div
                whileHover={{ y: -5 }}
                className="group relative bg-white rounded-2xl overflow-hidden shadow-lg shadow-graphite-900/5 hover:shadow-xl hover:shadow-graphite-900/10 transition-all"
              >
                <div className="relative h-64 overflow-hidden">
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                    style={{ backgroundImage: `url('${service.image}')` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-graphite-950/80 via-graphite-950/20 to-transparent" />
                  <div className="absolute top-4 right-4 p-3 bg-white/10 backdrop-blur-md rounded-xl">
                    <service.icon className="h-6 w-6 text-white" />
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-graphite-900 mb-3 font-display">{service.title}</h3>
                  <p className="text-metallic-600 leading-relaxed mb-4">{service.desc}</p>
                  <Link
                    href="/services"
                    className="inline-flex items-center gap-2 text-copper-600 font-semibold hover:text-copper-700 transition-colors"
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
