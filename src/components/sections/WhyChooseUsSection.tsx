"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Factory, Clock, ShieldCheck, Headphones, Gem, Truck } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import AnimatedSection from "@/components/ui/AnimatedSection";

const reasons = [
  {
    icon: Factory,
    title: "تصنيع محلي",
    desc: "كل حاجة بنصنعها في ورشتنا بإيدينا. مش بنستورد جاهز. ده بيدينا تحكم كامل في الجودة.",
  },
  {
    icon: Gem,
    title: "خامات أصلية",
    desc: "بنستخدم خامات أولية معتمدة من مصادر موثوقة. مفيش خامات رديئة أو تقليد.",
  },
  {
    icon: Clock,
    title: "التزام بالمواعيد",
    desc: "بنحترم وقتك. المعاد اللي بنحدده هو المعاد اللي بنلتزم بيه. مفيش تأخيرات.",
  },
  {
    icon: ShieldCheck,
    title: "جودة مضمونة",
    desc: "كل منتج بيمر بفحص جودة صارم قبل التسليم. لو فيه أي مشكلة بنصلحها فوراً.",
  },
  {
    icon: Headphones,
    title: "متابعة مستمرة",
    desc: "معاك خطوة بخطوة من أول المعاينة لحد ما التركيب يخلص. مفيش حاجة بتتعمل من وراك.",
  },
  {
    icon: Truck,
    title: "تركيب احترافي",
    desc: "فريق تركيب محترف ومدرب. بنستخدم أحدث الأدوات علشان التركيب يكون مظبوط ١٠٠٪.",
  },
];

export default function WhyChooseUsSection() {
  return (
    <section className="py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="ليه تختار إطار؟"
          subtitle="مميزاتنا"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((reason, index) => (
            <AnimatedSection key={reason.title} delay={0.1 * index}>
              <motion.div
                whileHover={{ y: -5 }}
                className="group p-6 rounded-2xl bg-graphite-50 hover:bg-copper-50 border border-transparent hover:border-copper-200 transition-all"
              >
                <div className="w-14 h-14 rounded-xl bg-copper-600/10 flex items-center justify-center mb-4 group-hover:bg-copper-600/20 transition-colors">
                  <reason.icon className="h-7 w-7 text-copper-600" />
                </div>
                <h3 className="text-lg font-bold text-graphite-900 mb-2 font-display">{reason.title}</h3>
                <p className="text-metallic-600 leading-relaxed text-sm">{reason.desc}</p>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
