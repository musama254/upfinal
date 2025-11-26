import { useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import dashboardHeroImage from "@assets/generated_images/dashboard_data_visualization_hero.png";
import { BottomNav } from "@/components/bottom-nav";
import { WidgetCard } from "@/components/widget-card";
import { WidgetBuilderSheet } from "@/components/widget-builder-sheet";
import { DataSourceUpload } from "@/components/data-source-upload";
import { ExportPanel } from "@/components/export-panel";
import { SaveLoadDashboard } from "@/components/save-load-dashboard";
import type { Widget, DataSource } from "@shared/schema";
import GridLayout from "react-grid-layout";
import "react-grid-layout/css/styles.css";

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState<"dashboard" | "widgets" | "data" | "export">("dashboard");
  const [widgets, setWidgets] = useState<Widget[]>([]);
  const [dataSources, setDataSources] = useState<DataSource[]>([]);
  const [selectedWidget, setSelectedWidget] = useState<Widget | null>(null);
  const [isWidgetBuilderOpen, setIsWidgetBuilderOpen] = useState(false);

  const handleAddWidget = () => {
    setActiveTab("widgets");
  };

  const handleEditWidget = (widget: Widget) => {
    setSelectedWidget(widget);
    setIsWidgetBuilderOpen(true);
  };

  const handleSaveWidget = (widget: Widget) => {
    if (selectedWidget?.id) {
      setWidgets(widgets.map((w) => (w.id === widget.id ? widget : w)));
    } else {
      const newWidget = {
        ...widget,
        x: 0,
        y: widgets.length > 0 ? Math.max(...widgets.map(w => w.y + w.h)) : 0,
        w: 2,
        h: 2,
      };
      setWidgets([...widgets, newWidget]);
    }
    setIsWidgetBuilderOpen(false);
    setSelectedWidget(null);
  };

  const handleDeleteWidget = (widgetId: string) => {
    setWidgets(widgets.filter((w) => w.id !== widgetId));
  };

  const handleAddDataSource = (dataSource: DataSource) => {
    setDataSources([...dataSources, dataSource]);
  };

  const handleDeleteDataSource = (dataSourceId: string) => {
    setDataSources(dataSources.filter((ds) => ds.id !== dataSourceId));
  };

  const handleLoadDashboard = (widgets: Widget[], dataSources: DataSource[]) => {
    setWidgets(widgets);
    setDataSources(dataSources);
  };

  const handleLayoutChange = (layout: any[]) => {
    setWidgets(widgets.map((widget) => {
      const layoutItem = layout.find((l) => l.i === widget.id);
      if (layoutItem) {
        return {
          ...widget,
          x: layoutItem.x,
          y: layoutItem.y,
          w: layoutItem.w,
          h: layoutItem.h,
        };
      }
      return widget;
    }));
  };

  return (
    <div className="flex flex-col h-screen bg-background">
      <header className="sticky top-0 z-50 flex items-center justify-between px-4 h-14 border-b bg-background">
        <div className="flex items-center gap-4">
          <a href="/" className="text-lg font-semibold hover-elevate active-elevate-2 px-2 py-1 rounded-md">
            ← Home
          </a>
          <h1 className="text-lg font-semibold">Dashboard Builder</h1>
        </div>
        <SaveLoadDashboard
          widgets={widgets}
          dataSources={dataSources}
          onLoad={handleLoadDashboard}
        />
      </header>

      <main className="flex-1 overflow-auto pb-20 md:pb-4">
        {activeTab === "dashboard" && (
          <div className="p-4">
            {widgets.length === 0 ? (
              <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
                <img src={dashboardHeroImage} alt="Dashboard visualization" className="w-full max-w-2xl h-auto rounded-lg shadow-md mb-8" />
                <h2 className="text-xl font-semibold mb-2">No widgets yet</h2>
                <p className="text-muted-foreground mb-6 max-w-sm">
                  Tap the + button below to add your first widget and start building your dashboard
                </p>
              </div>
            ) : (
              <GridLayout
                className="layout"
                layout={widgets.map((w) => ({
                  i: w.id,
                  x: w.x,
                  y: w.y,
                  w: w.w,
                  h: w.h,
                }))}
                cols={4}
                rowHeight={150}
                width={Math.min(window.innerWidth - 32, 1200)}
                onLayoutChange={handleLayoutChange}
                draggableHandle=".drag-handle"
                compactType="vertical"
                preventCollision={false}
              >
                {widgets.map((widget) => (
                  <div key={widget.id}>
                    <WidgetCard
                      widget={widget}
                      dataSource={dataSources.find((ds) => ds.id === widget.dataSourceId)}
                      onEdit={() => handleEditWidget(widget)}
                      onDelete={() => handleDeleteWidget(widget.id)}
                    />
                  </div>
                ))}
              </GridLayout>
            )}
          </div>
        )}

        {activeTab === "widgets" && (
          <div className="p-4">
            <div className="mb-4">
              <h2 className="text-xl font-semibold mb-2">Widget Library</h2>
              <p className="text-muted-foreground text-sm">
                Choose from pre-designed widget templates
              </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {["metric", "bar", "line", "pie", "donut", "table"].map((type) => (
                <button
                  key={type}
                  onClick={() => {
                    setSelectedWidget({
                      id: "",
                      type: type as any,
                      title: `New ${type.charAt(0).toUpperCase() + type.slice(1)}`,
                      x: 0,
                      y: 0,
                      w: 2,
                      h: 2,
                      config: {
                        colors: ["#3b82f6", "#0ea5e9", "#06b6d4", "#14b8a6"],
                        showGrid: true,
                        showLegend: true,
                      },
                    });
                    setIsWidgetBuilderOpen(true);
                  }}
                  className="aspect-square rounded-md border bg-card p-4 hover-elevate active-elevate-2 flex flex-col items-center justify-center gap-2"
                  data-testid={`button-add-${type}`}
                >
                  <div className="w-12 h-12 rounded-md bg-primary/10 flex items-center justify-center">
                    <div className="text-primary text-2xl">
                      {type === "metric" && "123"}
                      {type === "bar" && "▂▃▅▇"}
                      {type === "line" && "〰"}
                      {type === "pie" && "◔"}
                      {type === "donut" && "◎"}
                      {type === "table" && "▦"}
                    </div>
                  </div>
                  <span className="text-sm font-medium capitalize">{type}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {activeTab === "data" && (
          <DataSourceUpload
            dataSources={dataSources}
            onAddDataSource={handleAddDataSource}
            onDeleteDataSource={handleDeleteDataSource}
          />
        )}

        {activeTab === "export" && (
          <ExportPanel widgets={widgets} dataSources={dataSources} />
        )}
      </main>

      <Button
        size="icon"
        className="fixed bottom-20 right-4 md:bottom-6 w-14 h-14 rounded-full shadow-lg z-40"
        onClick={handleAddWidget}
        data-testid="button-add-widget-fab"
      >
        <Plus className="w-6 h-6" />
      </Button>

      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />

      <WidgetBuilderSheet
        open={isWidgetBuilderOpen}
        onOpenChange={setIsWidgetBuilderOpen}
        widget={selectedWidget}
        dataSources={dataSources}
        onSave={handleSaveWidget}
      />
    </div>
  );
}
