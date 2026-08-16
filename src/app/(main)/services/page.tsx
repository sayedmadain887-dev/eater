import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, PanelsTopLeft, DoorOpen, Wrench, Settings, Ruler, Truck, Shield } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import AnimatedSection from "@/components/ui/AnimatedSection";

export const metadata: Metadata = {
  title: "خدماتنا - إطار",
  description: "اكتشف خدماتنا في تصنيع وتركيب الألمنيوم والمونتال",
};

const services = [
  {
    icon: PanelsTopLeft,
    title: "تصنيع الشبابيك",
    desc: "تصنيع شبابيك الألمنيوم والمونتال بأعلى معايير الجودة. بنصنع شبابيك سحاب، شبابيك شباك، شبابيك ثابتة، وكل أنواع الشبابيك حسب طلبك.",
    features: ["تصنيع حسب المقاس", "مواد أولية عالية الجودة", "فحص جودة صارم", "تشطيبات متعددة"],
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
  },
  {
    icon: DoorOpen,
    title: "تصنيع الأبواب",
    desc: "تصنيع أبواب الألمنيوم والمونتال بمختلف الأشكال والأحجام. أبواب رئيسية، أبواب حمامات، أبواب سحاب، وأبواب شباك.",
    features: ["تصميمات متنوعة", "أمان عالي", "عزل صوتي", "تشطيبات فاخرة"],
    image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80",
  },
  {
    icon: Ruler,
    title: "المعاينة والقياس",
    desc: "بنوفر خدمة معاينة مجانية داخل القاهرة والجيزة. بنجي ناخد المقاسات بالظبط ونستشيرك في كل تفصيلة.",
    features: ["معاينة مجانية", "قياس دقيق", "استشارة فنية", "تصميم مخصص"],
    image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=80",
  },
  {
    icon: Truck,
    title: "التركيب والتوريد",
    desc: "فريق تركيب محترف ومدرب بأحدث الأدوات. التركيب بيكون سريع ودقيق مع ضمان على الشغل.",
    features: ["فريق محترف", "أدوات حديثة", "تركيب دقيق", "تنظيف بعد التركيب"],
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80",
  },
  {
    icon: Settings,
    title: "الصيانة",
    desc: "خدمات صيانة شاملة لجميع أنواع الشبابيك والأبواب. تغيير عجلات، إصلاح أقفال، تغيير جوانات، وتعديل الشبابيك.",
    features: ["صيانة دورية", "إصلاح الأعطال", "تغيير الإكسسوارات", "زيارات متابعة"],
    image: "https://images.unsplash.com/photo-1600573472550-8090b5e0745e?w=800&q=80",
  },
  {
    icon: Shield,
    title: "الاستشارة الفنية",
    desc: "بنوفر استشارة فنية مجانية علشان نساعدك تختار النظام والمواصفات المناسبة لميزانيتك واحتياجاتك.",
    features: ["استشارة مجانية", "مقارنة الأنظمة", "تقدير التكلفة", "حلول مخصصة"],
    image: "https://images.unsplash.com/photo-1600585154363-67eb9e2e2099?w=800&q=80",
  },
];

export default function ServicesPage() {
  return (
    <div className="pt-20">
      <section className="relative py-24 bg-graphite-950">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-r from-graphite-950 via-graphite-950/95 to-graphite-900/80" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block px-4 py-1.5 rounded-full bg-copper-600/10 text-copper-400 text-sm font-semibold mb-6">
            خدماتنا
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white font-display mb-6">
            كل اللي تحتاجه في مكان واحد
          </h1>
          <p className="text-xl text-metallic-300 max-w-2xl mx-auto">
            من المعاينة للتركيب للصيانة. بنغطي كل خطوة في رحلتك معانا.
          </p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-24">
            {services.map((service, index) => (
              <AnimatedSection key={service.title}>
                <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? "lg:flex-row-reverse" : ""}`}>
                  <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                    <div className="relative rounded-2xl overflow-hidden shadow-xl">
                      <Image
                        src={service.image}
                        alt={service.title}
                        width={600}
                        height={400}
                        className="w-full h-[400px] object-cover"
                      />
                    </div>
                  </div>
                  <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                    <div className="w-14 h-14 rounded-xl bg-copper-600/10 flex items-center justify-center mb-6">
                      <service.icon className="h-7 w-7 text-copper-600" />
                    </div>
                    <h2 className="text-3xl font-bold text-graphite-900 font-display mb-4">{service.title}</h2>
                    <p className="text-metallic-600 leading-relaxed mb-6">{service.desc}</p>
                    <ul className="space-y-3 mb-8">
                      {service.features.map((feature) => (
                        <li key={feature} className="flex items-center gap-3 text-metallic-700">
                          <div className="w-2 h-2 rounded-full bg-copper-500" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <Link
                      href="/request-inspection"
                      className="inline-flex items-center gap-2 bg-copper-600 hover:bg-copper-700 text-white px-6 py-3 rounded-xl font-semibold transition-all"
                    >
                      اطلب الخدمة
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
