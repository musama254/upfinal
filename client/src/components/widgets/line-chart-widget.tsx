import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

interface LineChartWidgetProps {
  data: any[];
  config?: {
    colors?: string[];
    xAxisKey?: string;
    yAxisKey?: string;
    showGrid?: boolean;
    showLegend?: boolean;
  };
}

export function LineChartWidget({ data, config }: LineChartWidgetProps) {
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
        <LineChart data={data}>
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
          <Line
            type="monotone"
            dataKey={yKey}
            stroke={colors[0]}
            strokeWidth={2}
            dot={{ r: 4, fill: colors[0] }}
            activeDot={{ r: 6 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
