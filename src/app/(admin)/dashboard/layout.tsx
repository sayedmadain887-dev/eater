"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard, ShoppingCart, ClipboardList, Wrench, CalendarDays,
  Users, Package, Layers, Briefcase, FolderOpen, Star, HelpCircle,
  FileText, Settings, Image, Menu, X, LogOut, Bell
} from "lucide-react";
import { cn } from "@/lib/utils";

const adminMenu = [
  { name: "الرئيسية", href: "/dashboard", icon: LayoutDashboard },
  {
    name: "الطلبات",
    icon: ShoppingCart,
    children: [
      { name: "طلبات المعاينة", href: "/dashboard/inspections", icon: ClipboardList },
      { name: "طلبات الصيانة", href: "/dashboard/maintenance", icon: Wrench },
      { name: "حجوزات الزيارة", href: "/dashboard/visits", icon: CalendarDays },
    ],
  },
  { name: "العملاء", href: "/dashboard/customers", icon: Users },
  { name: "المنتجات", href: "/dashboard/products", icon: Package },
  { name: "القطاعات", href: "/dashboard/sectors", icon: Layers },
  { name: "الخدمات", href: "/dashboard/services", icon: Briefcase },
  { name: "المشاريع", href: "/dashboard/projects", icon: FolderOpen },
  { name: "الميديا", href: "/dashboard/media", icon: Image },
  { name: "الآراء", href: "/dashboard/reviews", icon: Star },
  { name: "الأسئلة الشائعة", href: "/dashboard/faqs", icon: HelpCircle },
  { name: "الصفحات", href: "/dashboard/pages", icon: FileText },
  { name: "الإعدادات", href: "/dashboard/settings", icon: Settings },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-graphite-50 flex">
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          />
        )}
      </AnimatePresence>

      <motion.aside
        className={cn(
          "fixed lg:sticky top-0 right-0 h-screen w-72 bg-graphite-950 z-50 overflow-y-auto scrollbar-hide",
          "transform transition-transform duration-300 lg:transform-none",
          sidebarOpen ? "translate-x-0" : "translate-x-full lg:translate-x-0"
        )}
      >
        <div className="p-6">
          <div className="flex items-center justify-between mb-8">
            <Link href="/dashboard" className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-copper-500 to-copper-700 flex items-center justify-center">
                <span className="text-xl font-bold text-white font-display">إ</span>
              </div>
              <div>
                <span className="text-xl font-bold text-white font-display">إطار</span>
                <p className="text-xs text-metallic-500">لوحة التحكم</p>
              </div>
            </Link>
            <button onClick={() => setSidebarOpen(false)} className="lg:hidden text-white">
              <X className="h-6 w-6" />
            </button>
          </div>

          <nav className="space-y-1">
            {adminMenu.map((item) => (
              <div key={item.name}>
                {item.children ? (
                  <div className="mb-2">
                    <div className="flex items-center gap-3 px-4 py-3 text-metallic-400">
                      <item.icon className="h-5 w-5" />
                      <span className="text-sm font-medium">{item.name}</span>
                    </div>
                    <div className="mr-4 border-r border-white/10 pr-4 space-y-1">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className={cn(
                            "flex items-center gap-3 px-4 py-2 rounded-lg text-sm transition-colors",
                            pathname === child.href
                              ? "bg-copper-600/20 text-copper-400"
                              : "text-metallic-400 hover:text-white hover:bg-white/5"
                          )}
                        >
                          <child.icon className="h-4 w-4" />
                          {child.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                ) : (
                  <Link
                    href={item.href!}
                    className={cn(
                      "flex items-center gap-3 px-4 py-3 rounded-xl transition-colors",
                      pathname === item.href
                        ? "bg-copper-600/20 text-copper-400"
                        : "text-metallic-400 hover:text-white hover:bg-white/5"
                    )}
                  >
                    <item.icon className="h-5 w-5" />
                    <span className="text-sm font-medium">{item.name}</span>
                  </Link>
                )}
              </div>
            ))}
          </nav>

          <div className="mt-8 pt-6 border-t border-white/10">
            <button className="flex items-center gap-3 px-4 py-3 rounded-xl text-red-400 hover:bg-red-500/10 transition-colors w-full">
              <LogOut className="h-5 w-5" />
              <span className="text-sm font-medium">تسجيل الخروج</span>
            </button>
          </div>
        </div>
      </motion.aside>

      <div className="flex-1 min-w-0">
        <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-graphite-100 px-6 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 hover:bg-graphite-100 rounded-lg transition-colors"
            >
              <Menu className="h-6 w-6 text-graphite-700" />
            </button>
            <div className="flex items-center gap-4">
              <button className="relative p-2 hover:bg-graphite-100 rounded-lg transition-colors">
                <Bell className="h-5 w-5 text-graphite-600" />
                <span className="absolute top-1 left-1 w-2 h-2 bg-red-500 rounded-full" />
              </button>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-copper-600 flex items-center justify-center text-white text-sm font-bold">
                  أ
                </div>
                <span className="hidden sm:block text-sm font-medium text-graphite-700">المدير</span>
              </div>
            </div>
          </div>
        </header>
        <main className="p-6">{children}</main>
      </div>
    </div>
  );
}
