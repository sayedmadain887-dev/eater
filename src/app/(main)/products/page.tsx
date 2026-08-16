"use client";

import { useState } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Search, Filter, Eye, SlidersHorizontal } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import AnimatedSection from "@/components/ui/AnimatedSection";
import { products } from "@/data/mock";

const categories = [
  { name: "الكل", value: "all" },
  { name: "شبابيك", value: "windows" },
  { name: "أبواب", value: "doors" },
  { name: "زجاج", value: "glass" },
  { name: "زجاج سيكوريت", value: "safety-glass" },
  { name: "إكسسوارات", value: "accessories" },
  { name: "سلك بليسي", value: "plisse" },
];

export default function ProductsPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [showFilters, setShowFilters] = useState(false);

  const filtered = products.filter((p) => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.description.toLowerCase().includes(search.toLowerCase());
    const matchCategory = category === "all" || p.category === category;
    return matchSearch && matchCategory && p.isActive;
  });

  return (
    <div className="pt-20">
      <section className="relative py-24 bg-graphite-950">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-r from-graphite-950 via-graphite-950/95 to-graphite-900/80" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block px-4 py-1.5 rounded-full bg-copper-600/10 text-copper-400 text-sm font-semibold mb-6">
            منتجاتنا
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white font-display mb-6">
            شبابيك وأبواب بجودة عالية
          </h1>
          <p className="text-xl text-metallic-300 max-w-2xl mx-auto">
            تصفح مجموعتنا من المنتجات واختار اللي يناسبك
          </p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Search & Filter */}
          <AnimatedSection>
            <div className="mb-10">
              <div className="flex flex-col md:flex-row gap-4 items-center">
                <div className="relative flex-1 w-full">
                  <Search className="absolute right-4 top-1/2 -translate-y-1/2 h-5 w-5 text-metallic-400" />
                  <input
                    type="text"
                    placeholder="ابحث في المنتجات..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full pr-12 pl-4 py-3 rounded-xl border border-graphite-200 focus:border-copper-500 focus:ring-2 focus:ring-copper-500/20 outline-none transition-all"
                  />
                </div>
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className="flex items-center gap-2 px-6 py-3 rounded-xl border border-graphite-200 hover:border-copper-500 transition-colors"
                >
                  <SlidersHorizontal className="h-5 w-5" />
                  <span>فلترة</span>
                </button>
              </div>

              {showFilters && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {categories.map((cat) => (
                    <button
                      key={cat.value}
                      onClick={() => setCategory(cat.value)}
                      className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                        category === cat.value
                          ? "bg-copper-600 text-white"
                          : "bg-graphite-100 text-graphite-700 hover:bg-graphite-200"
                      }`}
                    >
                      {cat.name}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </AnimatedSection>

          {/* Products Grid */}
          {filtered.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((product, index) => (
                <AnimatedSection key={product.id} delay={0.05 * index}>
                  <Link href={`/products/${product.slug}`}>
                    <div className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all border border-graphite-100">
                      <div className="relative h-64 overflow-hidden">
                        <Image
                          src={product.images[0]}
                          alt={product.name}
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-graphite-950/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                        <div className="absolute bottom-4 left-4 right-4 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all translate-y-4 group-hover:translate-y-0">
                          <span className="flex items-center gap-2 bg-white text-graphite-900 px-4 py-2 rounded-lg text-sm font-semibold">
                            <Eye className="h-4 w-4" />
                            عرض التفاصيل
                          </span>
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
                                <span key={color} className="text-xs px-2 py-0.5 bg-graphite-100 text-graphite-700 rounded-full">
                                  {color}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </Link>
                </AnimatedSection>
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <Search className="h-16 w-16 text-metallic-300 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-graphite-900 mb-2">مفيش منتجات مطابقة</h3>
              <p className="text-metallic-500">جرب تغير كلمة البحث أو الفلتر</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
