import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import multer from "multer";
import { insertDashboardSchema, insertDataSourceSchema } from "@shared/schema";

const upload = multer({ storage: multer.memoryStorage() });

export async function registerRoutes(app: Express): Promise<Server> {
  app.get("/api/dashboards", async (req, res) => {
    try {
      const dashboards = await storage.getAllDashboards();
      res.json(dashboards);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch dashboards" });
    }
  });

  app.get("/api/dashboards/:id", async (req, res) => {
    try {
      const dashboard = await storage.getDashboard(req.params.id);
      if (!dashboard) {
        return res.status(404).json({ error: "Dashboard not found" });
      }
      res.json(dashboard);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch dashboard" });
    }
  });

  app.post("/api/dashboards", async (req, res) => {
    try {
      const validated = insertDashboardSchema.parse(req.body);
      const dashboard = await storage.createDashboard(validated);
      res.status(201).json(dashboard);
    } catch (error) {
      res.status(400).json({ error: "Invalid dashboard data" });
    }
  });

  app.put("/api/dashboards/:id", async (req, res) => {
    try {
      const validated = insertDashboardSchema.parse(req.body);
      const dashboard = await storage.updateDashboard(req.params.id, validated);
      res.json(dashboard);
    } catch (error) {
      res.status(400).json({ error: "Invalid dashboard data" });
    }
  });

  app.delete("/api/dashboards/:id", async (req, res) => {
    try {
      await storage.deleteDashboard(req.params.id);
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: "Failed to delete dashboard" });
    }
  });

  app.get("/api/data-sources", async (req, res) => {
    try {
      const dataSources = await storage.getAllDataSources();
      res.json(dataSources);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch data sources" });
    }
  });

  app.post("/api/data-sources/upload", upload.single("file"), async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ error: "No file uploaded" });
      }

      const text = req.file.buffer.toString("utf-8");
      const fileName = req.file.originalname;
      const fileType = fileName.endsWith(".json") ? "json" : "csv";

      let data: any[] = [];
      let columns: string[] = [];

      if (fileType === "json") {
        data = JSON.parse(text);
        if (data.length > 0) {
          columns = Object.keys(data[0]);
        }
      } else {
        const lines = text.split("\n").filter((line) => line.trim());
        if (lines.length > 0) {
          columns = lines[0].split(",").map((col) => col.trim());
          data = lines.slice(1).map((line) => {
            const values = line.split(",").map((val) => val.trim());
            const row: any = {};
            columns.forEach((col, i) => {
              const value = values[i];
              row[col] = isNaN(Number(value)) ? value : Number(value);
            });
            return row;
          });
        }
      }

      const dataSource = await storage.createDataSource({
        name: fileName.replace(/\.(csv|json)$/, ""),
        type: fileType,
        data,
        columns,
      });

      res.status(201).json(dataSource);
    } catch (error) {
      res.status(400).json({ error: "Failed to parse file" });
    }
  });

  app.delete("/api/data-sources/:id", async (req, res) => {
    try {
      await storage.deleteDataSource(req.params.id);
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: "Failed to delete data source" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
