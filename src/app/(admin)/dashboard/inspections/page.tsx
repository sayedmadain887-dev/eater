"use client";

import { useState } from "react";
import { Search, CheckCircle2, XCircle, Clock, MapPin, Phone, User } from "lucide-react";

const mockInspections = [
  { id: "#INS-001", name: "أحمد محمود", phone: "01001234567", area: "التجمع الخامس", serviceType: "تركيب شبابيك جديدة", status: "pending", date: "2026-08-15" },
  { id: "#INS-002", name: "سارة عبدالله", phone: "01112345678", area: "6 أكتوبر", serviceType: "صيانة أبواب", status: "confirmed", date: "2026-08-14" },
  { id: "#INS-003", name: "محمد علي", phone: "01223456789", area: "مدينة نصر", serviceType: "استشارة فنية", status: "completed", date: "2026-08-12" },
  { id: "#INS-004", name: "نورا حسين", phone: "01534567890", area: "المعادي", serviceType: "تركيب سلك بليسي", status: "pending", date: "2026-08-10" },
  { id: "#INS-005", name: "خالد سامي", phone: "01045678901", area: "الهرم", serviceType: "تغيير زجاج", status: "cancelled", date: "2026-08-08" },
];

const statusConfig = {
  pending: { label: "قيد المراجعة", color: "bg-amber-100 text-amber-700", icon: Clock },
  confirmed: { label: "تم التأكيد", color: "bg-blue-100 text-blue-700", icon: CheckCircle2 },
  completed: { label: "تم التنفيذ", color: "bg-green-100 text-green-700", icon: CheckCircle2 },
  cancelled: { label: "ملغي", color: "bg-red-100 text-red-700", icon: XCircle },
};

export default function AdminInspectionsPage() {
  const [search, setSearch] = useState("");
  const filtered = mockInspections.filter((i) =>
    i.name.toLowerCase().includes(search.toLowerCase()) ||
    i.area.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-graphite-900 font-display">طلبات المعاينة</h1>
        <p className="text-metallic-500 mt-1">إدارة طلبات المعاينة من العملاء</p>
      </div>

      <div className="bg-white rounded-2xl shadow-sm p-6">
        <div className="relative mb-6">
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-metallic-400" />
          <input
            type="text"
            placeholder="ابحث في الطلبات..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pr-10 pl-4 py-2.5 rounded-xl border border-graphite-200 focus:border-copper-500 focus:ring-2 focus:ring-copper-500/20 outline-none transition-all"
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-graphite-100">
                <th className="text-right py-3 px-4 text-sm font-medium text-metallic-500">رقم الطلب</th>
                <th className="text-right py-3 px-4 text-sm font-medium text-metallic-500">العميل</th>
                <th className="text-right py-3 px-4 text-sm font-medium text-metallic-500">المنطقة</th>
                <th className="text-right py-3 px-4 text-sm font-medium text-metallic-500">نوع الخدمة</th>
                <th className="text-right py-3 px-4 text-sm font-medium text-metallic-500">الحالة</th>
                <th className="text-right py-3 px-4 text-sm font-medium text-metallic-500">التاريخ</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((item) => {
                const status = statusConfig[item.status as keyof typeof statusConfig];
                return (
                  <tr key={item.id} className="border-b border-graphite-50 hover:bg-graphite-50/50 transition-colors">
                    <td className="py-3 px-4 text-sm font-medium text-graphite-900">{item.id}</td>
                    <td className="py-3 px-4">
                      <div>
                        <p className="font-medium text-graphite-900 text-sm">{item.name}</p>
                        <p className="text-xs text-metallic-500 flex items-center gap-1">
                          <Phone className="h-3 w-3" /> {item.phone}
                        </p>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-sm text-metallic-600">
                      <span className="flex items-center gap-1">
                        <MapPin className="h-3 w-3" /> {item.area}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-sm text-metallic-600">{item.serviceType}</td>
                    <td className="py-3 px-4">
                      <span className={`flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold ${status.color}`}>
                        <status.icon className="h-3 w-3" />
                        {status.label}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-sm text-metallic-500">{item.date}</td>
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
