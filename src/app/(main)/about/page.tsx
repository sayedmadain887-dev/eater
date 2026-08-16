import type { Metadata } from "next";
import Image from "next/image";
import { motion } from "framer-motion";
import { Award, Users, Wrench, Shield, Clock, Gem } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import AnimatedSection from "@/components/ui/AnimatedSection";

export const metadata: Metadata = {
  title: "من نحن - إطار",
  description: "تعرف على ورشة إطار المتخصصة في الألمنيوم والمونتال",
};

const values = [
  { icon: Gem, title: "الجودة فوق كل شيء", desc: "مش بنعمل حاجة رديئة. كل منتج لازم يكون في أحسن حال قبل ما يخرج من الورشة." },
  { icon: Users, title: "العميل صاحب القرار", desc: "بنسمعك وبننفذ اللي انت عايزه. مش بنفرض عليك حاجة." },
  { icon: Wrench, title: "الحرفية تستحق الاحترام", desc: "الشغل اليدوي ده فن. وبنحترم الفن ده في كل تفصيلة." },
  { icon: Shield, title: "الأمانة قبل الربح", desc: "لو حاجة مش مناسبة ليك، هنقولك. مش هنبيعك حاجة مش محتاجها." },
  { icon: Clock, title: "الوقت ده ذهب", desc: "بنحترم معادك ومعادنا. التأخير مش من عاداتنا." },
  { icon: Award, title: "التطوير المستمر", desc: "بنطور نفسنا دايماً. كل يوم بنتعلم حاجة جديدة." },
];

export default function AboutPage() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative py-24 bg-graphite-950">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-r from-graphite-950 via-graphite-950/95 to-graphite-900/80" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="inline-block px-4 py-1.5 rounded-full bg-copper-600/10 text-copper-400 text-sm font-semibold mb-6">
              تعرف علينا
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white font-display mb-6">
              ورشة إطار
            </h1>
            <p className="text-xl text-metallic-300 max-w-2xl mx-auto leading-relaxed">
              مش مجرد ورشة. ده فن صناعة الألمنيوم والمونتال بأعلى معايير الجودة.
            </p>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <AnimatedSection>
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80"
                  alt="ورشة إطار"
                  width={600}
                  height={500}
                  className="w-full h-[500px] object-cover"
                />
              </div>
            </AnimatedSection>
            <div>
              <AnimatedSection>
                <h2 className="text-3xl md:text-4xl font-bold text-graphite-900 font-display mb-6">
                  قصتنا
                </h2>
              </AnimatedSection>
              <AnimatedSection delay={0.1}>
                <p className="text-metallic-600 leading-relaxed mb-4">
                  بدأنا من ورشة صغيرة في القاهرة. كنا بنشتغل بضمير وبنركز على كل تفصيلة صغيرة. 
                  مع الوقت، كبرنا ووسعنا بس فضلنا محتفظين بنفس الروح.
                </p>
              </AnimatedSection>
              <AnimatedSection delay={0.2}>
                <p className="text-metallic-600 leading-relaxed mb-4">
                  النهاردة بنصنع شبابيك وأبواب للشقق والفيلات والمكاتب والمشاريع التجارية. 
                  كل منتج بيمر بمراحل فحص جودة صارمة علشان نضمن إنه يوصلك في أحسن حال.
                </p>
              </AnimatedSection>
              <AnimatedSection delay={0.3}>
                <p className="text-metallic-600 leading-relaxed mb-4">
                  مش بنشتغل بس. بنحب الشغل. وبنحب إننا نشوف الشباك أو الباب اللي صنعناه في مكانه 
                  وبيخدم صاحبه سنين طويلة.
                </p>
              </AnimatedSection>
              <AnimatedSection delay={0.4}>
                <p className="text-metallic-600 leading-relaxed">
                  ده مش مجرد شغل. ده حرفة. وإحنا فخورين بيها.
                </p>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-graphite-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="قيمنا"
            subtitle="إحنا بنؤمن بإيه"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((value, index) => (
              <AnimatedSection key={value.title} delay={0.1 * index}>
                <div className="p-6 bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-12 h-12 rounded-xl bg-copper-600/10 flex items-center justify-center mb-4">
                    <value.icon className="h-6 w-6 text-copper-600" />
                  </div>
                  <h3 className="text-lg font-bold text-graphite-900 mb-2 font-display">{value.title}</h3>
                  <p className="text-metallic-600 text-sm leading-relaxed">{value.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
