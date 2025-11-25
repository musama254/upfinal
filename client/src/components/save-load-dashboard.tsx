import { useState } from "react";
import { Save, FolderOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import type { Widget, DataSource } from "@shared/schema";

interface SaveLoadDashboardProps {
  widgets: Widget[];
  dataSources: DataSource[];
  onLoad: (widgets: Widget[], dataSources: DataSource[]) => void;
}

export function SaveLoadDashboard({
  widgets,
  dataSources,
  onLoad,
}: SaveLoadDashboardProps) {
  const [saveOpen, setSaveOpen] = useState(false);
  const [loadOpen, setLoadOpen] = useState(false);
  const [dashboardName, setDashboardName] = useState("");
  const { toast } = useToast();

  const savedDashboards = JSON.parse(
    localStorage.getItem("dashboards") || "[]"
  ) as Array<{ name: string; widgets: Widget[]; dataSources: DataSource[] }>;

  const handleSave = () => {
    if (!dashboardName.trim()) return;

    const dashboard = {
      name: dashboardName,
      widgets,
      dataSources,
    };

    const existing = savedDashboards.filter((d) => d.name !== dashboardName);
    localStorage.setItem("dashboards", JSON.stringify([...existing, dashboard]));

    toast({
      title: "Dashboard Saved",
      description: `"${dashboardName}" has been saved successfully`,
    });

    setDashboardName("");
    setSaveOpen(false);
  };

  const handleLoad = (dashboard: { widgets: Widget[]; dataSources: DataSource[] }) => {
    onLoad(dashboard.widgets, dashboard.dataSources);
    setLoadOpen(false);
    toast({
      title: "Dashboard Loaded",
      description: "Your dashboard has been restored",
    });
  };

  const handleDelete = (name: string) => {
    const filtered = savedDashboards.filter((d) => d.name !== name);
    localStorage.setItem("dashboards", JSON.stringify(filtered));
    toast({
      title: "Dashboard Deleted",
      description: `"${name}" has been removed`,
    });
    setLoadOpen(false);
  };

  return (
    <div className="flex gap-2">
      <Dialog open={saveOpen} onOpenChange={setSaveOpen}>
        <DialogTrigger asChild>
          <Button size="icon" variant="ghost" data-testid="button-save-dashboard">
            <Save className="w-5 h-5" />
          </Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Save Dashboard</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 pt-4">
            <div className="space-y-2">
              <Label htmlFor="name">Dashboard Name</Label>
              <Input
                id="name"
                value={dashboardName}
                onChange={(e) => setDashboardName(e.target.value)}
                placeholder="My Dashboard"
                className="min-h-11"
                data-testid="input-dashboard-name"
              />
            </div>
            <Button
              onClick={handleSave}
              className="w-full"
              disabled={!dashboardName.trim()}
              data-testid="button-confirm-save"
            >
              Save Dashboard
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={loadOpen} onOpenChange={setLoadOpen}>
        <DialogTrigger asChild>
          <Button size="icon" variant="ghost" data-testid="button-load-dashboard">
            <FolderOpen className="w-5 h-5" />
          </Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Load Dashboard</DialogTitle>
          </DialogHeader>
          <div className="space-y-3 pt-4 max-h-96 overflow-y-auto">
            {savedDashboards.length === 0 ? (
              <p className="text-center text-muted-foreground py-8">
                No saved dashboards yet
              </p>
            ) : (
              savedDashboards.map((dashboard) => (
                <Card key={dashboard.name} className="overflow-hidden">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex-1 min-w-0">
                        <p className="font-medium truncate">{dashboard.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {dashboard.widgets.length} widgets
                        </p>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          onClick={() => handleLoad(dashboard)}
                          data-testid={`button-load-${dashboard.name}`}
                        >
                          Load
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => handleDelete(dashboard.name)}
                          data-testid={`button-delete-${dashboard.name}`}
                        >
                          Delete
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
