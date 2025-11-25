interface MetricWidgetProps {
  data: any[];
  config?: {
    yAxisKey?: string;
  };
}

export function MetricWidget({ data, config }: MetricWidgetProps) {
  if (!data || data.length === 0) {
    return (
      <div className="flex items-center justify-center h-32 text-muted-foreground">
        No data available
      </div>
    );
  }

  const key = config?.yAxisKey || Object.keys(data[0])[0];
  const values = data.map((item) => Number(item[key]) || 0);
  const total = values.reduce((sum, val) => sum + val, 0);
  const average = total / values.length;
  const max = Math.max(...values);

  return (
    <div className="py-6">
      <div className="text-center">
        <div className="text-5xl md:text-6xl font-bold tabular-nums mb-2" data-testid="metric-value">
          {average.toLocaleString(undefined, { maximumFractionDigits: 1 })}
        </div>
        <div className="text-muted-foreground text-sm">Average Value</div>
        <div className="flex justify-center gap-6 mt-6 text-sm">
          <div>
            <div className="font-semibold tabular-nums">{total.toLocaleString()}</div>
            <div className="text-muted-foreground text-xs">Total</div>
          </div>
          <div>
            <div className="font-semibold tabular-nums">{max.toLocaleString()}</div>
            <div className="text-muted-foreground text-xs">Peak</div>
          </div>
        </div>
      </div>
    </div>
  );
}
