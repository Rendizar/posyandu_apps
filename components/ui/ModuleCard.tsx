import type { ReactNode } from "react";

interface ModuleCardProps {
  title: string;
  desc: string;
  icon: ReactNode;
  color: string;
}

export default function ModuleCard({ title, desc, icon, color }: ModuleCardProps) {
  return (
    <div className={`flex gap-4 rounded-2xl border border-slate-200/80 ${color} p-4 transition hover:-translate-y-0.5 hover:shadow-sm`}>
      <div className="rounded-xl bg-white/70 p-3 text-slate-700">{icon}</div>
      <div>
        <h3 className="font-semibold text-slate-900">{title}</h3>
        <p className="text-sm leading-6 text-slate-600">{desc}</p>
      </div>
    </div>
  );
}