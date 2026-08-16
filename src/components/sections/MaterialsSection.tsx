"use client";

import { motion } from "framer-motion";
import { Box, GlassWater, Grid3X3, Lock, CircleDot, Wind } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import AnimatedSection from "@/components/ui/AnimatedSection";

const materials = [
  { icon: Box, name: "قطاعات الألمنيوم", desc: "قطاعات أصلية بجودة عالية لجميع الأنظمة" },
  { icon: GlassWater, name: "زجاج سيكوريت", desc: "زجاج مقسى مقاوم للكسر بمختلف السماكات" },
  { icon: Grid3X3, name: "سلك بليسي", desc: "حماية من الحشرات مع تهوية ممتازة" },
  { icon: Lock, name: "أقفال وأمان", desc: "أقفال عالية الجودة لجميع أنواع الأبواب" },
  { icon: CircleDot, name: "عجلات سحاب", desc: "عجلات متينة وناعمة لسهولة الحركة" },
  { icon: Wind, name: "جوانات عزل", desc: "جوانات مطاطية لعزل الصوت والماء" },
];

export default function MaterialsSection() {
  return (
    <section className="py-24 bg-graphite-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="مواد وإكسسوارات"
          subtitle="جودة من الألف للياء"
        />

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {materials.map((item, index) => (
            <AnimatedSection key={item.name} delay={0.05 * index}>
              <motion.div
                whileHover={{ y: -5 }}
                className="group bg-white rounded-2xl p-6 text-center shadow-sm hover:shadow-md transition-all"
              >
                <div className="w-14 h-14 rounded-xl bg-copper-600/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-copper-600/20 transition-colors">
                  <item.icon className="h-7 w-7 text-copper-600" />
                </div>
                <h3 className="font-bold text-graphite-900 text-sm mb-2">{item.name}</h3>
                <p className="text-xs text-metallic-500 leading-relaxed">{item.desc}</p>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
