"use client";

import Link from "next/link";
import {
  LayoutDashboard, ClipboardList, Wrench, CalendarDays, Users,
  Package, Star, TrendingUp, DollarSign, Eye
} from "lucide-react";

const stats = [
  { label: "طلبات المعاينة", value: "12", icon: ClipboardList, color: "bg-copper-50 text-copper-700", change: "+3" },
  { label: "طلبات الصيانة", value: "8", icon: Wrench, color: "bg-blue-50 text-blue-700", change: "+2" },
  { label: "حجوزات الزيارة", value: "5", icon: CalendarDays, color: "bg-green-50 text-green-700", change: "+1" },
  { label: "العملاء", value: "156", icon: Users, color: "bg-purple-50 text-purple-700", change: "+12" },
  { label: "المنتجات", value: "24", icon: Package, color: "bg-amber-50 text-amber-700", change: "+3" },
  { label: "الآراء", value: "48", icon: Star, color: "bg-pink-50 text-pink-700", change: "+8" },
];

const recentOrders = [
  { id: "#ORD-001", name: "أحمد محمود", type: "معاينة", status: "قيد المراجعة", date: "2026-08-14", statusColor: "bg-amber-100 text-amber-700" },
  { id: "#ORD-002", name: "سارة عبدالله", type: "صيانة", status: "تم التنفيذ", date: "2026-08-13", statusColor: "bg-green-100 text-green-700" },
  { id: "#ORD-003", name: "محمد علي", type: "معاينة", status: "تم التأكيد", date: "2026-08-12", statusColor: "bg-blue-100 text-blue-700" },
  { id: "#ORD-004", name: "نورا حسين", type: "زيارة", status: "قيد المراجعة", date: "2026-08-11", statusColor: "bg-amber-100 text-amber-700" },
  { id: "#ORD-005", name: "خالد سامي", type: "صيانة", status: "قيد التنفيذ", date: "2026-08-10", statusColor: "bg-orange-100 text-orange-700" },
];

export default function AdminDashboardPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-graphite-900 font-display">لوحة التحكم</h1>
        <p className="text-metallic-500 mt-1">نظرة عامة على أداء الموقع</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {stats.map((stat) => (
          <div key={stat.label} className={`${stat.color} rounded-2xl p-6`}>
            <div className="flex items-center justify-between mb-4">
              <stat.icon className="h-8 w-8 opacity-60" />
              <span className="text-xs font-semibold bg-white/60 px-2 py-1 rounded-full">{stat.change} هذا الشهر</span>
            </div>
            <p className="text-3xl font-bold">{stat.value}</p>
            <p className="text-sm mt-1 opacity-80">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Recent Orders */}
      <div className="bg-white rounded-2xl shadow-sm p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-bold text-graphite-900 font-display">آخر الطلبات</h2>
          <Link href="/dashboard/inspections" className="text-sm text-copper-600 hover:text-copper-700 font-medium">
            عرض الكل
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-graphite-100">
                <th className="text-right py-3 px-4 text-sm font-medium text-metallic-500">رقم الطلب</th>
                <th className="text-right py-3 px-4 text-sm font-medium text-metallic-500">العميل</th>
                <th className="text-right py-3 px-4 text-sm font-medium text-metallic-500">النوع</th>
                <th className="text-right py-3 px-4 text-sm font-medium text-metallic-500">الحالة</th>
                <th className="text-right py-3 px-4 text-sm font-medium text-metallic-500">التاريخ</th>
              </tr>
            </thead>
            <tbody>
              {recentOrders.map((order) => (
                <tr key={order.id} className="border-b border-graphite-50 hover:bg-graphite-50/50 transition-colors">
                  <td className="py-3 px-4 text-sm font-medium text-graphite-900">{order.id}</td>
                  <td className="py-3 px-4 text-sm text-metallic-600">{order.name}</td>
                  <td className="py-3 px-4 text-sm text-metallic-600">{order.type}</td>
                  <td className="py-3 px-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${order.statusColor}`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-sm text-metallic-500">{order.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "إضافة منتج", href: "/dashboard/products", icon: Package, color: "bg-copper-600 hover:bg-copper-700" },
          { label: "إضافة مشروع", href: "/dashboard/projects", icon: TrendingUp, color: "bg-graphite-800 hover:bg-graphite-900" },
          { label: "رفع ميديا", href: "/dashboard/media", icon: Eye, color: "bg-blue-600 hover:bg-blue-700" },
          { label: "الإعدادات", href: "/dashboard/settings", icon: DollarSign, color: "bg-green-600 hover:bg-green-700" },
        ].map((action) => (
          <Link key={action.href} href={action.href}>
            <div className={`${action.color} text-white rounded-2xl p-6 transition-all hover:shadow-lg`}>
              <action.icon className="h-6 w-6 mb-3" />
              <p className="font-semibold">{action.label}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
