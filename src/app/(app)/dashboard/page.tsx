import { downtimeIncidents, improvementProjects } from "@/lib/data";
import { DowntimeChart } from "./components/downtime-chart";
import { ProjectStatusChart } from "./components/project-status-chart";
import { RecentIncidents } from "./components/recent-incidents";
import { StatsCards } from "./components/stats-cards";

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-6">
      <StatsCards />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
        <div className="lg:col-span-4">
            <DowntimeChart data={downtimeIncidents} />
        </div>
        <div className="lg:col-span-3">
            <ProjectStatusChart data={improvementProjects} />
        </div>
      </div>
      <RecentIncidents />
    </div>
  );
}
