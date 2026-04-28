import type { ReactNode } from "react";

interface CardStatProps {
  title: string;
  value: ReactNode;
  subtitle: string;
  color: string;
  icon: ReactNode;
}

export default function CardStat({
  title,
  value,
  subtitle,
  color,
  icon,
}: CardStatProps) {
  return (
    <div className={`rounded-2xl ${color} p-5 text-white shadow-lg shadow-slate-200/60`}>
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-1">
          <p className="text-sm font-medium text-white/80">{title}</p>
          <h2 className="text-3xl font-bold leading-none">{value}</h2>
          <p className="text-sm text-white/80">{subtitle}</p>
        </div>

        <div className="rounded-xl bg-white/15 p-2 text-white/90">
          {icon}
        </div>
      </div>
    </div>
  );
}