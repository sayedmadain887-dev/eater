"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, MapPin, Clock, Calendar } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import AnimatedSection from "@/components/ui/AnimatedSection";

export default function VisitWorkshopPreview() {
  return (
    <section className="py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <AnimatedSection>
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80"
                alt="ورشة إطار"
                width={600}
                height={400}
                className="w-full h-[400px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-graphite-950/60 to-transparent" />
              <div className="absolute bottom-6 right-6 left-6">
                <div className="flex items-center gap-4 text-white/90 text-sm">
                  <span className="flex items-center gap-1"><MapPin className="h-4 w-4" /> القاهرة، مصر</span>
                  <span className="flex items-center gap-1"><Clock className="h-4 w-4" /> ٩ ص - ٩ م</span>
                </div>
              </div>
            </div>
          </AnimatedSection>

          <div>
            <SectionHeader
              title="زور الورشة بنفسك"
              subtitle="تشرفنا في مقرنا"
              centered={false}
            />
            <AnimatedSection delay={0.2}>
              <p className="text-metallic-600 leading-relaxed mb-6">
                تعالى شوف الشغل من قريب. هتشوف المواد الخام، قطاعات الألمنيوم، الزجاج، 
                الإكسسوارات، ومنطقة التصنيع والتركيب. كل حاجة مفتوحة قدامك.
              </p>
            </AnimatedSection>
            <AnimatedSection delay={0.3}>
              <div className="space-y-3 mb-8">
                {[
                  "شوف الجودة بنفسك قبل ما تطلب",
                  "استشارة فنية مجانية على الموقع",
                  "تعرف على الأنظمة المختلفة من قريب",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-copper-500" />
                    <span className="text-metallic-700">{item}</span>
                  </div>
                ))}
              </div>
            </AnimatedSection>
            <AnimatedSection delay={0.4}>
              <Link
                href="/visit-workshop"
                className="group inline-flex items-center gap-2 bg-copper-600 hover:bg-copper-700 text-white px-8 py-4 rounded-xl text-lg font-semibold transition-all hover:shadow-lg"
              >
                <Calendar className="h-5 w-5" />
                احجز زيارتك
                <ArrowLeft className="h-5 w-5 group-hover:-translate-x-1 transition-transform" />
              </Link>
            </AnimatedSection>
          </div>
        </div>
      </div>
    </section>
  );
}
