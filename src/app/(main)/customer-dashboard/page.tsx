"use client";

import Link from "next/link";
import { LayoutDashboard, ClipboardList, Wrench, Calendar, Settings, LogOut } from "lucide-react";

const menuItems = [
  { name: "الرئيسية", href: "/customer-dashboard", icon: LayoutDashboard },
  { name: "طلبات المعاينة", href: "/customer-dashboard/inspections", icon: ClipboardList },
  { name: "طلبات الصيانة", href: "/customer-dashboard/maintenance", icon: Wrench },
  { name: "حجوزات الزيارة", href: "/customer-dashboard/visits", icon: Calendar },
  { name: "الإعدادات", href: "/customer-dashboard/settings", icon: Settings },
];

export default function CustomerDashboardPage() {
  return (
    <div className="min-h-screen bg-graphite-50 pt-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-sm p-6 sticky top-24">
              <div className="flex items-center gap-3 mb-8 pb-6 border-b border-graphite-100">
                <div className="w-12 h-12 rounded-full bg-copper-600 flex items-center justify-center text-white font-bold">
                  م
                </div>
                <div>
                  <p className="font-bold text-graphite-900">محمد أحمد</p>
                  <p className="text-sm text-metallic-500">عميل</p>
                </div>
              </div>
              <nav className="space-y-1">
                {menuItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="flex items-center gap-3 px-4 py-3 rounded-xl text-graphite-700 hover:bg-graphite-50 transition-colors"
                  >
                    <item.icon className="h-5 w-5 text-metallic-400" />
                    <span className="font-medium">{item.name}</span>
                  </Link>
                ))}
              </nav>
              <div className="mt-8 pt-6 border-t border-graphite-100">
                <button className="flex items-center gap-3 px-4 py-3 rounded-xl text-red-600 hover:bg-red-50 transition-colors w-full">
                  <LogOut className="h-5 w-5" />
                  <span className="font-medium">تسجيل الخروج</span>
                </button>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-2xl shadow-sm p-8">
              <h1 className="text-2xl font-bold text-graphite-900 font-display mb-6">لوحة التحكم</h1>

              {/* Stats */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                {[
                  { label: "طلبات المعاينة", value: "3", color: "bg-copper-50 text-copper-700" },
                  { label: "طلبات الصيانة", value: "1", color: "bg-blue-50 text-blue-700" },
                  { label: "حجوزات الزيارة", value: "0", color: "bg-green-50 text-green-700" },
                ].map((stat) => (
                  <div key={stat.label} className={`${stat.color} rounded-xl p-6`}>
                    <p className="text-3xl font-bold">{stat.value}</p>
                    <p className="text-sm mt-1 opacity-80">{stat.label}</p>
                  </div>
                ))}
              </div>

              {/* Recent Activity */}
              <div>
                <h2 className="text-lg font-bold text-graphite-900 mb-4">آخر النشاطات</h2>
                <div className="space-y-3">
                  {[
                    { title: "طلب معاينة - شقة سكنية", date: "15 أغسطس 2026", status: "قيد المراجعة", statusColor: "bg-amber-100 text-amber-700" },
                    { title: "طلب صيانة - تغيير عجلات", date: "10 أغسطس 2026", status: "تم التنفيذ", statusColor: "bg-green-100 text-green-700" },
                    { title: "طلب معاينة - فيلا", date: "5 أغسطس 2026", status: "تم التأكيد", statusColor: "bg-blue-100 text-blue-700" },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center justify-between p-4 bg-graphite-50 rounded-xl">
                      <div>
                        <p className="font-semibold text-graphite-900">{item.title}</p>
                        <p className="text-sm text-metallic-500">{item.date}</p>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${item.statusColor}`}>
                        {item.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
