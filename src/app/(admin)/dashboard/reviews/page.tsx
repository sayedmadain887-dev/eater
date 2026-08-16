"use client";

import { useState } from "react";
import { Search, Star, Eye, Trash2, ToggleLeft, ToggleRight } from "lucide-react";
import { reviews } from "@/data/mock";

export default function AdminReviewsPage() {
  const [search, setSearch] = useState("");
  const filtered = reviews.filter((r) => r.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-graphite-900 font-display">آراء العملاء</h1>
        <p className="text-metallic-500 mt-1">إدارة التقييمات والآراء</p>
      </div>

      <div className="bg-white rounded-2xl shadow-sm p-6">
        <div className="relative mb-6">
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-metallic-400" />
          <input
            type="text"
            placeholder="ابحث في الآراء..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pr-10 pl-4 py-2.5 rounded-xl border border-graphite-200 focus:border-copper-500 focus:ring-2 focus:ring-copper-500/20 outline-none transition-all"
          />
        </div>

        <div className="space-y-4">
          {filtered.map((review) => (
            <div key={review.id} className="p-5 bg-graphite-50 rounded-xl">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-copper-100 flex items-center justify-center text-copper-700 font-bold">
                    {review.name[0]}
                  </div>
                  <div>
                    <p className="font-bold text-graphite-900">{review.name}</p>
                    <div className="flex items-center gap-1 mt-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className={`h-4 w-4 ${i < review.rating ? "text-amber-400 fill-amber-400" : "text-metallic-300"}`} />
                      ))}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button className="p-2 hover:bg-blue-50 text-blue-600 rounded-lg transition-colors">
                    <Eye className="h-4 w-4" />
                  </button>
                  <button className="p-2 hover:bg-red-50 text-red-600 rounded-lg transition-colors">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
              <p className="text-metallic-600 mt-3 leading-relaxed">{review.comment}</p>
              {review.project && (
                <p className="text-sm text-copper-600 mt-2">{review.project}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
