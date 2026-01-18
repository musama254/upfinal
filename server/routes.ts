import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import multer from "multer";
import { insertDashboardSchema, insertDataSourceSchema } from "@shared/schema";
import OpenAI from "openai";
import { setupAuth, registerAuthRoutes } from "./replit_integrations/auth";

const openai = new OpenAI({
  apiKey: process.env.AI_INTEGRATIONS_OPENAI_API_KEY,
  baseURL: process.env.AI_INTEGRATIONS_OPENAI_BASE_URL,
});

const upload = multer({ storage: multer.memoryStorage() });

export async function registerRoutes(app: Express): Promise<Server> {
  // Setup authentication first
  await setupAuth(app);
  registerAuthRoutes(app);

  app.post("/api/analyze-progress", async (req, res) => {
    try {
      const { improvement } = req.body;
      if (!improvement) {
        return res.status(400).json({ error: "No improvement text provided" });
      }

      const response = await openai.chat.completions.create({
        model: "gpt-4o",
        messages: [
          {
            role: "system",
            content: "You are a supportive and analytical motivational coach. Analyze the user's personal improvement reflection. Determine how many distinct and meaningful improvements they mention (up to 7). Rate them based on the quality and depth of their insights, not just word count. \n\nRating logic:\n- 7+ clear points: 5/5 Stars ⭐⭐⭐⭐⭐\n- 5-6 clear points: 4/5 Stars ⭐⭐⭐⭐\n- 3-4 clear points: 3/7 Stars ⭐⭐⭐\n- 1-2 clear points: 1/5 or 2/7 Stars\n\nReturn JSON only in this format: { \"rating\": \"X/Y Stars ⭐...\", \"message\": \"Motivational feedback\", \"score\": number }.\nIf the score is 2 or lower, include 'Believe in yourself! You have so much potential to grow and improve even more. Keep going!' in the message."
          },
          {
            role: "user",
            content: improvement
          }
        ],
        response_format: { type: "json_object" }
      });

      const content = response.choices[0].message.content;
      if (!content) throw new Error("No response from AI");
      res.json(JSON.parse(content));
    } catch (error) {
      console.error("AI Analysis Error:", error);
      res.status(500).json({ error: "Failed to analyze progress" });
    }
  });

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
