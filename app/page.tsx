import Header from "@/components/layout/Header";
import DashboardClientSections from "@/components/sections/DashboardClientSections";


export default function Home() {
  return (
    <div className="space-y-6">
      <Header />
      <DashboardClientSections />
    </div>
  );
}