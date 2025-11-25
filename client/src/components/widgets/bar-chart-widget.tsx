import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

interface BarChartWidgetProps {
  data: any[];
  config?: {
    colors?: string[];
    xAxisKey?: string;
    yAxisKey?: string;
    showGrid?: boolean;
    showLegend?: boolean;
  };
}

export function BarChartWidget({ data, config }: BarChartWidgetProps) {
  if (!data || data.length === 0) {
    return (
      <div className="flex items-center justify-center h-64 text-muted-foreground">
        No data available
      </div>
    );
  }

  const xKey = config?.xAxisKey || Object.keys(data[0])[0];
  const yKey = config?.yAxisKey || Object.keys(data[0])[1] || Object.keys(data[0])[0];
  const colors = config?.colors || ["#3b82f6"];

  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          {config?.showGrid !== false && <CartesianGrid strokeDasharray="3 3" opacity={0.2} />}
          <XAxis dataKey={xKey} tick={{ fontSize: 12 }} />
          <YAxis tick={{ fontSize: 12 }} />
          <Tooltip
            contentStyle={{
              backgroundColor: "hsl(var(--popover))",
              border: "1px solid hsl(var(--border))",
              borderRadius: "6px",
            }}
          />
          {config?.showLegend !== false && <Legend />}
          <Bar dataKey={yKey} fill={colors[0]} radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
