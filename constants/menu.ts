import { Home, Users, AlertTriangle, BarChart } from "lucide-react";

export const menuItems = [
  { label: "Dashboard", icon: Home, path: "/" },
  { label: "Data Pasien", icon: Users, path: "/patients" },
  { label: "Screening", icon: AlertTriangle, path: "/screening" },
  { label: "Laporan", icon: BarChart, path: "/reports" },
];