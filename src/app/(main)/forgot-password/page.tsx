"use client";

import { useState } from "react";
import Link from "next/link";
import { Mail, ArrowLeft, Send } from "lucide-react";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-graphite-950 py-20 px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-copper-500 to-copper-700 mb-4">
            <span className="text-3xl font-bold text-white font-display">إ</span>
          </div>
          <h1 className="text-2xl font-bold text-white font-display">نسيت كلمة المرور؟</h1>
          <p className="text-metallic-400 mt-2">هنبعتلك رابط إعادة التعيين على إيميلك</p>
        </div>

        <div className="bg-white rounded-2xl p-8 shadow-xl">
          {sent ? (
            <div className="text-center py-4">
              <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                <Send className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-lg font-bold text-graphite-900 mb-2">تم الإرسال!</h3>
              <p className="text-metallic-600">افحص إيميلك وهتلاقي رابط إعادة التعيين.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-graphite-700 mb-1">البريد الإلكتروني</label>
                <div className="relative">
                  <Mail className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-metallic-400" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pr-10 pl-4 py-3 rounded-xl border border-graphite-200 focus:border-copper-500 focus:ring-2 focus:ring-copper-500/20 outline-none transition-all"
                    placeholder="email@example.com"
                  />
                </div>
              </div>
              <button
                type="submit"
                className="w-full bg-copper-600 hover:bg-copper-700 text-white py-3 rounded-xl font-semibold transition-all"
              >
                إرسال الرابط
              </button>
            </form>
          )}

          <div className="mt-6 pt-6 border-t border-graphite-100 text-center">
            <Link href="/login" className="inline-flex items-center gap-2 text-copper-600 font-semibold hover:text-copper-700">
              <ArrowLeft className="h-4 w-4" />
              رجوع لتسجيل الدخول
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
