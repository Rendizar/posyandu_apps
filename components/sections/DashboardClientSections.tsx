"use client";

import dynamic from "next/dynamic";
import ModuleSection from "@/components/sections/ModuleSection";
import InfoBox from "@/components/ui/InfoBox";

const StatsSection = dynamic(() => import("@/components/sections/StatsSection"), {
  ssr: false,
});

const ActivitySection = dynamic(() => import("@/components/sections/ActivitySection"), {
  ssr: false,
});

export default function DashboardClientSections() {
  return (
    <>
      <h2 className="text-xl font-semibold text-slate-900">
        Sistem Informasi Posyandu
      </h2>

      <StatsSection />

      <div className="grid gap-4 xl:grid-cols-2">
        <ModuleSection />
        <ActivitySection />
      </div>

      <InfoBox />
    </>
  );
}