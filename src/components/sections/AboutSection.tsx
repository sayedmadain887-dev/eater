"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Award, Users, Wrench, Shield } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import AnimatedSection from "@/components/ui/AnimatedSection";

const features = [
  { icon: Award, title: "جودة عالية", desc: "نستخدم أجود خامات الألمنيوم والمونتال" },
  { icon: Users, title: "فريق محترف", desc: "فنيين متخصصين بخبرة سنوات في المجال" },
  { icon: Wrench, title: "تركيب دقيق", desc: "تركيب احترافي بأحدث الأدوات والتقنيات" },
  { icon: Shield, title: "أمان وعزل", desc: "عزل صوتي ومائي ممتاز لراحتك" },
];

export default function AboutSection() {
  return (
    <section className="py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <AnimatedSection>
            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-graphite-900/10">
                <Image
                  src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80"
                  alt="ورشة إطار"
                  width={600}
                  height={500}
                  className="w-full h-[500px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-graphite-950/40 to-transparent" />
              </div>
              {/* Experience Badge */}
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3, type: "spring" }}
                className="absolute -bottom-6 -right-6 bg-copper-600 text-white p-6 rounded-2xl shadow-xl"
              >
                <p className="text-4xl font-bold font-display">+١٥</p>
                <p className="text-sm opacity-90">سنة خبرة</p>
              </motion.div>
            </div>
          </AnimatedSection>

          {/* Content */}
          <div>
            <SectionHeader
              title="من نحن"
              subtitle="تعرف على ورشتنا"
              centered={false}
            />
            <AnimatedSection delay={0.2}>
              <p className="text-metallic-600 leading-relaxed mb-6">
                ورشة إطار ورشة متخصصة في تصنيع وتركيب شبابيك وأبواب الألمنيوم والمونتال. 
                بدأنا رحلتنا من سنوات واكتسبنا خبرة واسعة في مجال الألمنيوم والمونتال.
              </p>
              <p className="text-metallic-600 leading-relaxed mb-8">
                بنشتغل بضمير وبنركز على كل تفصيلة صغيرة. كل منتج بنصنعه بيمر بمراحل فحص جودة 
                صارمة علشان نضمن إنه يوصلك في أحسن حال. مش مجرد ورشة، ده شغل حرفي بجد.
              </p>
            </AnimatedSection>

            {/* Features Grid */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              {features.map((feature, index) => (
                <AnimatedSection key={feature.title} delay={0.1 * index}>
                  <div className="group p-4 rounded-xl bg-graphite-50 hover:bg-copper-50 transition-colors">
                    <feature.icon className="h-8 w-8 text-copper-600 mb-3 group-hover:scale-110 transition-transform" />
                    <h4 className="font-bold text-graphite-900 mb-1">{feature.title}</h4>
                    <p className="text-sm text-metallic-500">{feature.desc}</p>
                  </div>
                </AnimatedSection>
              ))}
            </div>

            <AnimatedSection delay={0.4}>
              <Link
                href="/about"
                className="group inline-flex items-center gap-2 text-copper-600 font-semibold hover:text-copper-700 transition-colors"
              >
                اعرف أكتر عنا
                <ArrowLeft className="h-5 w-5 group-hover:-translate-x-1 transition-transform" />
              </Link>
            </AnimatedSection>
          </div>
        </div>
      </div>
    </section>
  );
}
