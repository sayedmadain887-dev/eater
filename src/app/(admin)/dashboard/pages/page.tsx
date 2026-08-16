"use client";

import { Pencil, Eye, FileText } from "lucide-react";

const pages = [
  { name: "الرئيسية", slug: "/", sections: 10, lastUpdated: "2026-08-15" },
  { name: "من نحن", slug: "/about", sections: 3, lastUpdated: "2026-08-14" },
  { name: "خدماتنا", slug: "/services", sections: 6, lastUpdated: "2026-08-14" },
  { name: "منتجاتنا", slug: "/products", sections: 1, lastUpdated: "2026-08-13" },
  { name: "القطاعات", slug: "/sectors", sections: 4, lastUpdated: "2026-08-13" },
  { name: "أعمالنا", slug: "/projects", sections: 1, lastUpdated: "2026-08-12" },
  { name: "الصيانة", slug: "/maintenance", sections: 6, lastUpdated: "2026-08-12" },
  { name: "زورنا", slug: "/visit-workshop", sections: 2, lastUpdated: "2026-08-11" },
  { name: "تواصل معنا", slug: "/contact", sections: 2, lastUpdated: "2026-08-11" },
  { name: "الأسئلة الشائعة", slug: "/faq", sections: 1, lastUpdated: "2026-08-10" },
];

export default function AdminPagesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-graphite-900 font-display">الصفحات</h1>
        <p className="text-metallic-500 mt-1">إدارة محتوى صفحات الموقع</p>
      </div>

      <div className="bg-white rounded-2xl shadow-sm p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {pages.map((page) => (
            <div key={page.slug} className="p-5 bg-graphite-50 rounded-xl hover:bg-copper-50 transition-colors group">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center text-copper-600">
                    <FileText className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-bold text-graphite-900">{page.name}</p>
                    <p className="text-sm text-metallic-500">{page.sections} أقسام</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button className="p-2 hover:bg-white text-blue-600 rounded-lg transition-colors opacity-0 group-hover:opacity-100">
                    <Eye className="h-4 w-4" />
                  </button>
                  <button className="p-2 hover:bg-white text-amber-600 rounded-lg transition-colors opacity-0 group-hover:opacity-100">
                    <Pencil className="h-4 w-4" />
                  </button>
                </div>
              </div>
              <p className="text-xs text-metallic-400 mt-3">آخر تحديث: {page.lastUpdated}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
