"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Cell,
} from "recharts";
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

const barColors = [
  "hsl(var(--chart-1))",
  "hsl(var(--chart-2))",
  "hsl(var(--chart-3))",
  "hsl(var(--chart-4))",
  "hsl(var(--chart-5))",
];

export function ProjectsByMachineChart({ data }: ProjectsByMachineChartProps) {
  const chartData = data.reduce((acc, project) => {
    const machineName = project.machineName.split(" - ")[0];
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
    },
    ...chartData.reduce((acc, entry) => {
      acc[entry.machineName as keyof typeof acc] = {
        label: entry.machineName,
      };
      return acc;
    }, {} as any),
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Projects by Machine</CardTitle>
        <CardDescription>
          Number of improvement projects per machine.
        </CardDescription>
      </CardHeader>
      <CardContent className="pb-4">
        <ChartContainer config={chartConfig} className="h-[350px] w-full">
          <BarChart data={chartData} accessibilityLayer>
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
              content={<ChartTooltipContent hideLabel />}
            />
            <Bar dataKey="count" radius={4}>
              {chartData.map((entry, index) => (
                <Cell
                  key={`cell-${entry.machineName}`}
                  fill={barColors[index % barColors.length]}
                />
              ))}
            </Bar>
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
