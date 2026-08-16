"use client";

import { useState } from "react";
import { Plus, Search, Pencil, Trash2, Eye } from "lucide-react";
import { faqs } from "@/data/mock";

export default function AdminFAQsPage() {
  const [search, setSearch] = useState("");
  const filtered = faqs.filter((f) => f.question.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-graphite-900 font-display">الأسئلة الشائعة</h1>
          <p className="text-metallic-500 mt-1">إدارة الأسئلة والأجوبة</p>
        </div>
        <button className="flex items-center gap-2 bg-copper-600 hover:bg-copper-700 text-white px-5 py-2.5 rounded-xl font-semibold transition-all">
          <Plus className="h-5 w-5" />
          إضافة سؤال
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm p-6">
        <div className="relative mb-6">
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-metallic-400" />
          <input
            type="text"
            placeholder="ابحث في الأسئلة..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pr-10 pl-4 py-2.5 rounded-xl border border-graphite-200 focus:border-copper-500 focus:ring-2 focus:ring-copper-500/20 outline-none transition-all"
          />
        </div>

        <div className="space-y-3">
          {filtered.map((faq) => (
            <div key={faq.id} className="p-5 bg-graphite-50 rounded-xl">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <p className="font-bold text-graphite-900 mb-2">{faq.question}</p>
                  <p className="text-metallic-600 text-sm leading-relaxed">{faq.answer}</p>
                  <div className="flex items-center gap-3 mt-3">
                    <span className="text-xs px-2 py-1 bg-copper-100 text-copper-700 rounded-full">{faq.category}</span>
                    <span className="text-xs text-metallic-400">الترتيب: {faq.order}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 mr-4">
                  <button className="p-2 hover:bg-blue-50 text-blue-600 rounded-lg transition-colors"><Eye className="h-4 w-4" /></button>
                  <button className="p-2 hover:bg-amber-50 text-amber-600 rounded-lg transition-colors"><Pencil className="h-4 w-4" /></button>
                  <button className="p-2 hover:bg-red-50 text-red-600 rounded-lg transition-colors"><Trash2 className="h-4 w-4" /></button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
