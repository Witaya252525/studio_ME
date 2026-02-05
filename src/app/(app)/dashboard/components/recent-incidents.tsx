import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { downtimeIncidents } from "@/lib/data";
import { DowntimeStatus } from "@/lib/types";

const statusConfig: Record<
  DowntimeStatus,
  { variant: "default" | "secondary" | "destructive" | "outline", className?: string }
> = {
  Open: { variant: "destructive" },
  Closed: { variant: "default", className: "bg-green-500 hover:bg-green-500/90" },
  Monitoring: { variant: "secondary", className: "bg-yellow-500 hover:bg-yellow-500/90" },
  "By-pass": { variant: "outline" },
};

export function RecentIncidents() {
  const recentIncidents = downtimeIncidents.slice(0, 5);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Downtime Incidents</CardTitle>
        <CardDescription>A list of the most recent machine breakdowns.</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Machine</TableHead>
              <TableHead>Root Cause</TableHead>
              <TableHead className="text-right">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {recentIncidents.map((incident) => (
              <TableRow key={incident.id}>
                <TableCell>
                  <div className="font-medium">{incident.machineType}</div>
                  <div className="text-sm text-muted-foreground">Line {incident.lineNumber}</div>
                </TableCell>
                <TableCell>{incident.rootCause}</TableCell>
                <TableCell className="text-right">
                  <Badge
                    variant={statusConfig[incident.status].variant}
                    className={statusConfig[incident.status].className}
                  >
                    {incident.status}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
