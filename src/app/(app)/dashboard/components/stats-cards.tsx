import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { TriangleAlert, Lightbulb, Wrench } from "lucide-react";
import { downtimeIncidents, improvementProjects } from "@/lib/data";

export function StatsCards() {
  const openIncidents = downtimeIncidents.filter(
    (i) => i.status === "Open" || i.status === "Monitoring"
  ).length;

  const ongoingProjects = improvementProjects.filter(
    (p) => p.status === "On going" || p.status === "Design Phase"
  ).length;

  const totalDowntimeEvents = downtimeIncidents.length;

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">
            Active Incidents
          </CardTitle>
          <TriangleAlert className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{openIncidents}</div>
          <p className="text-xs text-muted-foreground">
            Currently open or being monitored
          </p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">
            Ongoing Projects
          </CardTitle>
          <Lightbulb className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{ongoingProjects}</div>
          <p className="text-xs text-muted-foreground">
            Projects in design or implementation
          </p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">
            Total Downtime Events
          </CardTitle>
          <Wrench className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{totalDowntimeEvents}</div>
          <p className="text-xs text-muted-foreground">
            In the tracked history
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
