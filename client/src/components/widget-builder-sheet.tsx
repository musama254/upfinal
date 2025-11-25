import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { chartColorPresets, type Widget, type DataSource } from "@shared/schema";
import { nanoid } from "nanoid";

interface WidgetBuilderSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  widget: Widget | null;
  dataSources: DataSource[];
  onSave: (widget: Widget) => void;
}

export function WidgetBuilderSheet({
  open,
  onOpenChange,
  widget,
  dataSources,
  onSave,
}: WidgetBuilderSheetProps) {
  const [title, setTitle] = useState("");
  const [dataSourceId, setDataSourceId] = useState("");
  const [selectedPreset, setSelectedPreset] = useState(0);
  const [xAxisKey, setXAxisKey] = useState("");
  const [yAxisKey, setYAxisKey] = useState("");
  const [showGrid, setShowGrid] = useState(true);
  const [showLegend, setShowLegend] = useState(true);

  useEffect(() => {
    if (widget) {
      setTitle(widget.title);
      setDataSourceId(widget.dataSourceId || "");
      setXAxisKey(widget.config?.xAxisKey || "");
      setYAxisKey(widget.config?.yAxisKey || "");
      setShowGrid(widget.config?.showGrid ?? true);
      setShowLegend(widget.config?.showLegend ?? true);
    } else {
      setTitle("");
      setDataSourceId("");
      setXAxisKey("");
      setYAxisKey("");
      setShowGrid(true);
      setShowLegend(true);
    }
  }, [widget, open]);

  const handleSave = () => {
    if (!widget || !title || !dataSourceId) return;

    const updatedWidget: Widget = {
      id: widget.id || nanoid(),
      type: widget.type,
      title,
      x: widget.x || 0,
      y: widget.y || 0,
      w: widget.w || 2,
      h: widget.h || 2,
      dataSourceId: dataSourceId || undefined,
      config: {
        colors: chartColorPresets[selectedPreset].colors as any,
        xAxisKey: xAxisKey || undefined,
        yAxisKey: yAxisKey || undefined,
        showGrid,
        showLegend,
      },
    };

    onSave(updatedWidget);
  };

  const selectedDataSource = dataSources.find((ds) => ds.id === dataSourceId);
  const availableColumns = selectedDataSource?.columns || [];

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="bottom" className="h-[85vh] overflow-y-auto">
        <SheetHeader className="pb-4">
          <SheetTitle>
            {widget?.id ? "Edit Widget" : "Create Widget"}
          </SheetTitle>
        </SheetHeader>

        <div className="space-y-6 pb-20">
          <div className="space-y-2">
            <Label htmlFor="title">Widget Title</Label>
            <Input
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter widget title"
              className="min-h-11"
              data-testid="input-widget-title"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="dataSource">Data Source</Label>
            <Select value={dataSourceId} onValueChange={setDataSourceId}>
              <SelectTrigger className="min-h-11" data-testid="select-data-source">
                <SelectValue placeholder="Select data source" />
              </SelectTrigger>
              <SelectContent>
                {dataSources.length === 0 ? (
                  <div className="p-2 text-sm text-muted-foreground">
                    No data sources available
                  </div>
                ) : (
                  dataSources.map((ds) => (
                    <SelectItem key={ds.id} value={ds.id}>
                      {ds.name}
                    </SelectItem>
                  ))
                )}
              </SelectContent>
            </Select>
          </div>

          {widget?.type !== "metric" && widget?.type !== "table" && availableColumns.length > 0 && (
            <>
              <div className="space-y-2">
                <Label htmlFor="xAxis">X-Axis Column</Label>
                <Select value={xAxisKey} onValueChange={setXAxisKey}>
                  <SelectTrigger className="min-h-11" data-testid="select-x-axis">
                    <SelectValue placeholder="Select column" />
                  </SelectTrigger>
                  <SelectContent>
                    {availableColumns.map((col) => (
                      <SelectItem key={col} value={col}>
                        {col}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="yAxis">Y-Axis Column</Label>
                <Select value={yAxisKey} onValueChange={setYAxisKey}>
                  <SelectTrigger className="min-h-11" data-testid="select-y-axis">
                    <SelectValue placeholder="Select column" />
                  </SelectTrigger>
                  <SelectContent>
                    {availableColumns.map((col) => (
                      <SelectItem key={col} value={col}>
                        {col}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </>
          )}

          <div className="space-y-2">
            <Label>Color Palette</Label>
            <div className="grid grid-cols-2 gap-3">
              {chartColorPresets.map((preset, index) => (
                <button
                  key={preset.name}
                  onClick={() => setSelectedPreset(index)}
                  className={`p-3 rounded-md border-2 hover-elevate active-elevate-2 ${
                    selectedPreset === index ? "border-primary" : "border-border"
                  }`}
                  data-testid={`button-color-preset-${preset.name.toLowerCase()}`}
                >
                  <div className="flex gap-1 mb-2">
                    {preset.colors.map((color, i) => (
                      <div
                        key={i}
                        className="flex-1 h-6 rounded-sm"
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                  <span className="text-sm font-medium">{preset.name}</span>
                </button>
              ))}
            </div>
          </div>

          {widget?.type !== "metric" && widget?.type !== "table" && (
            <>
              <div className="flex items-center justify-between py-2">
                <Label htmlFor="showGrid" className="cursor-pointer">
                  Show Grid
                </Label>
                <Switch
                  id="showGrid"
                  checked={showGrid}
                  onCheckedChange={setShowGrid}
                  data-testid="switch-show-grid"
                />
              </div>

              <div className="flex items-center justify-between py-2">
                <Label htmlFor="showLegend" className="cursor-pointer">
                  Show Legend
                </Label>
                <Switch
                  id="showLegend"
                  checked={showLegend}
                  onCheckedChange={setShowLegend}
                  data-testid="switch-show-legend"
                />
              </div>
            </>
          )}

          <Button
            onClick={handleSave}
            className="w-full min-h-12"
            disabled={!title || !dataSourceId}
            data-testid="button-save-widget"
          >
            {widget?.id ? "Update Widget" : "Create Widget"}
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
