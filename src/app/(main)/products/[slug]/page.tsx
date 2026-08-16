"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Phone, Ruler, Palette, Layers, Box } from "lucide-react";
import { products } from "@/data/mock";
import { notFound } from "next/navigation";

export default function ProductDetailPage({ params }: { params: { slug: string } }) {
  const product = products.find((p) => p.slug === params.slug && p.isActive);
  if (!product) return notFound();

  const [selectedImage, setSelectedImage] = useState(0);

  return (
    <div className="pt-20">
      {/* Breadcrumb */}
      <div className="bg-graphite-50 py-4">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-sm text-metallic-500">
            <Link href="/" className="hover:text-copper-600 transition-colors">الرئيسية</Link>
            <span>/</span>
            <Link href="/products" className="hover:text-copper-600 transition-colors">المنتجات</Link>
            <span>/</span>
            <span className="text-graphite-900 font-medium">{product.name}</span>
          </div>
        </div>
      </div>

      <section className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Images */}
            <div>
              <div className="relative rounded-2xl overflow-hidden shadow-lg mb-4 aspect-[4/3]">
                <Image
                  src={product.images[selectedImage]}
                  alt={product.name}
                  fill
                  className="object-cover"
                />
              </div>
              {product.images.length > 1 && (
                <div className="flex gap-2">
                  {product.images.map((img, i) => (
                    <button
                      key={i}
                      onClick={() => setSelectedImage(i)}
                      className={`relative w-20 h-20 rounded-lg overflow-hidden ${selectedImage === i ? "ring-2 ring-copper-600" : ""}`}
                    >
                      <Image src={img} alt="" fill className="object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Details */}
            <div>
              {product.sector && (
                <span className="inline-block px-3 py-1 bg-copper-600/10 text-copper-600 text-sm font-semibold rounded-full mb-4">
                  {product.sector}
                </span>
              )}
              <h1 className="text-3xl md:text-4xl font-bold text-graphite-900 font-display mb-4">{product.name}</h1>
              <p className="text-metallic-600 leading-relaxed mb-8">{product.description}</p>

              {/* Specs */}
              <div className="space-y-4 mb-8">
                {product.dimensions && (
                  <div className="flex items-center gap-3 p-4 bg-graphite-50 rounded-xl">
                    <Ruler className="h-5 w-5 text-copper-600" />
                    <div>
                      <span className="text-sm text-metallic-500">المقاسات:</span>
                      <span className="mr-2 font-semibold text-graphite-900">
                        {product.dimensions.width} × {product.dimensions.height} سم
                      </span>
                    </div>
                  </div>
                )}
                {product.glassType && (
                  <div className="flex items-center gap-3 p-4 bg-graphite-50 rounded-xl">
                    <Layers className="h-5 w-5 text-copper-600" />
                    <div>
                      <span className="text-sm text-metallic-500">نوع الزجاج:</span>
                      <span className="mr-2 font-semibold text-graphite-900">{product.glassType}</span>
                    </div>
                  </div>
                )}
                {product.glassThickness && (
                  <div className="flex items-center gap-3 p-4 bg-graphite-50 rounded-xl">
                    <Box className="h-5 w-5 text-copper-600" />
                    <div>
                      <span className="text-sm text-metallic-500">سمك الزجاج:</span>
                      <span className="mr-2 font-semibold text-graphite-900">{product.glassThickness}</span>
                    </div>
                  </div>
                )}
                {product.openingType && (
                  <div className="flex items-center gap-3 p-4 bg-graphite-50 rounded-xl">
                    <Box className="h-5 w-5 text-copper-600" />
                    <div>
                      <span className="text-sm text-metallic-500">نوع الفتح:</span>
                      <span className="mr-2 font-semibold text-graphite-900">{product.openingType}</span>
                    </div>
                  </div>
                )}
                {product.panels && (
                  <div className="flex items-center gap-3 p-4 bg-graphite-50 rounded-xl">
                    <Box className="h-5 w-5 text-copper-600" />
                    <div>
                      <span className="text-sm text-metallic-500">عدد الألواح:</span>
                      <span className="mr-2 font-semibold text-graphite-900">{product.panels}</span>
                    </div>
                  </div>
                )}
                {product.colors && (
                  <div className="flex items-center gap-3 p-4 bg-graphite-50 rounded-xl">
                    <Palette className="h-5 w-5 text-copper-600" />
                    <div>
                      <span className="text-sm text-metallic-500">الألوان المتاحة:</span>
                      <span className="mr-2 font-semibold text-graphite-900">{product.colors.join("، ")}</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Features */}
              {product.features && (
                <div className="mb-8">
                  <h3 className="font-bold text-graphite-900 mb-3">المميزات:</h3>
                  <ul className="space-y-2">
                    {product.features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-metallic-600">
                        <div className="w-2 h-2 rounded-full bg-copper-500" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* CTA */}
              <Link
                href="/request-inspection"
                className="inline-flex items-center gap-2 bg-copper-600 hover:bg-copper-700 text-white px-8 py-4 rounded-xl text-lg font-semibold transition-all hover:shadow-lg"
              >
                <Phone className="h-5 w-5" />
                اطلب معاينة
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
