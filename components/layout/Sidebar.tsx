"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { menuItems } from "@/constants/menu";

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="sticky top-0 min-h-screen w-72 shrink-0 border-r border-slate-200 bg-white/90 px-5 py-6 backdrop-blur">
      <div className="mb-8 rounded-2xl bg-gradient-to-br from-sky-600 to-cyan-500 p-4 text-white shadow-lg">
        <h1 className="text-lg font-extrabold tracking-wide">
          POSYANDU DIGITAL APPS
        </h1>
        <p className="mt-1 text-sm text-sky-50/90">
          Sistem Monitoring Kesehatan
        </p>
      </div>

      <nav className="space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.path;

          return (
            <Link
              key={item.path}
              href={item.path}
              className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                isActive
                  ? "bg-sky-50 text-sky-700 ring-1 ring-sky-200"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
              }`}
            >
              <Icon size={18} />
              {item.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}