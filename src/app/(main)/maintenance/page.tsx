"use client";

import Image from "next/image";
import Link from "next/link";
import { Wrench, Settings, RotateCcw, Lock, GlassWater, MoveHorizontal, ArrowLeft, Phone } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import AnimatedSection from "@/components/ui/AnimatedSection";

const services = [
  {
    icon: RotateCcw,
    title: "تغيير العجلات",
    desc: "تغيير عجلات الشبابيك القديمة بعجلات جديدة عالية الجودة. بنغير كل أنواع العجلات للشبابيك السحاب.",
  },
  {
    icon: Settings,
    title: "تغيير الإكسسوارات",
    desc: "تغيير مقابض الأبواب، يد السحاب، وكل الإكسسوارات التالفة أو القديمة بأخرى جديدة.",
  },
  {
    icon: Lock,
    title: "إصلاح الأقفال",
    desc: "إصلاح أقفال الأبواب والشبابيك. تغيير القفل لو محتاج تغيير. بنشتغل على كل أنواع الأقفال.",
  },
  {
    icon: GlassWater,
    title: "تغيير الزجاج",
    desc: "تغيير الزجاج المكسور أو القديم. بنوفر زجاج عادي، سيكوريت، ودبل. التركيب بيكون نظيف ومحكم.",
  },
  {
    icon: MoveHorizontal,
    title: "تعديل الشبابيك",
    desc: "تعديل الشبابيك اللي بتعلق أو مش بتقفل كويس. تعديل المفصلات، تعديل الإطار، وتسوية الشباك.",
  },
  {
    icon: Wrench,
    title: "صيانة الأبواب",
    desc: "صيانة شاملة للأبواب. تعديل المفصلات، تغيير الجوانات، تسوية الباب، وإصلاح أي مشكلة.",
  },
];

export default function MaintenancePage() {
  return (
    <div className="pt-20">
      <section className="relative py-24 bg-graphite-950">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-r from-graphite-950 via-graphite-950/95 to-graphite-900/80" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block px-4 py-1.5 rounded-full bg-copper-600/10 text-copper-400 text-sm font-semibold mb-6">
            الصيانة
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white font-display mb-6">
            صيانة احترافية لكل حاجة
          </h1>
          <p className="text-xl text-metallic-300 max-w-2xl mx-auto">
            مش محتاج تغير كل حاجة. كتير من المشاكل بتتحل بالصيانة الصح.
          </p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="خدمات الصيانة"
            subtitle="إحنا بنصلح إيه"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <AnimatedSection key={service.title} delay={0.1 * index}>
                <div className="p-6 bg-graphite-50 rounded-2xl hover:bg-copper-50 hover:shadow-lg transition-all group">
                  <div className="w-14 h-14 rounded-xl bg-copper-600/10 flex items-center justify-center mb-4 group-hover:bg-copper-600/20 transition-colors">
                    <service.icon className="h-7 w-7 text-copper-600" />
                  </div>
                  <h3 className="text-xl font-bold text-graphite-900 mb-3 font-display">{service.title}</h3>
                  <p className="text-metallic-600 leading-relaxed">{service.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>

          <AnimatedSection delay={0.4} className="mt-16">
            <div className="bg-graphite-950 rounded-2xl p-8 md:p-12 text-center">
              <h2 className="text-2xl md:text-3xl font-bold text-white font-display mb-4">
                محتاج صيانة؟
              </h2>
              <p className="text-metallic-300 mb-8 max-w-xl mx-auto">
                ابعت لنا صورة للمشكلة وهنقولك التكلفة التقريبية قبل ما نجي. مفيش مفاجآت.
              </p>
              <Link
                href="/request-inspection"
                className="inline-flex items-center gap-2 bg-copper-600 hover:bg-copper-700 text-white px-8 py-4 rounded-xl text-lg font-semibold transition-all"
              >
                <Phone className="h-5 w-5" />
                اطلب صيانة
                <ArrowLeft className="h-5 w-5" />
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
