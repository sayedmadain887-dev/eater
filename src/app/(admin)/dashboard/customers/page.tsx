"use client";

import { useState } from "react";
import { Search, Mail, Phone, Calendar, User } from "lucide-react";

const mockCustomers = [
  { id: "1", name: "أحمد محمود", email: "ahmed@example.com", phone: "01001234567", orders: 3, joined: "2024-01-15" },
  { id: "2", name: "سارة عبدالله", email: "sara@example.com", phone: "01112345678", orders: 2, joined: "2024-02-20" },
  { id: "3", name: "محمد علي", email: "mohamed@example.com", phone: "01223456789", orders: 5, joined: "2024-03-10" },
  { id: "4", name: "نورا حسين", email: "noura@example.com", phone: "01534567890", orders: 1, joined: "2024-04-05" },
  { id: "5", name: "خالد سامي", email: "khaled@example.com", phone: "01045678901", orders: 2, joined: "2024-05-12" },
];

export default function AdminCustomersPage() {
  const [search, setSearch] = useState("");
  const filtered = mockCustomers.filter((c) => c.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-graphite-900 font-display">العملاء</h1>
        <p className="text-metallic-500 mt-1">إدارة بيانات العملاء</p>
      </div>

      <div className="bg-white rounded-2xl shadow-sm p-6">
        <div className="relative mb-6">
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-metallic-400" />
          <input
            type="text"
            placeholder="ابحث في العملاء..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pr-10 pl-4 py-2.5 rounded-xl border border-graphite-200 focus:border-copper-500 focus:ring-2 focus:ring-copper-500/20 outline-none transition-all"
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-graphite-100">
                <th className="text-right py-3 px-4 text-sm font-medium text-metallic-500">العميل</th>
                <th className="text-right py-3 px-4 text-sm font-medium text-metallic-500">البريد</th>
                <th className="text-right py-3 px-4 text-sm font-medium text-metallic-500">الهاتف</th>
                <th className="text-right py-3 px-4 text-sm font-medium text-metallic-500">الطلبات</th>
                <th className="text-right py-3 px-4 text-sm font-medium text-metallic-500">تاريخ الانضمام</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((customer) => (
                <tr key={customer.id} className="border-b border-graphite-50 hover:bg-graphite-50/50 transition-colors">
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-copper-100 flex items-center justify-center text-copper-700 font-bold text-sm">
                        {customer.name[0]}
                      </div>
                      <span className="font-medium text-graphite-900">{customer.name}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-sm text-metallic-600">
                    <span className="flex items-center gap-1"><Mail className="h-3 w-3" /> {customer.email}</span>
                  </td>
                  <td className="py-3 px-4 text-sm text-metallic-600">
                    <span className="flex items-center gap-1"><Phone className="h-3 w-3" /> {customer.phone}</span>
                  </td>
                  <td className="py-3 px-4 text-sm text-graphite-900 font-medium">{customer.orders}</td>
                  <td className="py-3 px-4 text-sm text-metallic-500">
                    <span className="flex items-center gap-1"><Calendar className="h-3 w-3" /> {customer.joined}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
