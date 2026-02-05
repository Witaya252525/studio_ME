import { improvementProjects } from "@/lib/data";
import { ProjectStatusChart } from "./components/project-status-chart";
import { RecentIncidents } from "./components/recent-incidents";
import { ProjectsByMachineChart } from "./components/projects-by-machine-chart";

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-6 md:grid-cols-2">
        <ProjectsByMachineChart data={improvementProjects} />
        <ProjectStatusChart data={improvementProjects} />
      </div>
      <RecentIncidents />
    </div>
  );
}
