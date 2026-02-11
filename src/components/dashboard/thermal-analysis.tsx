"use client";

import { Line, LineChart, CartesianGrid, XAxis, YAxis, Tooltip } from "recharts";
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
import { thermalChartData, thermalChartConfig } from "@/lib/data";

export default function ThermalAnalysis() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Thermal Analysis Trend</CardTitle>
        <CardDescription>Body temperature (°C) over the last 24 hours for Cow #452</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={thermalChartConfig} className="h-[300px] w-full">
          <LineChart
            data={thermalChartData}
            margin={{
              top: 5,
              right: 20,
              left: 10,
              bottom: 5,
            }}
          >
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis
              dataKey="time"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
            />
            <YAxis 
                domain={[38, 41]}
                tickLine={false}
                axisLine={false}
                tickMargin={8}
            />
            <Tooltip
              cursor={false}
              content={<ChartTooltipContent indicator="dot" />}
            />
            <Line
              dataKey="temperature"
              type="monotone"
              stroke="var(--color-temperature)"
              strokeWidth={2}
              dot={true}
            />
          </LineChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
