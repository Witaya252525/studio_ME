"use client";

import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Tooltip } from "recharts";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltipContent,
} from "@/components/ui/chart";
import type { DowntimeIncident } from "@/lib/types";

interface DowntimeChartProps {
  data: DowntimeIncident[];
}

export function DowntimeChart({ data }: DowntimeChartProps) {
  const chartData = data.reduce((acc, incident) => {
    const existing = acc.find((item) => item.machineType === incident.machineType);
    if (existing) {
      existing.count++;
    } else {
      acc.push({ machineType: incident.machineType, count: 1 });
    }
    return acc;
  }, [] as { machineType: string; count: number }[]);

  const chartConfig = {
    count: {
      label: "Incidents",
      color: "hsl(var(--chart-1))",
    },
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Downtime by Machine Type</CardTitle>
        <CardDescription>
          Number of downtime incidents per machine type.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
          <BarChart accessibilityLayer data={chartData}>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="machineType"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
            />
            <YAxis allowDecimals={false} />
            <Tooltip cursor={false} content={<ChartTooltipContent />} />
            <Bar dataKey="count" fill="var(--color-count)" radius={4} />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
