"use client";

import { useState } from "react";
import { Phone, User, MapPin, Wrench, Ruler, MessageSquare, ImageIcon, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { validateEgyptianPhone, validateArabicName } from "@/lib/utils";
import { submitInspectionRequest } from "@/services/api";

export default function RequestInspectionPage() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    area: "",
    serviceType: "",
    dimensions: "",
    description: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!validateArabicName(form.name)) {
      newErrors.name = "الاسم لازم يكون ٣ حروف عربية على الأقل";
    }
    if (!validateEgyptianPhone(form.phone)) {
      newErrors.phone = "رقم التليفون لازم يكون ١١ رقم ويبدأ بـ 010 أو 011 أو 012 أو 015";
    }
    if (!form.area.trim()) {
      newErrors.area = "المنطقة مطلوبة";
    }
    if (!form.serviceType.trim()) {
      newErrors.serviceType = "نوع الخدمة مطلوب";
    }
    if (!form.description.trim()) {
      newErrors.description = "الوصف مطلوب";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus("loading");
    try {
      const res = await submitInspectionRequest(form);
      setStatus("success");
      setMessage(res.message);
      setForm({ name: "", phone: "", area: "", serviceType: "", dimensions: "", description: "" });
      setErrors({});
    } catch {
      setStatus("error");
      setMessage("حصل خطأ أثناء الإرسال. جرب تاني.");
    }
  };

  const serviceTypes = [
    "تركيب شبابيك جديدة",
    "تركيب أبواب جديدة",
    "صيانة شبابيك",
    "صيانة أبواب",
    "تغيير زجاج",
    "تغيير إكسسوارات",
    "استشارة فنية",
    "أخرى",
  ];

  return (
    <div className="pt-20 min-h-screen bg-graphite-50">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
          {status === "success" ? (
            <div className="text-center py-8">
              <CheckCircle2 className="h-20 w-20 text-green-500 mx-auto mb-6" />
              <h2 className="text-3xl font-bold text-graphite-900 font-display mb-4">تم إرسال طلبك بنجاح!</h2>
              <p className="text-metallic-600 text-lg mb-8">{message}</p>
              <p className="text-sm text-metallic-400">
                هنتواصل معاك في أقرب وقت على الرقم اللي سيبته.
              </p>
            </div>
          ) : (
            <>
              <div className="text-center mb-10">
                <span className="inline-block px-4 py-1.5 rounded-full bg-copper-600/10 text-copper-600 text-sm font-semibold mb-4">
                  معاينة مجانية
                </span>
                <h1 className="text-3xl md:text-4xl font-bold text-graphite-900 font-display mb-3">
                  اطلب معاينة
                </h1>
                <p className="text-metallic-500">
                  سيب بياناتك وهنجي نعمل معاينة مجانية لمشروعك
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Name */}
                <div>
                  <label className="block text-sm font-medium text-graphite-700 mb-1">الاسم الكامل *</label>
                  <div className="relative">
                    <User className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-metallic-400" />
                    <input
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className={`w-full pr-10 pl-4 py-3 rounded-xl border outline-none transition-all ${
                        errors.name ? "border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-500/20" : "border-graphite-200 focus:border-copper-500 focus:ring-2 focus:ring-copper-500/20"
                      }`}
                      placeholder="محمد أحمد"
                    />
                  </div>
                  {errors.name && (
                    <p className="flex items-center gap-1 text-red-500 text-sm mt-1">
                      <AlertCircle className="h-4 w-4" />
                      {errors.name}
                    </p>
                  )}
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-sm font-medium text-graphite-700 mb-1">رقم التليفون المصري *</label>
                  <div className="relative">
                    <Phone className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-metallic-400" />
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className={`w-full pr-10 pl-4 py-3 rounded-xl border outline-none transition-all ${
                        errors.phone ? "border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-500/20" : "border-graphite-200 focus:border-copper-500 focus:ring-2 focus:ring-copper-500/20"
                      }`}
                      placeholder="01xxxxxxxxx"
                    />
                  </div>
                  {errors.phone && (
                    <p className="flex items-center gap-1 text-red-500 text-sm mt-1">
                      <AlertCircle className="h-4 w-4" />
                      {errors.phone}
                    </p>
                  )}
                </div>

                {/* Area */}
                <div>
                  <label className="block text-sm font-medium text-graphite-700 mb-1">المنطقة *</label>
                  <div className="relative">
                    <MapPin className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-metallic-400" />
                    <input
                      type="text"
                      value={form.area}
                      onChange={(e) => setForm({ ...form, area: e.target.value })}
                      className={`w-full pr-10 pl-4 py-3 rounded-xl border outline-none transition-all ${
                        errors.area ? "border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-500/20" : "border-graphite-200 focus:border-copper-500 focus:ring-2 focus:ring-copper-500/20"
                      }`}
                      placeholder="مثلاً: التجمع الخامس"
                    />
                  </div>
                  {errors.area && <p className="text-red-500 text-sm mt-1">{errors.area}</p>}
                </div>

                {/* Service Type */}
                <div>
                  <label className="block text-sm font-medium text-graphite-700 mb-1">نوع الخدمة *</label>
                  <div className="relative">
                    <Wrench className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-metallic-400" />
                    <select
                      value={form.serviceType}
                      onChange={(e) => setForm({ ...form, serviceType: e.target.value })}
                      className={`w-full pr-10 pl-4 py-3 rounded-xl border outline-none transition-all appearance-none bg-white ${
                        errors.serviceType ? "border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-500/20" : "border-graphite-200 focus:border-copper-500 focus:ring-2 focus:ring-copper-500/20"
                      }`}
                    >
                      <option value="">اختار نوع الخدمة</option>
                      {serviceTypes.map((t) => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                  </div>
                  {errors.serviceType && <p className="text-red-500 text-sm mt-1">{errors.serviceType}</p>}
                </div>

                {/* Dimensions */}
                <div>
                  <label className="block text-sm font-medium text-graphite-700 mb-1">المقاسات التقريبية (اختياري)</label>
                  <div className="relative">
                    <Ruler className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-metallic-400" />
                    <input
                      type="text"
                      value={form.dimensions}
                      onChange={(e) => setForm({ ...form, dimensions: e.target.value })}
                      className="w-full pr-10 pl-4 py-3 rounded-xl border border-graphite-200 focus:border-copper-500 focus:ring-2 focus:ring-copper-500/20 outline-none transition-all"
                      placeholder="مثلاً: 120 × 100 سم"
                    />
                  </div>
                </div>

                {/* Description */}
                <div>
                  <label className="block text-sm font-medium text-graphite-700 mb-1">وصف التفاصيل *</label>
                  <div className="relative">
                    <MessageSquare className="absolute right-3 top-3 h-5 w-5 text-metallic-400" />
                    <textarea
                      value={form.description}
                      onChange={(e) => setForm({ ...form, description: e.target.value })}
                      rows={4}
                      className={`w-full pr-10 pl-4 py-3 rounded-xl border outline-none transition-all resize-none ${
                        errors.description ? "border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-500/20" : "border-graphite-200 focus:border-copper-500 focus:ring-2 focus:ring-copper-500/20"
                      }`}
                      placeholder="اكتب تفاصيل اللي محتاجه..."
                    />
                  </div>
                  {errors.description && <p className="text-red-500 text-sm mt-1">{errors.description}</p>}
                </div>

                {/* Image Upload Placeholder */}
                <div>
                  <label className="block text-sm font-medium text-graphite-700 mb-1">صور (اختياري)</label>
                  <div className="border-2 border-dashed border-graphite-200 rounded-xl p-8 text-center hover:border-copper-400 transition-colors cursor-pointer">
                    <ImageIcon className="h-10 w-10 text-metallic-400 mx-auto mb-3" />
                    <p className="text-sm text-metallic-500">اضغط هنا أو اسحب الصور</p>
                    <p className="text-xs text-metallic-400 mt-1">هيتم رفع الصور على Cloudinary لاحقاً</p>
                  </div>
                </div>

                {/* Note */}
                <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl">
                  <p className="text-sm text-amber-800">
                    <strong>ملاحظة:</strong> المعاينة مجانية داخل القاهرة والجيزة. للمناطق البعيدة ممكن يكون فيها مصاريف مواصلات بسيطة بتحدد حسب المسافة.
                  </p>
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="w-full bg-copper-600 hover:bg-copper-700 text-white py-4 rounded-xl font-semibold text-lg transition-all disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {status === "loading" ? (
                    <>
                      <Loader2 className="h-5 w-5 animate-spin" />
                      جاري الإرسال...
                    </>
                  ) : (
                    "إرسال الطلب"
                  )}
                </button>

                {status === "error" && (
                  <p className="text-red-500 text-sm text-center flex items-center justify-center gap-1">
                    <AlertCircle className="h-4 w-4" />
                    {message}
                  </p>
                )}
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
