"use client";

import { useState } from "react";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, MessageSquare } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import AnimatedSection from "@/components/ui/AnimatedSection";
import { submitContactForm } from "@/services/api";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", phone: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await submitContactForm(form);
      setStatus("success");
      setMessage(res.message);
      setForm({ name: "", phone: "", email: "", message: "" });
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
            تواصل معنا
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white font-display mb-6">
            إحنا هنا علشانك
          </h1>
          <p className="text-xl text-metallic-300 max-w-2xl mx-auto">
            عندك سؤال أو استفسار؟ سيب رسالتك وهنرد عليك في أقرب وقت.
          </p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact Info */}
            <div className="lg:col-span-1">
              <AnimatedSection>
                <div className="space-y-6">
                  <div className="flex items-start gap-4 p-5 bg-graphite-50 rounded-2xl">
                    <div className="w-12 h-12 rounded-xl bg-copper-600/10 flex items-center justify-center shrink-0">
                      <Phone className="h-6 w-6 text-copper-600" />
                    </div>
                    <div>
                      <h3 className="font-bold text-graphite-900 mb-1">الهاتف / واتساب</h3>
                      <p className="text-metallic-600">0100 123 4567</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 p-5 bg-graphite-50 rounded-2xl">
                    <div className="w-12 h-12 rounded-xl bg-copper-600/10 flex items-center justify-center shrink-0">
                      <Mail className="h-6 w-6 text-copper-600" />
                    </div>
                    <div>
                      <h3 className="font-bold text-graphite-900 mb-1">البريد الإلكتروني</h3>
                      <p className="text-metallic-600">info@etar-workshop.com</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 p-5 bg-graphite-50 rounded-2xl">
                    <div className="w-12 h-12 rounded-xl bg-copper-600/10 flex items-center justify-center shrink-0">
                      <MapPin className="h-6 w-6 text-copper-600" />
                    </div>
                    <div>
                      <h3 className="font-bold text-graphite-900 mb-1">العنوان</h3>
                      <p className="text-metallic-600">القاهرة، مصر</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 p-5 bg-graphite-50 rounded-2xl">
                    <div className="w-12 h-12 rounded-xl bg-copper-600/10 flex items-center justify-center shrink-0">
                      <Clock className="h-6 w-6 text-copper-600" />
                    </div>
                    <div>
                      <h3 className="font-bold text-graphite-900 mb-1">ساعات العمل</h3>
                      <p className="text-metallic-600">السبت - الخميس: ٩ ص - ٩ م</p>
                      <p className="text-sm text-metallic-400">الجمعة: مغلق</p>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <AnimatedSection>
                <div className="bg-graphite-50 rounded-2xl p-8">
                  <h2 className="text-2xl font-bold text-graphite-900 font-display mb-2">سيب رسالتك</h2>
                  <p className="text-metallic-500 mb-6">املأ النموذج وهنرد عليك في أقرب وقت</p>

                  {status === "success" ? (
                    <div className="text-center py-8">
                      <CheckCircle2 className="h-16 w-16 text-green-500 mx-auto mb-4" />
                      <h3 className="text-xl font-bold text-graphite-900 mb-2">تم الإرسال!</h3>
                      <p className="text-metallic-600">{message}</p>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-graphite-700 mb-1">الاسم *</label>
                          <input
                            type="text"
                            required
                            value={form.name}
                            onChange={(e) => setForm({ ...form, name: e.target.value })}
                            className="w-full px-4 py-3 rounded-xl border border-graphite-200 focus:border-copper-500 focus:ring-2 focus:ring-copper-500/20 outline-none transition-all"
                            placeholder="اسمك"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-graphite-700 mb-1">رقم التليفون *</label>
                          <input
                            type="tel"
                            required
                            value={form.phone}
                            onChange={(e) => setForm({ ...form, phone: e.target.value })}
                            className="w-full px-4 py-3 rounded-xl border border-graphite-200 focus:border-copper-500 focus:ring-2 focus:ring-copper-500/20 outline-none transition-all"
                            placeholder="01xxxxxxxxx"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-graphite-700 mb-1">البريد الإلكتروني (اختياري)</label>
                        <input
                          type="email"
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl border border-graphite-200 focus:border-copper-500 focus:ring-2 focus:ring-copper-500/20 outline-none transition-all"
                          placeholder="email@example.com"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-graphite-700 mb-1">الرسالة *</label>
                        <div className="relative">
                          <MessageSquare className="absolute right-3 top-3 h-5 w-5 text-metallic-400" />
                          <textarea
                            required
                            value={form.message}
                            onChange={(e) => setForm({ ...form, message: e.target.value })}
                            rows={5}
                            className="w-full pr-10 pl-4 py-3 rounded-xl border border-graphite-200 focus:border-copper-500 focus:ring-2 focus:ring-copper-500/20 outline-none transition-all resize-none"
                            placeholder="اكتب رسالتك هنا..."
                          />
                        </div>
                      </div>
                      <button
                        type="submit"
                        disabled={status === "loading"}
                        className="inline-flex items-center gap-2 bg-copper-600 hover:bg-copper-700 text-white px-8 py-4 rounded-xl font-semibold transition-all disabled:opacity-50"
                      >
                        <Send className="h-5 w-5" />
                        {status === "loading" ? "جاري الإرسال..." : "إرسال الرسالة"}
                      </button>
                      {status === "error" && <p className="text-red-500 text-sm">{message}</p>}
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
