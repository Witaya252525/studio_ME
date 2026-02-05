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
  ChartLegend,
  ChartLegendContent,
} from "@/components/ui/chart";
import type { ImprovementProject } from "@/lib/types";

interface ProjectStatusChartProps {
  data: ImprovementProject[];
}

const renderCustomizedLabel = ({
  cx,
  cy,
  midAngle,
  innerRadius,
  outerRadius,
  percent,
}: any) => {
  const RADIAN = Math.PI / 180;
  const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);

  if (percent < 0.05) {
    return null;
  }

  return (
    <text
      x={x}
      y={y}
      fill="hsl(var(--primary-foreground))"
      textAnchor="middle"
      dominantBaseline="central"
      className="text-xs font-bold"
    >
      {`${(percent * 100).toFixed(0)}%`}
    </text>
  );
};


export function ProjectStatusChart({ data }: ProjectStatusChartProps) {
  const chartData = data.reduce((acc, project) => {
    const existing = acc.find((item) => item.status === project.status);
    if (existing) {
      existing.count++;
    } else {
      acc.push({ status: project.status, count: 1 });
    }
    return acc;
  }, [] as { status: string; count: number }[]);
  
  const chartConfig = {
    count: {
      label: "Projects",
    },
    "On going": {
      label: "On Going",
      color: "hsl(var(--chart-1))",
    },
    "On evaluation": {
      label: "On Evaluation",
      color: "hsl(var(--chart-2))",
    },
    Implement: {
      label: "Implemented",
      color: "hsl(var(--chart-3))",
    },
    "On hold": {
      label: "On Hold",
      color: "hsl(var(--chart-4))",
    },
    "Design Phase": {
      label: "Design Phase",
      color: "hsl(var(--chart-5))",
    },
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Project Status Overview</CardTitle>
        <CardDescription>
          Distribution of improvement projects by their current status.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-1 pb-0">
        <ChartContainer
          config={chartConfig}
          className="mx-auto aspect-square max-h-[300px]"
        >
          <PieChart>
            <Tooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />
            <Pie
              data={chartData}
              dataKey="count"
              nameKey="status"
              innerRadius={60}
              strokeWidth={5}
              labelLine={false}
              label={renderCustomizedLabel}
            >
              {chartData.map((entry) => (
                <Cell
                  key={`cell-${entry.status}`}
                  fill={chartConfig[entry.status as keyof typeof chartConfig]?.color}
                />
              ))}
            </Pie>
            <ChartLegend
              content={<ChartLegendContent nameKey="status" />}
              className="-translate-y-2 flex-wrap gap-2 [&>*]:basis-1/4 [&>*]:justify-center"
            />
          </PieChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
