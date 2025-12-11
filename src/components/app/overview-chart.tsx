'use client';

import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import {
  ChartContainer,
  ChartTooltipContent,
} from '@/components/ui/chart';
import type { Task } from '@/lib/types';

type OverviewChartProps = {
  tasks: Task[];
};

export function OverviewChart({ tasks }: OverviewChartProps) {
  const data = [
    {
      name: 'To Do',
      total: tasks.filter((task) => task.status === 'To Do').length,
    },
    {
      name: 'In Progress',
      total: tasks.filter((task) => task.status === 'In Progress').length,
    },
    {
      name: 'Done',
      total: tasks.filter((task) => task.status === 'Done').length,
    },
  ];
  
  const chartConfig = {
    total: {
      label: 'Tasks',
      color: 'hsl(var(--chart-1))',
    },
  };

  return (
    <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
      <BarChart accessibilityLayer data={data}>
        <XAxis
          dataKey="name"
          stroke="#888888"
          fontSize={12}
          tickLine={false}
          axisLine={false}
        />
        <YAxis
          stroke="#888888"
          fontSize={12}
          tickLine={false}
          axisLine={false}
          tickFormatter={(value) => `${value}`}
          allowDecimals={false}
        />
        <Tooltip cursor={{fill: 'hsl(var(--accent))', opacity: 0.5}} content={<ChartTooltipContent hideLabel />} />
        <Bar dataKey="total" fill="hsl(var(--chart-1))" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ChartContainer>
  );
}
