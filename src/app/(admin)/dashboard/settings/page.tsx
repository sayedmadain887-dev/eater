"use client";

import { useState } from "react";
import { Save, Globe, Phone, Mail, MapPin, Clock, Facebook, Instagram, Youtube } from "lucide-react";

export default function AdminSettingsPage() {
  const [activeTab, setActiveTab] = useState("general");

  const tabs = [
    { id: "general", name: "عام" },
    { id: "contact", name: "تواصل" },
    { id: "seo", name: "SEO" },
    { id: "social", name: "سوشيال" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-graphite-900 font-display">الإعدادات</h1>
        <p className="text-metallic-500 mt-1">إعدادات الموقع والعلامة التجارية</p>
      </div>

      <div className="bg-white rounded-2xl shadow-sm">
        <div className="border-b border-graphite-100">
          <div className="flex gap-1 p-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  activeTab === tab.id ? "bg-copper-600 text-white" : "text-metallic-600 hover:bg-graphite-50"
                }`}
              >
                {tab.name}
              </button>
            ))}
          </div>
        </div>

        <div className="p-6">
          {activeTab === "general" && (
            <div className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-graphite-700 mb-1">اسم العلامة التجارية</label>
                <input type="text" defaultValue="إطار" className="w-full px-4 py-3 rounded-xl border border-graphite-200 focus:border-copper-500 focus:ring-2 focus:ring-copper-500/20 outline-none transition-all" />
              </div>
              <div>
                <label className="block text-sm font-medium text-graphite-700 mb-1">الشعار (URL)</label>
                <input type="text" placeholder="رابط الشعار على Cloudinary" className="w-full px-4 py-3 rounded-xl border border-graphite-200 focus:border-copper-500 focus:ring-2 focus:ring-copper-500/20 outline-none transition-all" />
              </div>
            </div>
          )}

          {activeTab === "contact" && (
            <div className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-graphite-700 mb-1">الهاتف</label>
                  <div className="relative">
                    <Phone className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-metallic-400" />
                    <input type="tel" defaultValue="01001234567" className="w-full pr-10 pl-4 py-3 rounded-xl border border-graphite-200 focus:border-copper-500 focus:ring-2 focus:ring-copper-500/20 outline-none transition-all" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-graphite-700 mb-1">واتساب</label>
                  <div className="relative">
                    <Phone className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-metallic-400" />
                    <input type="tel" defaultValue="01001234567" className="w-full pr-10 pl-4 py-3 rounded-xl border border-graphite-200 focus:border-copper-500 focus:ring-2 focus:ring-copper-500/20 outline-none transition-all" />
                  </div>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-graphite-700 mb-1">البريد الإلكتروني</label>
                <div className="relative">
                  <Mail className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-metallic-400" />
                  <input type="email" defaultValue="info@etar-workshop.com" className="w-full pr-10 pl-4 py-3 rounded-xl border border-graphite-200 focus:border-copper-500 focus:ring-2 focus:ring-copper-500/20 outline-none transition-all" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-graphite-700 mb-1">العنوان</label>
                <div className="relative">
                  <MapPin className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-metallic-400" />
                  <input type="text" defaultValue="القاهرة، مصر" className="w-full pr-10 pl-4 py-3 rounded-xl border border-graphite-200 focus:border-copper-500 focus:ring-2 focus:ring-copper-500/20 outline-none transition-all" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-graphite-700 mb-1">ساعات العمل</label>
                <div className="relative">
                  <Clock className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-metallic-400" />
                  <input type="text" defaultValue="السبت - الخميس: ٩ ص - ٩ م" className="w-full pr-10 pl-4 py-3 rounded-xl border border-graphite-200 focus:border-copper-500 focus:ring-2 focus:ring-copper-500/20 outline-none transition-all" />
                </div>
              </div>
            </div>
          )}

          {activeTab === "seo" && (
            <div className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-graphite-700 mb-1">عنوان الموقع</label>
                <div className="relative">
                  <Globe className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-metallic-400" />
                  <input type="text" defaultValue="إطار - ورشة الألمنيوم والمونتال" className="w-full pr-10 pl-4 py-3 rounded-xl border border-graphite-200 focus:border-copper-500 focus:ring-2 focus:ring-copper-500/20 outline-none transition-all" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-graphite-700 mb-1">الوصف</label>
                <textarea rows={3} defaultValue="نصنع الجودة ونركبها صح. ورشة متخصصة في شبابيك وأبواب الألمنيوم والمونتال." className="w-full px-4 py-3 rounded-xl border border-graphite-200 focus:border-copper-500 focus:ring-2 focus:ring-copper-500/20 outline-none transition-all resize-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-graphite-700 mb-1">الكلمات المفتاحية</label>
                <input type="text" defaultValue="شبابيك المونتال, أبواب المونتال, الألوميتال, صيانة الشبابيك, زجاج سيكوريت, سلك بليسي" className="w-full px-4 py-3 rounded-xl border border-graphite-200 focus:border-copper-500 focus:ring-2 focus:ring-copper-500/20 outline-none transition-all" />
              </div>
            </div>
          )}

          {activeTab === "social" && (
            <div className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-graphite-700 mb-1">Facebook</label>
                <div className="relative">
                  <Facebook className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-metallic-400" />
                  <input type="text" defaultValue="https://facebook.com/etar" className="w-full pr-10 pl-4 py-3 rounded-xl border border-graphite-200 focus:border-copper-500 focus:ring-2 focus:ring-copper-500/20 outline-none transition-all" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-graphite-700 mb-1">Instagram</label>
                <div className="relative">
                  <Instagram className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-metallic-400" />
                  <input type="text" defaultValue="https://instagram.com/etar" className="w-full pr-10 pl-4 py-3 rounded-xl border border-graphite-200 focus:border-copper-500 focus:ring-2 focus:ring-copper-500/20 outline-none transition-all" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-graphite-700 mb-1">YouTube</label>
                <div className="relative">
                  <Youtube className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-metallic-400" />
                  <input type="text" defaultValue="https://youtube.com/etar" className="w-full pr-10 pl-4 py-3 rounded-xl border border-graphite-200 focus:border-copper-500 focus:ring-2 focus:ring-copper-500/20 outline-none transition-all" />
                </div>
              </div>
            </div>
          )}

          <div className="mt-6 pt-6 border-t border-graphite-100">
            <button className="flex items-center gap-2 bg-copper-600 hover:bg-copper-700 text-white px-6 py-3 rounded-xl font-semibold transition-all">
              <Save className="h-5 w-5" />
              حفظ التغييرات
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
