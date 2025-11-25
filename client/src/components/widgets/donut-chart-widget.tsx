import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts";

interface DonutChartWidgetProps {
  data: any[];
  config?: {
    colors?: string[];
    xAxisKey?: string;
    yAxisKey?: string;
    showLegend?: boolean;
  };
}

export function DonutChartWidget({ data, config }: DonutChartWidgetProps) {
  if (!data || data.length === 0) {
    return (
      <div className="flex items-center justify-center h-64 text-muted-foreground">
        No data available
      </div>
    );
  }

  const nameKey = config?.xAxisKey || Object.keys(data[0])[0];
  const valueKey = config?.yAxisKey || Object.keys(data[0])[1] || Object.keys(data[0])[0];
  const colors = config?.colors || ["#3b82f6", "#0ea5e9", "#06b6d4", "#14b8a6"];

  const chartData = data.map((item) => ({
    name: item[nameKey],
    value: Number(item[valueKey]) || 0,
  }));

  return (
    <div className="h-72 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={chartData}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={80}
            label={(entry) => entry.name}
          >
            {chartData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              backgroundColor: "hsl(var(--popover))",
              border: "1px solid hsl(var(--border))",
              borderRadius: "6px",
            }}
          />
          {config?.showLegend !== false && <Legend />}
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
