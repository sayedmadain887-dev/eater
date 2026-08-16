"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Box, ArrowLeft } from "lucide-react";
import { sectors, products } from "@/data/mock";
import { notFound } from "next/navigation";

export default function SectorDetailPage({ params }: { params: { slug: string } }) {
  const sector = sectors.find((s) => s.slug === params.slug && s.isActive);
  if (!sector) return notFound();

  const relatedProducts = products.filter((p) => sector.relatedProducts.includes(p.id));

  return (
    <div className="pt-20">
      {/* Breadcrumb */}
      <div className="bg-graphite-50 py-4">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-sm text-metallic-500">
            <Link href="/" className="hover:text-copper-600 transition-colors">الرئيسية</Link>
            <span>/</span>
            <Link href="/sectors" className="hover:text-copper-600 transition-colors">القطاعات</Link>
            <span>/</span>
            <span className="text-graphite-900 font-medium">{sector.name}</span>
          </div>
        </div>
      </div>

      {/* Hero */}
      <section className="relative h-[500px]">
        <Image
          src={sector.image}
          alt={sector.name}
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-graphite-950 via-graphite-950/60 to-transparent" />
        <div className="absolute bottom-0 right-0 left-0 p-8">
          <div className="mx-auto max-w-7xl">
            <h1 className="text-4xl md:text-5xl font-bold text-white font-display mb-4">{sector.name}</h1>
            <p className="text-xl text-metallic-200 max-w-2xl">{sector.description}</p>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-12">
              {/* Features */}
              <div>
                <h2 className="text-2xl font-bold text-graphite-900 font-display mb-6">المميزات</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {sector.features.map((f) => (
                    <div key={f} className="flex items-start gap-3 p-4 bg-graphite-50 rounded-xl">
                      <CheckCircle2 className="h-5 w-5 text-copper-600 mt-0.5 shrink-0" />
                      <span className="text-metallic-700">{f}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Applications */}
              <div>
                <h2 className="text-2xl font-bold text-graphite-900 font-display mb-6">الاستخدامات</h2>
                <div className="flex flex-wrap gap-3">
                  {sector.applications.map((app) => (
                    <span key={app} className="px-4 py-2 bg-copper-50 text-copper-700 font-medium rounded-full">
                      {app}
                    </span>
                  ))}
                </div>
              </div>

              {/* Gallery */}
              {sector.gallery.length > 0 && (
                <div>
                  <h2 className="text-2xl font-bold text-graphite-900 font-display mb-6">معرض الصور</h2>
                  <div className="grid grid-cols-2 gap-4">
                    {sector.gallery.map((img, i) => (
                      <div key={i} className="relative rounded-xl overflow-hidden aspect-[4/3]">
                        <Image src={img} alt="" fill className="object-cover" />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div>
              <div className="bg-graphite-50 rounded-2xl p-6 sticky top-24">
                <h3 className="font-bold text-graphite-900 mb-4 font-display">منتجات متعلقة</h3>
                {relatedProducts.length > 0 ? (
                  <div className="space-y-4">
                    {relatedProducts.map((product) => (
                      <Link key={product.id} href={`/products/${product.slug}`}>
                        <div className="flex items-center gap-3 p-3 bg-white rounded-xl hover:shadow-md transition-shadow">
                          <div className="relative w-16 h-16 rounded-lg overflow-hidden shrink-0">
                            <Image src={product.images[0]} alt={product.name} fill className="object-cover" />
                          </div>
                          <div>
                            <h4 className="font-semibold text-graphite-900 text-sm">{product.name}</h4>
                            <span className="text-xs text-copper-600">عرض التفاصيل</span>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-metallic-500">مفيش منتجات متعلقة حالياً</p>
                )}

                <div className="mt-6 pt-6 border-t border-graphite-200">
                  <Link
                    href="/request-inspection"
                    className="flex items-center justify-center gap-2 w-full bg-copper-600 hover:bg-copper-700 text-white py-3 rounded-xl font-semibold transition-all"
                  >
                    <Box className="h-4 w-4" />
                    اطلب معاينة
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
