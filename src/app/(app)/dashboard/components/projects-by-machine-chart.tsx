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
import type { ImprovementProject } from "@/lib/types";

interface ProjectsByMachineChartProps {
  data: ImprovementProject[];
}

export function ProjectsByMachineChart({ data }: ProjectsByMachineChartProps) {
    const chartData = data.reduce((acc, project) => {
    const machineName = project.machineName.split(' - ')[0];
    const existing = acc.find((item) => item.machineName === machineName);
    if (existing) {
      existing.count++;
    } else {
      acc.push({ machineName: machineName, count: 1 });
    }
    return acc;
  }, [] as { machineName: string; count: number }[]);

  const chartConfig = {
    count: {
      label: "Projects",
      color: "hsl(var(--chart-2))",
    },
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Projects by Machine</CardTitle>
        <CardDescription>
          Number of improvement projects per machine.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
          <BarChart accessibilityLayer data={chartData}>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="machineName"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
            />
            <YAxis allowDecimals={false} />
            <Tooltip
              cursor={false} 
              content={<ChartTooltipContent />} 
            />
            <Bar dataKey="count" fill="var(--color-count)" radius={4} />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
