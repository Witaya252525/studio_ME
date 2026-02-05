import { Button } from "@/components/ui/button";
import { downtimeIncidents } from "@/lib/data";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import type { DowntimeStatus } from "@/lib/types";
import { PlusCircle } from "lucide-react";
import { DowntimeForm } from "./components/downtime-form";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import Image from "next/image";

const statusVariant: Record<
  DowntimeStatus,
  "default" | "secondary" | "destructive" | "outline"
> = {
  Open: "destructive",
  Closed: "default",
  Monitoring: "secondary",
  "By-pass": "outline",
};

export default function DowntimePage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold tracking-tight">Downtime Records</h2>
        <Dialog>
          <DialogTrigger asChild>
            <Button>
              <PlusCircle className="mr-2 h-4 w-4" />
              Record Incident
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-2xl">
            <DialogHeader>
              <DialogTitle>Record New Downtime Incident</DialogTitle>
              <DialogDescription>
                Fill out the form below to log a new machine breakdown.
              </DialogDescription>
            </DialogHeader>
            <DowntimeForm />
          </DialogContent>
        </Dialog>
      </div>

      <div className="rounded-lg border shadow-sm">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Date</TableHead>
              <TableHead>Machine</TableHead>
              <TableHead>Root Cause</TableHead>
              <TableHead>Images</TableHead>
              <TableHead className="text-right">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {downtimeIncidents.map((incident) => (
              <TableRow key={incident.id}>
                <TableCell>{incident.date}</TableCell>
                <TableCell>
                  <div className="font-medium">{incident.machineType}</div>
                  <div className="text-sm text-muted-foreground">
                    Line {incident.lineNumber}
                  </div>
                </TableCell>
                <TableCell>{incident.rootCause}</TableCell>
                <TableCell className="flex gap-2">
                    <Image src={incident.pictureBeforeUrl} alt="Before" width={60} height={40} className="rounded-md" data-ai-hint="machine breakdown" />
                    <Image src={incident.pictureAfterUrl} alt="After" width={60} height={40} className="rounded-md" data-ai-hint="machine repaired" />
                </TableCell>
                <TableCell className="text-right">
                  <Badge variant={statusVariant[incident.status]}>
                    {incident.status}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
