"use client";

import { useState } from "react";
import Link from "next/link";
import { Eye, EyeOff, Mail, Lock, LogIn } from "lucide-react";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({ email: "", password: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Connect to backend auth
    console.log("Login:", form);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-graphite-950 py-20 px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-copper-500 to-copper-700 mb-4">
            <span className="text-3xl font-bold text-white font-display">إ</span>
          </div>
          <h1 className="text-2xl font-bold text-white font-display">تسجيل الدخول</h1>
          <p className="text-metallic-400 mt-2">سجل دخولك لمتابعة طلباتك</p>
        </div>

        <div className="bg-white rounded-2xl p-8 shadow-xl">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-graphite-700 mb-1">البريد الإلكتروني</label>
              <div className="relative">
                <Mail className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-metallic-400" />
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full pr-10 pl-4 py-3 rounded-xl border border-graphite-200 focus:border-copper-500 focus:ring-2 focus:ring-copper-500/20 outline-none transition-all"
                  placeholder="email@example.com"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-graphite-700 mb-1">كلمة المرور</label>
              <div className="relative">
                <Lock className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-metallic-400" />
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  className="w-full pr-10 pl-12 py-3 rounded-xl border border-graphite-200 focus:border-copper-500 focus:ring-2 focus:ring-copper-500/20 outline-none transition-all"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-metallic-400 hover:text-metallic-600"
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 text-sm text-metallic-600">
                <input type="checkbox" className="rounded border-graphite-300" />
                تذكرني
              </label>
              <Link href="/forgot-password" className="text-sm text-copper-600 hover:text-copper-700">
                نسيت كلمة المرور؟
              </Link>
            </div>
            <button
              type="submit"
              className="w-full bg-copper-600 hover:bg-copper-700 text-white py-3 rounded-xl font-semibold transition-all flex items-center justify-center gap-2"
            >
              <LogIn className="h-5 w-5" />
              تسجيل الدخول
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-graphite-100 text-center">
            <p className="text-metallic-500">
              مش عندك حساب؟{" "}
              <Link href="/register" className="text-copper-600 font-semibold hover:text-copper-700">
                سجل دلوقتي
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
