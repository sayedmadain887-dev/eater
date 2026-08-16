"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin, Maximize2, Box, ArrowLeft, Phone, CheckCircle2 } from "lucide-react";
import { projects } from "@/data/mock";
import { notFound } from "next/navigation";

export default function ProjectDetailPage({ params }: { params: { slug: string } }) {
  const project = projects.find((p) => p.slug === params.slug && p.isActive);
  if (!project) return notFound();

  const [selectedImage, setSelectedImage] = useState(0);

  return (
    <div className="pt-20">
      {/* Breadcrumb */}
      <div className="bg-graphite-50 py-4">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-sm text-metallic-500">
            <Link href="/" className="hover:text-copper-600 transition-colors">الرئيسية</Link>
            <span>/</span>
            <Link href="/projects" className="hover:text-copper-600 transition-colors">أعمالنا</Link>
            <span>/</span>
            <span className="text-graphite-900 font-medium">{project.name}</span>
          </div>
        </div>
      </div>

      {/* Hero */}
      <section className="relative h-[500px]">
        <Image
          src={project.images[0]}
          alt={project.name}
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-graphite-950 via-graphite-950/60 to-transparent" />
        <div className="absolute bottom-0 right-0 left-0 p-8">
          <div className="mx-auto max-w-7xl">
            <span className="inline-block px-3 py-1 bg-copper-600 text-white text-sm font-semibold rounded-full mb-4">
              {project.type}
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-white font-display mb-4">{project.name}</h1>
            <div className="flex items-center gap-6 text-metallic-200">
              <span className="flex items-center gap-2">
                <MapPin className="h-5 w-5" />
                {project.location}
              </span>
              <span className="flex items-center gap-2">
                <Maximize2 className="h-5 w-5" />
                {project.area}
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-12">
              {/* Description */}
              <div>
                <h2 className="text-2xl font-bold text-graphite-900 font-display mb-4">نبذة عن المشروع</h2>
                <p className="text-metallic-600 leading-relaxed">{project.description}</p>
              </div>

              {/* Gallery */}
              {project.images.length > 1 && (
                <div>
                  <h2 className="text-2xl font-bold text-graphite-900 font-display mb-6">معرض الصور</h2>
                  <div className="relative rounded-2xl overflow-hidden aspect-[16/9] mb-4">
                    <Image
                      src={project.images[selectedImage]}
                      alt=""
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="flex gap-2">
                    {project.images.map((img, i) => (
                      <button
                        key={i}
                        onClick={() => setSelectedImage(i)}
                        className={`relative w-24 h-20 rounded-lg overflow-hidden ${selectedImage === i ? "ring-2 ring-copper-600" : ""}`}
                      >
                        <Image src={img} alt="" fill className="object-cover" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Technical Details */}
              <div>
                <h2 className="text-2xl font-bold text-graphite-900 font-display mb-6">التفاصيل الفنية</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {project.windows && (
                    <div className="p-4 bg-graphite-50 rounded-xl">
                      <span className="text-sm text-metallic-500">عدد الشبابيك:</span>
                      <span className="mr-2 font-bold text-graphite-900">{project.windows}</span>
                    </div>
                  )}
                  {project.doors && (
                    <div className="p-4 bg-graphite-50 rounded-xl">
                      <span className="text-sm text-metallic-500">عدد الأبواب:</span>
                      <span className="mr-2 font-bold text-graphite-900">{project.doors}</span>
                    </div>
                  )}
                  {project.glass && (
                    <div className="p-4 bg-graphite-50 rounded-xl">
                      <span className="text-sm text-metallic-500">نوع الزجاج:</span>
                      <span className="mr-2 font-bold text-graphite-900">{project.glass}</span>
                    </div>
                  )}
                  {project.sector && (
                    <div className="p-4 bg-graphite-50 rounded-xl">
                      <span className="text-sm text-metallic-500">القطاع:</span>
                      <span className="mr-2 font-bold text-graphite-900">{project.sector}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Materials */}
              {project.materials && (
                <div>
                  <h2 className="text-2xl font-bold text-graphite-900 font-display mb-4">المواد المستخدمة</h2>
                  <div className="flex flex-wrap gap-3">
                    {project.materials.map((m) => (
                      <span key={m} className="flex items-center gap-2 px-4 py-2 bg-copper-50 text-copper-700 rounded-full font-medium">
                        <CheckCircle2 className="h-4 w-4" />
                        {m}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar CTA */}
            <div>
              <div className="bg-graphite-50 rounded-2xl p-6 sticky top-24">
                <h3 className="font-bold text-graphite-900 mb-4 font-display text-xl">عايز تعمل حاجة مشابهة؟</h3>
                <p className="text-metallic-600 mb-6">اطلب معاينة مجانية وهنساعدك تختار الأنظمة والمواصفات المناسبة لمشروعك.</p>
                <Link
                  href="/request-inspection"
                  className="flex items-center justify-center gap-2 w-full bg-copper-600 hover:bg-copper-700 text-white py-4 rounded-xl font-semibold transition-all mb-4"
                >
                  <Phone className="h-5 w-5" />
                  اطلب معاينة
                </Link>
                <Link
                  href="/projects"
                  className="flex items-center justify-center gap-2 w-full border border-graphite-200 hover:border-copper-500 text-graphite-700 py-3 rounded-xl font-semibold transition-all"
                >
                  <ArrowLeft className="h-4 w-4" />
                  شوف مشاريع تانية
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
