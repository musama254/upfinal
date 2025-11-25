import { useState, useRef } from "react";
import { Upload, Trash2, FileText, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import type { DataSource } from "@shared/schema";

interface DataSourceUploadProps {
  dataSources: DataSource[];
  onAddDataSource: (dataSource: DataSource) => void;
  onDeleteDataSource: (id: string) => void;
}

export function DataSourceUpload({
  dataSources,
  onAddDataSource,
  onDeleteDataSource,
}: DataSourceUploadProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleFileUpload = async (file: File) => {
    setIsUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch("/api/data-sources/upload", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error("Upload failed");
      }

      const dataSource = await response.json();
      onAddDataSource(dataSource);
      
      toast({
        title: "Success",
        description: `${file.name} uploaded successfully`,
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to parse file. Please check the format.",
        variant: "destructive",
      });
    } finally {
      setIsUploading(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file && (file.name.endsWith(".csv") || file.name.endsWith(".json"))) {
      handleFileUpload(file);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFileUpload(file);
    }
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <div className="p-4 space-y-6">
      <div>
        <h2 className="text-xl font-semibold mb-2">Data Sources</h2>
        <p className="text-muted-foreground text-sm">
          Upload CSV or JSON files to power your widgets
        </p>
      </div>

      <div
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        onClick={() => !isUploading && fileInputRef.current?.click()}
        className={`border-2 border-dashed rounded-md p-8 text-center ${
          isUploading ? "cursor-wait opacity-60" : "cursor-pointer hover-elevate active-elevate-2"
        } transition-colors ${
          isDragging ? "border-primary bg-primary/5" : "border-border"
        }`}
        data-testid="dropzone-upload"
      >
        <div className="flex flex-col items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
            {isUploading ? (
              <Loader2 className="w-6 h-6 text-primary animate-spin" />
            ) : (
              <Upload className="w-6 h-6 text-primary" />
            )}
          </div>
          <div>
            <p className="font-medium mb-1">
              {isUploading ? "Uploading..." : "Tap to upload CSV/JSON"}
            </p>
            <p className="text-sm text-muted-foreground">
              {isUploading ? "Please wait" : "Or drag and drop your file here"}
            </p>
          </div>
        </div>
        <input
          ref={fileInputRef}
          type="file"
          accept=".csv,.json"
          onChange={handleFileSelect}
          className="hidden"
          disabled={isUploading}
          data-testid="input-file-upload"
        />
      </div>

      {dataSources.length > 0 && (
        <div className="space-y-3">
          <h3 className="font-medium">Uploaded Files</h3>
          {dataSources.map((ds) => (
            <Card key={ds.id} data-testid={`data-source-${ds.id}`}>
              <CardContent className="flex items-center justify-between gap-3 p-4">
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  <div className="w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <FileText className="w-5 h-5 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium truncate" data-testid={`data-source-name-${ds.id}`}>
                      {ds.name}
                    </p>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge variant="secondary" className="text-xs">
                        {ds.type.toUpperCase()}
                      </Badge>
                      <span className="text-xs text-muted-foreground">
                        {ds.data.length} rows
                      </span>
                    </div>
                  </div>
                </div>
                <Button
                  size="icon"
                  variant="ghost"
                  onClick={() => onDeleteDataSource(ds.id)}
                  className="flex-shrink-0"
                  data-testid={`button-delete-data-source-${ds.id}`}
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
