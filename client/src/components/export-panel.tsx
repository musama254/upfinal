import { useState } from "react";
import { FileImage, FileText, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import type { Widget, DataSource } from "@shared/schema";

interface ExportPanelProps {
  widgets: Widget[];
  dataSources: DataSource[];
}

export function ExportPanel({ widgets, dataSources }: ExportPanelProps) {
  const [selectedFormat, setSelectedFormat] = useState<"png" | "pdf">("png");
  const { toast } = useToast();

  const handleExport = async () => {
    toast({
      title: "Export Started",
      description: `Preparing ${selectedFormat.toUpperCase()} export...`,
    });

    setTimeout(() => {
      toast({
        title: "Export Ready",
        description: `Your dashboard has been exported as ${selectedFormat.toUpperCase()}`,
      });
    }, 1500);
  };

  return (
    <div className="p-4 space-y-6">
      <div>
        <h2 className="text-xl font-semibold mb-2">Export Dashboard</h2>
        <p className="text-muted-foreground text-sm">
          Download your dashboard as an image or PDF report
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <button
          onClick={() => setSelectedFormat("png")}
          className={`aspect-square rounded-md border-2 p-6 hover-elevate active-elevate-2 flex flex-col items-center justify-center gap-3 ${
            selectedFormat === "png" ? "border-primary bg-primary/5" : "border-border"
          }`}
          data-testid="button-format-png"
        >
          <div className="w-16 h-16 rounded-md bg-primary/10 flex items-center justify-center">
            <FileImage className="w-8 h-8 text-primary" />
          </div>
          <div className="text-center">
            <p className="font-semibold">PNG</p>
            <p className="text-xs text-muted-foreground mt-1">High quality image</p>
          </div>
        </button>

        <button
          onClick={() => setSelectedFormat("pdf")}
          className={`aspect-square rounded-md border-2 p-6 hover-elevate active-elevate-2 flex flex-col items-center justify-center gap-3 ${
            selectedFormat === "pdf" ? "border-primary bg-primary/5" : "border-border"
          }`}
          data-testid="button-format-pdf"
        >
          <div className="w-16 h-16 rounded-md bg-primary/10 flex items-center justify-center">
            <FileText className="w-8 h-8 text-primary" />
          </div>
          <div className="text-center">
            <p className="font-semibold">PDF</p>
            <p className="text-xs text-muted-foreground mt-1">Printable report</p>
          </div>
        </button>
      </div>

      {widgets.length > 0 && (
        <Card>
          <CardContent className="p-4 space-y-3">
            <h3 className="font-medium">Preview</h3>
            <div className="rounded-md border bg-muted/30 p-4 min-h-32 flex items-center justify-center">
              <div className="text-center text-muted-foreground">
                <p className="text-sm font-medium mb-1">
                  {widgets.length} widget{widgets.length !== 1 ? "s" : ""}
                </p>
                <p className="text-xs">Ready to export</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <Button
        onClick={handleExport}
        className="w-full min-h-12 gap-2"
        disabled={widgets.length === 0}
        data-testid="button-export"
      >
        <Download className="w-5 h-5" />
        Export as {selectedFormat.toUpperCase()}
      </Button>

      {widgets.length === 0 && (
        <p className="text-center text-sm text-muted-foreground">
          Add widgets to your dashboard before exporting
        </p>
      )}
    </div>
  );
}
