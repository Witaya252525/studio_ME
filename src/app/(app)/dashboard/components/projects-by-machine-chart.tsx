"use client";

import { Pie, PieChart, Tooltip, Cell } from "recharts";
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

const renderCustomizedLabel = ({
  cx,
  cy,
  midAngle,
  outerRadius,
  machineName,
  count,
  percent,
}: any) => {
  const RADIAN = Math.PI / 180;
  const radius = outerRadius + 25;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);

  if (percent < 0.05) {
    return null;
  }

  return (
    <text
      x={x}
      y={y}
      fill="hsl(var(--foreground))"
      textAnchor={x > cx ? "start" : "end"}
      dominantBaseline="central"
      className="text-xs"
    >
      {`${machineName} (${count}, ${(percent * 100).toFixed(0)}%)`}
    </text>
  );
};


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
    },
    ...chartData.reduce((acc, entry) => {
        acc[entry.machineName as keyof typeof acc] = {
            label: entry.machineName,
        };
        return acc;
    }, {} as any)
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Projects by Machine</CardTitle>
        <CardDescription>
          Number of improvement projects per machine.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-1 pb-0">
        <ChartContainer
          config={chartConfig}
          className="mx-auto aspect-square max-h-[350px]"
        >
          <PieChart>
            <Tooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />
            <Pie
              data={chartData}
              dataKey="count"
              nameKey="machineName"
              strokeWidth={5}
              labelLine={false}
              label={renderCustomizedLabel}
              outerRadius={80}
              innerRadius={40}
            >
                {chartData.map((entry, index) => (
                    <Cell key={`cell-${entry.machineName}`} fill={barColors[index % barColors.length]} />
                ))}
            </Pie>
          </PieChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
