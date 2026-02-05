"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { downtimeIncidents as initialIncidents } from "@/lib/data";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import type { DowntimeIncident, DowntimeStatus } from "@/lib/types";
import { PlusCircle } from "lucide-react";
import { DowntimeForm, formSchema } from "./components/downtime-form";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import Image from "next/image";
import { z } from "zod";
import { Input } from "@/components/ui/input";

const statusConfig: Record<
  DowntimeStatus,
  { variant: "default" | "secondary" | "destructive" | "outline"; className?: string }
> = {
  Open: { variant: "destructive" },
  Closed: { variant: "default", className: "bg-green-500 hover:bg-green-500/90" },
  Monitoring: { variant: "secondary", className: "bg-yellow-500 hover:bg-yellow-500/90" },
  "By-pass": { variant: "outline" },
};

export default function DowntimePage() {
  const [incidents, setIncidents] = React.useState<DowntimeIncident[]>(initialIncidents);
  const [isCreateDialogOpen, setCreateDialogOpen] = React.useState(false);
  const [machineFilter, setMachineFilter] = React.useState("");

  const handleAddIncident = (values: z.infer<typeof formSchema>) => {
    const { pictureBefore, pictureAfter, ...otherValues } = values;
    const newIncident: DowntimeIncident = {
      id: `INC${Date.now()}`,
      ...otherValues,
      pictureBeforeUrl: "https://picsum.photos/seed/new-before/300/200",
      pictureAfterUrl: "https://picsum.photos/seed/new-after/300/200",
    };
    setIncidents([newIncident, ...incidents]);
    setCreateDialogOpen(false);
  };

  const filteredIncidents = incidents.filter((incident) =>
    incident.machineType.toLowerCase().includes(machineFilter.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <h2 className="text-2xl font-bold tracking-tight">Downtime Records</h2>
        <div className="flex items-center gap-2">
          <Input
            placeholder="Filter by machine..."
            value={machineFilter}
            onChange={(e) => setMachineFilter(e.target.value)}
            className="w-full md:w-64"
          />
          <Dialog open={isCreateDialogOpen} onOpenChange={setCreateDialogOpen}>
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
              <DowntimeForm onFinish={handleAddIncident} />
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <div className="rounded-lg border shadow-sm">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Date</TableHead>
              <TableHead>Machine</TableHead>
              <TableHead>Root Cause</TableHead>
              <TableHead>รูปภาพ</TableHead>
              <TableHead className="text-right">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredIncidents.map((incident) => (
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
                  <Dialog>
                    <DialogTrigger asChild>
                      <Image
                        src={incident.pictureBeforeUrl}
                        alt="Before"
                        width={60}
                        height={40}
                        className="cursor-pointer rounded-md object-cover transition-opacity hover:opacity-80"
                        data-ai-hint="machine breakdown"
                      />
                    </DialogTrigger>
                    <DialogContent className="max-w-md p-2 sm:max-w-[40vw]">
                      <DialogHeader>
                        <DialogTitle className="sr-only">Before Maintenance</DialogTitle>
                        <DialogDescription className="sr-only">Image of {incident.machineType} on Line {incident.lineNumber} before maintenance.</DialogDescription>
                      </DialogHeader>
                      <Image
                        src={incident.pictureBeforeUrl}
                        alt="Before"
                        width={1200}
                        height={800}
                        className="h-auto w-full rounded-lg"
                      />
                    </DialogContent>
                  </Dialog>
                  <Dialog>
                    <DialogTrigger asChild>
                      <Image
                        src={incident.pictureAfterUrl}
                        alt="After"
                        width={60}
                        height={40}
                        className="cursor-pointer rounded-md object-cover transition-opacity hover:opacity-80"
                        data-ai-hint="machine repaired"
                      />
                    </DialogTrigger>
                    <DialogContent className="max-w-md p-2 sm:max-w-[40vw]">
                      <DialogHeader>
                        <DialogTitle className="sr-only">After Maintenance</DialogTitle>
                        <DialogDescription className="sr-only">Image of {incident.machineType} on Line {incident.lineNumber} after maintenance.</DialogDescription>
                      </DialogHeader>
                      <Image
                        src={incident.pictureAfterUrl}
                        alt="After"
                        width={1200}
                        height={800}
                        className="h-auto w-full rounded-lg"
                      />
                    </DialogContent>
                  </Dialog>
                </TableCell>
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
      </div>
    </div>
  );
}
