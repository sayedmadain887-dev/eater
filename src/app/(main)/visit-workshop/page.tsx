"use client";

import { useState } from "react";
import Image from "next/image";
import { MapPin, Clock, Phone, Calendar, User, MessageSquare, CheckCircle2 } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import AnimatedSection from "@/components/ui/AnimatedSection";
import { submitVisitBooking } from "@/services/api";

export default function VisitWorkshopPage() {
  const [form, setForm] = useState({ name: "", phone: "", visitReason: "", preferredDate: "", preferredTime: "", notes: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await submitVisitBooking(form);
      setStatus("success");
      setMessage(res.message);
      setForm({ name: "", phone: "", visitReason: "", preferredDate: "", preferredTime: "", notes: "" });
    } catch {
      setStatus("error");
      setMessage("حصل خطأ. جرب تاني.");
    }
  };

  return (
    <div className="pt-20">
      <section className="relative py-24 bg-graphite-950">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-r from-graphite-950 via-graphite-950/95 to-graphite-900/80" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block px-4 py-1.5 rounded-full bg-copper-600/10 text-copper-400 text-sm font-semibold mb-6">
            زورنا
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white font-display mb-6">
            تشرفنا في مقرنا
          </h1>
          <p className="text-xl text-metallic-300 max-w-2xl mx-auto">
            تعالى شوف الشغل من قريب. هتتطمن على الجودة بنفسك.
          </p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Info */}
            <div>
              <AnimatedSection>
                <h2 className="text-3xl font-bold text-graphite-900 font-display mb-6">ورشتنا</h2>
                <p className="text-metallic-600 leading-relaxed mb-8">
                  ورشتنا مجهزة بأحدث المعدات والأدوات. هتشوف المواد الخام، قطاعات الألمنيوم، 
                  الزجاج، الإكسسوارات، ومنطقة التصنيع والتركيب. كل حاجة مفتوحة قدامك.
                </p>
              </AnimatedSection>

              <AnimatedSection delay={0.1}>
                <div className="grid grid-cols-2 gap-4 mb-8">
                  <div className="relative rounded-xl overflow-hidden aspect-square">
                    <Image src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400&q=80" alt="" fill className="object-cover" />
                  </div>
                  <div className="relative rounded-xl overflow-hidden aspect-square">
                    <Image src="https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=400&q=80" alt="" fill className="object-cover" />
                  </div>
                  <div className="relative rounded-xl overflow-hidden aspect-square">
                    <Image src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=400&q=80" alt="" fill className="object-cover" />
                  </div>
                  <div className="relative rounded-xl overflow-hidden aspect-square">
                    <Image src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=400&q=80" alt="" fill className="object-cover" />
                  </div>
                </div>
              </AnimatedSection>

              <AnimatedSection delay={0.2}>
                <div className="space-y-4">
                  <div className="flex items-center gap-3 p-4 bg-graphite-50 rounded-xl">
                    <MapPin className="h-5 w-5 text-copper-600" />
                    <div>
                      <span className="text-sm text-metallic-500">العنوان:</span>
                      <span className="mr-2 font-semibold text-graphite-900">القاهرة، مصر</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-4 bg-graphite-50 rounded-xl">
                    <Clock className="h-5 w-5 text-copper-600" />
                    <div>
                      <span className="text-sm text-metallic-500">ساعات العمل:</span>
                      <span className="mr-2 font-semibold text-graphite-900">السبت - الخميس: ٩ ص - ٩ م</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-4 bg-graphite-50 rounded-xl">
                    <Phone className="h-5 w-5 text-copper-600" />
                    <div>
                      <span className="text-sm text-metallic-500">الهاتف / واتساب:</span>
                      <span className="mr-2 font-semibold text-graphite-900">0100 123 4567</span>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            </div>

            {/* Booking Form */}
            <div>
              <AnimatedSection>
                <div className="bg-graphite-50 rounded-2xl p-8">
                  <h3 className="text-2xl font-bold text-graphite-900 font-display mb-2">احجز ميعاد لزيارتك</h3>
                  <p className="text-metallic-500 mb-6">سيب بياناتك وهنتواصل معاك لتأكيد الموعد</p>

                  {status === "success" ? (
                    <div className="text-center py-8">
                      <CheckCircle2 className="h-16 w-16 text-green-500 mx-auto mb-4" />
                      <h3 className="text-xl font-bold text-graphite-900 mb-2">تم بنجاح!</h3>
                      <p className="text-metallic-600">{message}</p>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-graphite-700 mb-1">الاسم</label>
                        <div className="relative">
                          <User className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-metallic-400" />
                          <input
                            type="text"
                            required
                            value={form.name}
                            onChange={(e) => setForm({ ...form, name: e.target.value })}
                            className="w-full pr-10 pl-4 py-3 rounded-xl border border-graphite-200 focus:border-copper-500 focus:ring-2 focus:ring-copper-500/20 outline-none transition-all"
                            placeholder="اسمك الكامل"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-graphite-700 mb-1">رقم التليفون</label>
                        <div className="relative">
                          <Phone className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-metallic-400" />
                          <input
                            type="tel"
                            required
                            value={form.phone}
                            onChange={(e) => setForm({ ...form, phone: e.target.value })}
                            className="w-full pr-10 pl-4 py-3 rounded-xl border border-graphite-200 focus:border-copper-500 focus:ring-2 focus:ring-copper-500/20 outline-none transition-all"
                            placeholder="01xxxxxxxxx"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-graphite-700 mb-1">سبب الزيارة</label>
                        <input
                          type="text"
                          required
                          value={form.visitReason}
                          onChange={(e) => setForm({ ...form, visitReason: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl border border-graphite-200 focus:border-copper-500 focus:ring-2 focus:ring-copper-500/20 outline-none transition-all"
                          placeholder="مثلاً: معاينة منتجات"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-graphite-700 mb-1">التاريخ المفضل</label>
                          <div className="relative">
                            <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-metallic-400" />
                            <input
                              type="date"
                              required
                              value={form.preferredDate}
                              onChange={(e) => setForm({ ...form, preferredDate: e.target.value })}
                              className="w-full pr-10 pl-4 py-3 rounded-xl border border-graphite-200 focus:border-copper-500 focus:ring-2 focus:ring-copper-500/20 outline-none transition-all"
                            />
                          </div>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-graphite-700 mb-1">الوقت المفضل</label>
                          <input
                            type="time"
                            required
                            value={form.preferredTime}
                            onChange={(e) => setForm({ ...form, preferredTime: e.target.value })}
                            className="w-full px-4 py-3 rounded-xl border border-graphite-200 focus:border-copper-500 focus:ring-2 focus:ring-copper-500/20 outline-none transition-all"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-graphite-700 mb-1">ملاحظات (اختياري)</label>
                        <div className="relative">
                          <MessageSquare className="absolute right-3 top-3 h-5 w-5 text-metallic-400" />
                          <textarea
                            value={form.notes}
                            onChange={(e) => setForm({ ...form, notes: e.target.value })}
                            rows={3}
                            className="w-full pr-10 pl-4 py-3 rounded-xl border border-graphite-200 focus:border-copper-500 focus:ring-2 focus:ring-copper-500/20 outline-none transition-all resize-none"
                            placeholder="أي ملاحظات إضافية..."
                          />
                        </div>
                      </div>
                      <button
                        type="submit"
                        disabled={status === "loading"}
                        className="w-full bg-copper-600 hover:bg-copper-700 text-white py-4 rounded-xl font-semibold transition-all disabled:opacity-50"
                      >
                        {status === "loading" ? "جاري الإرسال..." : "احجز الزيارة"}
                      </button>
                      {status === "error" && <p className="text-red-500 text-sm text-center">{message}</p>}
                    </form>
                  )}
                </div>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
