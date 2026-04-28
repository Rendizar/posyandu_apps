"use client";

import { useState } from "react";
import { ActivityService, initializeData } from "@/services/dataService";

export default function ActivitySection() {
  const [activities] = useState(() => {
    initializeData();
    return ActivityService.getRecent(5);
  });

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <h2 className="mb-4 text-lg font-bold text-slate-900">Aktivitas Terkini</h2>

      <div className="space-y-4">
        {activities.length === 0 ? (
          <p className="text-sm text-slate-500">Belum ada aktivitas tercatat.</p>
        ) : (
          activities.map((item) => (
            <div key={item.id} className="flex items-center justify-between rounded-xl bg-slate-50 px-4 py-3">
              <div>
                <p className="font-medium text-slate-900">{item.patientName}</p>
                <p className="text-sm text-slate-500">
                  {item.kategori} - {item.tanggal}
                </p>
              </div>
              <span className="text-sm font-medium text-slate-400">{item.tipe.replace("_", " ")}</span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}