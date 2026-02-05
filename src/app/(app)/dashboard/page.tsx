import { downtimeIncidents, improvementProjects } from "@/lib/data";
import { DowntimeChart } from "./components/downtime-chart";
import { ProjectStatusChart } from "./components/project-status-chart";
import { RecentIncidents } from "./components/recent-incidents";
import { StatsCards } from "./components/stats-cards";
import { ProjectsByMachineChart } from "./components/projects-by-machine-chart";

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-6">
      <StatsCards />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <DowntimeChart data={downtimeIncidents} />
        <ProjectsByMachineChart data={improvementProjects} />
        <ProjectStatusChart data={improvementProjects} />
      </div>
      <RecentIncidents />
    </div>
  );
}
