import { GripVertical, Pencil, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { MetricWidget } from "@/components/widgets/metric-widget";
import { BarChartWidget } from "@/components/widgets/bar-chart-widget";
import { LineChartWidget } from "@/components/widgets/line-chart-widget";
import { PieChartWidget } from "@/components/widgets/pie-chart-widget";
import { DonutChartWidget } from "@/components/widgets/donut-chart-widget";
import { TableWidget } from "@/components/widgets/table-widget";
import type { Widget, DataSource } from "@shared/schema";

interface WidgetCardProps {
  widget: Widget;
  dataSource?: DataSource;
  onEdit: () => void;
  onDelete: () => void;
}

export function WidgetCard({ widget, dataSource, onEdit, onDelete }: WidgetCardProps) {
  const renderWidget = () => {
    if (!dataSource || !dataSource.data.length) {
      return (
        <div className="flex items-center justify-center h-48 text-muted-foreground text-sm">
          No data source connected
        </div>
      );
    }

    switch (widget.type) {
      case "metric":
        return <MetricWidget data={dataSource.data} config={widget.config} />;
      case "bar":
        return <BarChartWidget data={dataSource.data} config={widget.config} />;
      case "line":
        return <LineChartWidget data={dataSource.data} config={widget.config} />;
      case "pie":
        return <PieChartWidget data={dataSource.data} config={widget.config} />;
      case "donut":
        return <DonutChartWidget data={dataSource.data} config={widget.config} />;
      case "table":
        return <TableWidget data={dataSource.data} columns={dataSource.columns} />;
      default:
        return null;
    }
  };

  return (
    <Card className="overflow-hidden h-full flex flex-col" data-testid={`widget-card-${widget.id}`}>
      <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-3 flex-shrink-0">
        <div className="flex items-center gap-2 flex-1 min-w-0">
          <div className="drag-handle cursor-move">
            <GripVertical className="w-5 h-5 text-muted-foreground flex-shrink-0" />
          </div>
          <h3 className="font-medium truncate" data-testid={`widget-title-${widget.id}`}>
            {widget.title}
          </h3>
        </div>
        <div className="flex items-center gap-1 flex-shrink-0">
          <Button
            size="icon"
            variant="ghost"
            className="h-8 w-8"
            onClick={onEdit}
            data-testid={`button-edit-${widget.id}`}
          >
            <Pencil className="w-4 h-4" />
          </Button>
          <Button
            size="icon"
            variant="ghost"
            className="h-8 w-8"
            onClick={onDelete}
            data-testid={`button-delete-${widget.id}`}
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      </CardHeader>
      <CardContent className="pt-0 flex-1 overflow-auto">{renderWidget()}</CardContent>
    </Card>
  );
}
