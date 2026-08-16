"use client";

import { useState } from "react";
import { Upload, Search, Trash2, ImageIcon, Film, Grid3X3, List } from "lucide-react";

const mockMedia = [
  { id: "1", name: "صورة منتج 1", type: "image", url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=200&q=80", size: "2.4 MB" },
  { id: "2", name: "صورة منتج 2", type: "image", url: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=200&q=80", size: "1.8 MB" },
  { id: "3", name: "صورة مشروع", type: "image", url: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=200&q=80", size: "3.1 MB" },
  { id: "4", name: "فيديو تركيب", type: "video", url: "", size: "15.2 MB" },
];

export default function AdminMediaPage() {
  const [view, setView] = useState<"grid" | "list">("grid");
  const [search, setSearch] = useState("");

  const filtered = mockMedia.filter((m) => m.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-graphite-900 font-display">المكتبة الإعلامية</h1>
          <p className="text-metallic-500 mt-1">إدارة الصور والفيديوهات</p>
        </div>
        <button className="flex items-center gap-2 bg-copper-600 hover:bg-copper-700 text-white px-5 py-2.5 rounded-xl font-semibold transition-all">
          <Upload className="h-5 w-5" />
          رفع ملف
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-metallic-400" />
            <input
              type="text"
              placeholder="ابحث في الميديا..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pr-10 pl-4 py-2.5 rounded-xl border border-graphite-200 focus:border-copper-500 focus:ring-2 focus:ring-copper-500/20 outline-none transition-all"
            />
          </div>
          <div className="flex items-center gap-2 mr-4">
            <button onClick={() => setView("grid")} className={`p-2 rounded-lg transition-colors ${view === "grid" ? "bg-copper-100 text-copper-700" : "hover:bg-graphite-100"}`}>
              <Grid3X3 className="h-5 w-5" />
            </button>
            <button onClick={() => setView("list")} className={`p-2 rounded-lg transition-colors ${view === "list" ? "bg-copper-100 text-copper-700" : "hover:bg-graphite-100"}`}>
              <List className="h-5 w-5" />
            </button>
          </div>
        </div>

        {view === "grid" ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {filtered.map((item) => (
              <div key={item.id} className="group relative bg-graphite-50 rounded-xl overflow-hidden aspect-square">
                {item.type === "image" ? (
                  <img src={item.url} alt={item.name} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-graphite-100">
                    <Film className="h-10 w-10 text-metallic-400" />
                  </div>
                )}
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                  <button className="p-2 bg-white rounded-lg text-red-600 hover:bg-red-50 transition-colors">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
                <div className="absolute bottom-0 right-0 left-0 p-2 bg-gradient-to-t from-black/70 to-transparent">
                  <p className="text-white text-xs truncate">{item.name}</p>
                  <p className="text-white/70 text-xs">{item.size}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-graphite-100">
                  <th className="text-right py-3 px-4 text-sm font-medium text-metallic-500">الملف</th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-metallic-500">النوع</th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-metallic-500">الحجم</th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-metallic-500">الإجراءات</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((item) => (
                  <tr key={item.id} className="border-b border-graphite-50 hover:bg-graphite-50/50 transition-colors">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        {item.type === "image" ? <ImageIcon className="h-5 w-5 text-copper-600" /> : <Film className="h-5 w-5 text-blue-600" />}
                        <span className="font-medium text-graphite-900">{item.name}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-sm text-metallic-600">{item.type === "image" ? "صورة" : "فيديو"}</td>
                    <td className="py-3 px-4 text-sm text-metallic-600">{item.size}</td>
                    <td className="py-3 px-4">
                      <button className="p-2 hover:bg-red-50 text-red-600 rounded-lg transition-colors">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
