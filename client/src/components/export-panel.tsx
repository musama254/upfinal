import { useState } from "react";
import { FileImage, FileText, Download, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import type { Widget, DataSource } from "@shared/schema";

interface ExportPanelProps {
  widgets: Widget[];
  dataSources: DataSource[];
}

export function ExportPanel({ widgets, dataSources }: ExportPanelProps) {
  const [selectedFormat, setSelectedFormat] = useState<"png" | "pdf">("png");
  const [isExporting, setIsExporting] = useState(false);
  const { toast } = useToast();

  const handleExport = async () => {
    if (widgets.length === 0) return;

    setIsExporting(true);
    try {
      // Create a temporary container to render the dashboard
      const container = document.createElement("div");
      container.style.position = "fixed";
      container.style.left = "-9999px";
      container.style.top = "-9999px";
      container.style.width = "1200px";
      container.style.backgroundColor = "white";
      container.style.padding = "20px";
      container.style.borderRadius = "8px";
      document.body.appendChild(container);

      // Create dashboard summary HTML
      let html = `
        <div style="font-family: Arial, sans-serif; padding: 20px;">
          <h1 style="margin-bottom: 20px; font-size: 28px;">Dashboard Report</h1>
          <p style="margin-bottom: 30px; color: #666;">Generated on ${new Date().toLocaleString()}</p>
      `;

      // Add widget summaries
      widgets.forEach((widget) => {
        const dataSource = dataSources.find((ds) => ds.id === widget.dataSourceId);
        html += `
          <div style="margin-bottom: 30px; padding: 15px; border: 1px solid #ddd; border-radius: 8px;">
            <h2 style="margin: 0 0 10px 0; font-size: 18px;">${widget.title}</h2>
            <p style="margin: 5px 0; color: #666;">Type: ${widget.type}</p>
        `;

        if (dataSource) {
          html += `
            <p style="margin: 5px 0; color: #666;">Data Source: ${dataSource.name}</p>
            <p style="margin: 5px 0; color: #666;">Records: ${dataSource.data.length}</p>
          `;
        } else {
          html += `<p style="margin: 5px 0; color: #999;">No data source connected</p>`;
        }

        html += `</div>`;
      });

      html += `</div>`;
      container.innerHTML = html;

      // Capture canvas
      const canvas = await html2canvas(container, {
        backgroundColor: "#ffffff",
        scale: 2,
      });

      // Generate file based on format
      if (selectedFormat === "png") {
        const link = document.createElement("a");
        link.href = canvas.toDataURL("image/png");
        link.download = `dashboard-${Date.now()}.png`;
        link.click();

        toast({
          title: "Success",
          description: "Dashboard exported as PNG",
        });
      } else {
        const pdf = new jsPDF({
          orientation: "portrait",
          unit: "mm",
          format: "a4",
        });

        const imgData = canvas.toDataURL("image/png");
        const imgWidth = 190;
        const imgHeight = (canvas.height * imgWidth) / canvas.width;
        let heightLeft = imgHeight;
        let position = 10;

        pdf.addImage(imgData, "PNG", 10, position, imgWidth, imgHeight);
        heightLeft -= 277;

        while (heightLeft > 0) {
          position = heightLeft - imgHeight + 10;
          pdf.addPage();
          pdf.addImage(imgData, "PNG", 10, position, imgWidth, imgHeight);
          heightLeft -= 277;
        }

        pdf.save(`dashboard-${Date.now()}.pdf`);

        toast({
          title: "Success",
          description: "Dashboard exported as PDF",
        });
      }

      // Cleanup
      document.body.removeChild(container);
    } catch (error) {
      console.error("Export error:", error);
      toast({
        title: "Error",
        description: "Failed to export dashboard. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsExporting(false);
    }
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
        disabled={widgets.length === 0 || isExporting}
        data-testid="button-export"
      >
        {isExporting ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            Exporting...
          </>
        ) : (
          <>
            <Download className="w-5 h-5" />
            Export as {selectedFormat.toUpperCase()}
          </>
        )}
      </Button>

      {widgets.length === 0 && (
        <p className="text-center text-sm text-muted-foreground">
          Add widgets to your dashboard before exporting
        </p>
      )}
    </div>
  );
}
