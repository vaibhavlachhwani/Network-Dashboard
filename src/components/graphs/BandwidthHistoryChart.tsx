import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "../ui/chart";
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";
import { TrendData } from "@/types";
import { format } from "date-fns";

type BandwidthHistoryChartProps = {
  bandwidthHistory: TrendData[];
};

const chartConfig = {
  avgBandwidth: {
    label: "Avg Bandwidth",
    color: "var(--chart-1)",
  },
  maxBandwidth: {
    label: "Max Bandwidth",
    color: "var(--chart-2)",
  },
} satisfies ChartConfig;

export function BandwidthHistoryChart({
  bandwidthHistory,
}: BandwidthHistoryChartProps) {
  return (
    <ChartContainer config={chartConfig} className="h-full w-full">
      <AreaChart
        accessibilityLayer
        data={bandwidthHistory}
        margin={{ left: 0, right: 16, top: 4 }}
      >
        <CartesianGrid vertical={false} />

        <XAxis
          dataKey="time"
          tickFormatter={(value) => format(new Date(value), "HH:mm:ss")}
          tickLine={true}
          axisLine={false}
        />
        <YAxis
          tickFormatter={(value) => `${Number(value).toFixed(2)}`}
          tickLine={false}
          axisLine={false}
          label={{ value: "Mbps", angle: -90, position: "insideLeft" }}
        />

        <ChartTooltip
          cursor={true}
          content={
            <ChartTooltipContent
              labelFormatter={(label) => format(new Date(label), "PPpp")}
              formatter={(value, name) =>
                `${Number(value).toFixed(2)} Mbps (${
                  chartConfig[name as keyof typeof chartConfig].label
                })`
              }
            />
          }
        />

        <defs>
          <linearGradient id="fillAvgBandwidth" x1="0" y1="0" x2="0" y2="1">
            <stop
              offset="5%"
              stopColor="var(--color-avgBandwidth)"
              stopOpacity={0.8}
            />
            <stop
              offset="95%"
              stopColor="var(--color-avgBandwidth)"
              stopOpacity={0.1}
            />
          </linearGradient>
          <linearGradient id="fillMaxBandwidth" x1="0" y1="0" x2="0" y2="1">
            <stop
              offset="5%"
              stopColor="var(--color-maxBandwidth)"
              stopOpacity={0.8}
            />
            <stop
              offset="95%"
              stopColor="var(--color-maxBandwidth)"
              stopOpacity={0.1}
            />
          </linearGradient>
        </defs>

        <Area
          dataKey="avgBandwidth"
          type="monotone"
          fill="url(#fillAvgBandwidth)"
          stroke="var(--color-avgBandwidth)"
          stackId="a"
          connectNulls={true}
          isAnimationActive={false}
        />
        <Area
          dataKey="maxBandwidth"
          type="monotone"
          fill="url(#fillMaxBandwidth)"
          stroke="var(--color-maxBandwidth)"
          stackId="b"
          connectNulls={true}
          isAnimationActive={false}
        />
      </AreaChart>
    </ChartContainer>
  );
}
