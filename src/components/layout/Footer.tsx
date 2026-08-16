"use client";

import Link from "next/link";
import { Phone, MapPin, Clock, Mail, Facebook, Instagram, Youtube } from "lucide-react";

const footerLinks = {
  services: [
    { name: "تصنيع الشبابيك", href: "/services" },
    { name: "تصنيع الأبواب", href: "/services" },
    { name: "التركيب والتوريد", href: "/services" },
    { name: "الصيانة", href: "/maintenance" },
  ],
  products: [
    { name: "شبابيك المونتال", href: "/products" },
    { name: "أبواب المونتال", href: "/products" },
    { name: "زجاج سيكوريت", href: "/products" },
    { name: "سلك بليسي", href: "/products" },
    { name: "إكسسوارات", href: "/products" },
  ],
  company: [
    { name: "من نحن", href: "/about" },
    { name: "أعمالنا", href: "/projects" },
    { name: "زور الورشة", href: "/visit-workshop" },
    { name: "تواصل معنا", href: "/contact" },
    { name: "الأسئلة الشائعة", href: "/faq" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-graphite-950 text-metallic-300">
      {/* Main Footer */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-6">
              <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-copper-500 to-copper-700 flex items-center justify-center">
                <span className="text-2xl font-bold text-white font-display">إ</span>
              </div>
              <div>
                <span className="text-2xl font-bold text-white font-display">إطار</span>
                <p className="text-xs text-metallic-500 -mt-1">ورشة الألمنيوم والمونتال</p>
              </div>
            </Link>
            <p className="text-sm leading-relaxed text-metallic-400 mb-6">
              نصنع الجودة ونركبها صح. ورشة متخصصة في شبابيك وأبواب الألمنيوم والمونتال منذ سنوات.
            </p>
            <div className="flex items-center gap-3">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="p-2 bg-white/5 rounded-lg hover:bg-copper-600/20 hover:text-copper-400 transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="p-2 bg-white/5 rounded-lg hover:bg-copper-600/20 hover:text-copper-400 transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="p-2 bg-white/5 rounded-lg hover:bg-copper-600/20 hover:text-copper-400 transition-colors">
                <Youtube className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6 font-display">خدماتنا</h3>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-sm hover:text-copper-400 transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6 font-display">منتجاتنا</h3>
            <ul className="space-y-3">
              {footerLinks.products.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-sm hover:text-copper-400 transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6 font-display">تواصل معنا</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone className="h-5 w-5 text-copper-500 mt-0.5 shrink-0" />
                <div>
                  <p className="text-sm font-medium text-white">0100 123 4567</p>
                  <p className="text-xs text-metallic-500">واتساب متاح</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="h-5 w-5 text-copper-500 mt-0.5 shrink-0" />
                <p className="text-sm">info@etar-workshop.com</p>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-copper-500 mt-0.5 shrink-0" />
                <p className="text-sm">القاهرة، مصر</p>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="h-5 w-5 text-copper-500 mt-0.5 shrink-0" />
                <div>
                  <p className="text-sm">السبت - الخميس: ٩ ص - ٩ م</p>
                  <p className="text-xs text-metallic-500">الجمعة: مغلق</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-metallic-500">
              © 2024 إطار. جميع الحقوق محفوظة.
            </p>
            <div className="flex items-center gap-6">
              <Link href="/login" className="text-sm text-metallic-500 hover:text-copper-400 transition-colors">
                تسجيل الدخول
              </Link>
              <Link href="/register" className="text-sm text-metallic-500 hover:text-copper-400 transition-colors">
                إنشاء حساب
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
