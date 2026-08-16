"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Eye } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import AnimatedSection from "@/components/ui/AnimatedSection";
import { products } from "@/data/mock";

const categories = [
  { name: "الكل", value: "all" },
  { name: "شبابيك", value: "windows" },
  { name: "أبواب", value: "doors" },
  { name: "زجاج", value: "glass" },
  { name: "إكسسوارات", value: "accessories" },
];

export default function ProductsSection() {
  return (
    <section className="py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="منتجاتنا"
          subtitle="تصفح مجموعتنا"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.slice(0, 6).map((product, index) => (
            <AnimatedSection key={product.id} delay={0.1 * index}>
              <motion.div
                whileHover={{ y: -5 }}
                className="group bg-white rounded-2xl overflow-hidden shadow-lg shadow-graphite-900/5 hover:shadow-xl hover:shadow-graphite-900/10 transition-all border border-graphite-100"
              >
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={product.images[0]}
                    alt={product.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-graphite-950/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity translate-y-4 group-hover:translate-y-0">
                    <Link
                      href={`/products/${product.slug}`}
                      className="flex items-center gap-2 bg-white text-graphite-900 px-4 py-2 rounded-lg text-sm font-semibold hover:bg-copper-50 transition-colors"
                    >
                      <Eye className="h-4 w-4" />
                      عرض التفاصيل
                    </Link>
                  </div>
                  {product.sector && (
                    <span className="absolute top-4 right-4 px-3 py-1 bg-copper-600 text-white text-xs font-semibold rounded-full">
                      {product.sector}
                    </span>
                  )}
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-bold text-graphite-900 mb-2 font-display">{product.name}</h3>
                  <p className="text-sm text-metallic-500 line-clamp-2">{product.description}</p>
                  {product.colors && (
                    <div className="flex items-center gap-2 mt-3">
                      <span className="text-xs text-metallic-400">الألوان:</span>
                      <div className="flex gap-1">
                        {product.colors.map((color) => (
                          <span
                            key={color}
                            className="text-xs px-2 py-0.5 bg-graphite-100 text-graphite-700 rounded-full"
                          >
                            {color}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection delay={0.4} className="text-center mt-12">
          <Link
            href="/products"
            className="group inline-flex items-center gap-2 bg-graphite-900 hover:bg-graphite-800 text-white px-8 py-4 rounded-xl text-lg font-semibold transition-all hover:shadow-xl hover:-translate-y-0.5"
          >
            شوف كل المنتجات
            <ArrowLeft className="h-5 w-5 group-hover:-translate-x-1 transition-transform" />
          </Link>
        </AnimatedSection>
      </div>
    </section>
  );
}
