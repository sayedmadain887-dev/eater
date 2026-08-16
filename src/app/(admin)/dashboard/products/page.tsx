"use client";

import { useState } from "react";
import Link from "next/link";
import { Plus, Search, Pencil, Trash2, Eye, Filter } from "lucide-react";
import { products } from "@/data/mock";

export default function AdminProductsPage() {
  const [search, setSearch] = useState("");
  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.description.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-graphite-900 font-display">المنتجات</h1>
          <p className="text-metallic-500 mt-1">إدارة منتجات الموقع</p>
        </div>
        <button className="flex items-center gap-2 bg-copper-600 hover:bg-copper-700 text-white px-5 py-2.5 rounded-xl font-semibold transition-all">
          <Plus className="h-5 w-5" />
          إضافة منتج
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm p-6">
        <div className="flex items-center gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-metallic-400" />
            <input
              type="text"
              placeholder="ابحث في المنتجات..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pr-10 pl-4 py-2.5 rounded-xl border border-graphite-200 focus:border-copper-500 focus:ring-2 focus:ring-copper-500/20 outline-none transition-all"
            />
          </div>
          <button className="flex items-center gap-2 px-4 py-2.5 border border-graphite-200 rounded-xl hover:border-copper-500 transition-colors">
            <Filter className="h-5 w-5" />
            فلترة
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-graphite-100">
                <th className="text-right py-3 px-4 text-sm font-medium text-metallic-500">المنتج</th>
                <th className="text-right py-3 px-4 text-sm font-medium text-metallic-500">القسم</th>
                <th className="text-right py-3 px-4 text-sm font-medium text-metallic-500">القطاع</th>
                <th className="text-right py-3 px-4 text-sm font-medium text-metallic-500">الحالة</th>
                <th className="text-right py-3 px-4 text-sm font-medium text-metallic-500">الإجراءات</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((product) => (
                <tr key={product.id} className="border-b border-graphite-50 hover:bg-graphite-50/50 transition-colors">
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-graphite-100 flex items-center justify-center text-graphite-500 font-bold text-sm">
                        {product.name[0]}
                      </div>
                      <span className="font-medium text-graphite-900">{product.name}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-sm text-metallic-600">{product.category}</td>
                  <td className="py-3 px-4 text-sm text-metallic-600">{product.sector || "—"}</td>
                  <td className="py-3 px-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${product.isActive ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
                      {product.isActive ? "نشط" : "معطل"}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <button className="p-2 hover:bg-blue-50 text-blue-600 rounded-lg transition-colors">
                        <Eye className="h-4 w-4" />
                      </button>
                      <button className="p-2 hover:bg-amber-50 text-amber-600 rounded-lg transition-colors">
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button className="p-2 hover:bg-red-50 text-red-600 rounded-lg transition-colors">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
