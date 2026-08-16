"use client";

import { useState } from "react";
import { Search, CheckCircle2, XCircle, Clock, CalendarDays } from "lucide-react";

const mockVisits = [
  { id: "#VIS-001", name: "أحمد محمود", phone: "01001234567", visitReason: "معاينة منتجات", date: "2026-08-20", time: "10:00 ص", status: "pending" },
  { id: "#VIS-002", name: "سارة عبدالله", phone: "01112345678", visitReason: "استشارة فنية", date: "2026-08-18", time: "2:00 م", status: "confirmed" },
  { id: "#VIS-003", name: "محمد علي", phone: "01223456789", visitReason: "معاينة ورشة", date: "2026-08-15", time: "11:00 ص", status: "completed" },
];

const statusConfig = {
  pending: { label: "قيد المراجعة", color: "bg-amber-100 text-amber-700", icon: Clock },
  confirmed: { label: "تم التأكيد", color: "bg-blue-100 text-blue-700", icon: CheckCircle2 },
  completed: { label: "تمت الزيارة", color: "bg-green-100 text-green-700", icon: CheckCircle2 },
  cancelled: { label: "ملغية", color: "bg-red-100 text-red-700", icon: XCircle },
};

export default function AdminVisitsPage() {
  const [search, setSearch] = useState("");
  const filtered = mockVisits.filter((v) => v.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-graphite-900 font-display">حجوزات الزيارة</h1>
        <p className="text-metallic-500 mt-1">إدارة حجوزات زيارة الورشة</p>
      </div>

      <div className="bg-white rounded-2xl shadow-sm p-6">
        <div className="relative mb-6">
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-metallic-400" />
          <input
            type="text"
            placeholder="ابحث في الحجوزات..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pr-10 pl-4 py-2.5 rounded-xl border border-graphite-200 focus:border-copper-500 focus:ring-2 focus:ring-copper-500/20 outline-none transition-all"
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-graphite-100">
                <th className="text-right py-3 px-4 text-sm font-medium text-metallic-500">رقم الحجز</th>
                <th className="text-right py-3 px-4 text-sm font-medium text-metallic-500">العميل</th>
                <th className="text-right py-3 px-4 text-sm font-medium text-metallic-500">سبب الزيارة</th>
                <th className="text-right py-3 px-4 text-sm font-medium text-metallic-500">الموعد</th>
                <th className="text-right py-3 px-4 text-sm font-medium text-metallic-500">الحالة</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((item) => {
                const status = statusConfig[item.status as keyof typeof statusConfig];
                return (
                  <tr key={item.id} className="border-b border-graphite-50 hover:bg-graphite-50/50 transition-colors">
                    <td className="py-3 px-4 text-sm font-medium text-graphite-900">{item.id}</td>
                    <td className="py-3 px-4 text-sm text-graphite-900 font-medium">{item.name}</td>
                    <td className="py-3 px-4 text-sm text-metallic-600">{item.visitReason}</td>
                    <td className="py-3 px-4 text-sm text-metallic-600">
                      <span className="flex items-center gap-1">
                        <CalendarDays className="h-3 w-3" /> {item.date} - {item.time}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <span className={`flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold ${status.color}`}>
                        <status.icon className="h-3 w-3" />
                        {status.label}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
