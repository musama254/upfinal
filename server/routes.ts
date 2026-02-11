import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import multer from "multer";
import { insertDashboardSchema, insertDataSourceSchema, insertForumPostSchema, insertForumReplySchema, insertMoodEntrySchema } from "@shared/schema";
import OpenAI from "openai";
import { setupCustomAuth, registerCustomAuthRoutes, isAuthenticated } from "./auth";
import { pool } from "./db";

const openai = new OpenAI({
  apiKey: process.env.AI_INTEGRATIONS_OPENAI_API_KEY,
  baseURL: process.env.AI_INTEGRATIONS_OPENAI_BASE_URL,
});

const upload = multer({ storage: multer.memoryStorage() });

export async function registerRoutes(app: Express): Promise<Server> {
  setupCustomAuth(app);
  registerCustomAuthRoutes(app);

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

  // ===== FORUM ROUTES =====
  app.get("/api/forum/posts", async (req, res) => {
    try {
      const category = req.query.category as string | undefined;
      let query = "SELECT * FROM forum_posts";
      const params: string[] = [];
      if (category && category !== "all") {
        query += " WHERE category = $1";
        params.push(category);
      }
      query += " ORDER BY created_at DESC";
      const result = await pool.query(query, params);
      res.json(result.rows);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch posts" });
    }
  });

  app.get("/api/forum/posts/:id", async (req, res) => {
    try {
      const postResult = await pool.query("SELECT * FROM forum_posts WHERE id = $1", [req.params.id]);
      if (postResult.rows.length === 0) {
        return res.status(404).json({ error: "Post not found" });
      }
      const repliesResult = await pool.query("SELECT * FROM forum_replies WHERE post_id = $1 ORDER BY created_at ASC", [req.params.id]);
      res.json({ post: postResult.rows[0], replies: repliesResult.rows });
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch post" });
    }
  });

  app.post("/api/forum/posts", isAuthenticated, async (req, res) => {
    try {
      const { title, content, category } = req.body;
      if (!title || !content) {
        return res.status(400).json({ error: "Title and content are required" });
      }
      const result = await pool.query(
        "INSERT INTO forum_posts (user_id, username, title, content, category) VALUES ($1, $2, $3, $4, $5) RETURNING *",
        [req.session.userId, req.session.username, title, content, category || "general"]
      );
      res.status(201).json(result.rows[0]);
    } catch (error) {
      res.status(500).json({ error: "Failed to create post" });
    }
  });

  app.delete("/api/forum/posts/:id", isAuthenticated, async (req, res) => {
    try {
      const post = await pool.query("SELECT * FROM forum_posts WHERE id = $1", [req.params.id]);
      if (post.rows.length === 0) return res.status(404).json({ error: "Post not found" });
      if (post.rows[0].user_id !== req.session.userId) return res.status(403).json({ error: "Not authorized" });
      await pool.query("DELETE FROM forum_posts WHERE id = $1", [req.params.id]);
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: "Failed to delete post" });
    }
  });

  app.post("/api/forum/posts/:id/replies", isAuthenticated, async (req, res) => {
    try {
      const { content } = req.body;
      if (!content) return res.status(400).json({ error: "Content is required" });
      const result = await pool.query(
        "INSERT INTO forum_replies (post_id, user_id, username, content) VALUES ($1, $2, $3, $4) RETURNING *",
        [req.params.id, req.session.userId, req.session.username, content]
      );
      res.status(201).json(result.rows[0]);
    } catch (error) {
      res.status(500).json({ error: "Failed to create reply" });
    }
  });

  // ===== MOOD TRACKING ROUTES =====
  app.get("/api/mood", isAuthenticated, async (req, res) => {
    try {
      const result = await pool.query(
        "SELECT * FROM mood_entries WHERE user_id = $1 ORDER BY created_at DESC LIMIT 30",
        [req.session.userId]
      );
      res.json(result.rows);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch mood entries" });
    }
  });

  app.post("/api/mood", isAuthenticated, async (req, res) => {
    try {
      const { mood, note } = req.body;
      if (!mood) return res.status(400).json({ error: "Mood is required" });
      const result = await pool.query(
        "INSERT INTO mood_entries (user_id, mood, note) VALUES ($1, $2, $3) RETURNING *",
        [req.session.userId, mood, note || null]
      );
      // Also update streak
      await updateStreak(req.session.userId!);
      res.status(201).json(result.rows[0]);
    } catch (error) {
      res.status(500).json({ error: "Failed to save mood" });
    }
  });

  // ===== STREAK ROUTES =====
  app.get("/api/streak", isAuthenticated, async (req, res) => {
    try {
      const result = await pool.query("SELECT * FROM user_streaks WHERE user_id = $1", [req.session.userId]);
      if (result.rows.length === 0) {
        res.json({ currentStreak: 0, longestStreak: 0, totalActivities: 0, lastActivityDate: null });
      } else {
        const row = result.rows[0];
        res.json({
          currentStreak: row.current_streak,
          longestStreak: row.longest_streak,
          totalActivities: row.total_activities,
          lastActivityDate: row.last_activity_date,
        });
      }
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch streak" });
    }
  });

  app.post("/api/streak/activity", isAuthenticated, async (req, res) => {
    try {
      const streak = await updateStreak(req.session.userId!);
      res.json(streak);
    } catch (error) {
      res.status(500).json({ error: "Failed to update streak" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}

async function updateStreak(userId: string) {
  const today = new Date().toISOString().split("T")[0];
  const result = await pool.query("SELECT * FROM user_streaks WHERE user_id = $1", [userId]);

  if (result.rows.length === 0) {
    const insert = await pool.query(
      "INSERT INTO user_streaks (user_id, current_streak, longest_streak, last_activity_date, total_activities) VALUES ($1, 1, 1, $2, 1) RETURNING *",
      [userId, today]
    );
    const row = insert.rows[0];
    return { currentStreak: row.current_streak, longestStreak: row.longest_streak, totalActivities: row.total_activities, lastActivityDate: row.last_activity_date };
  }

  const streak = result.rows[0];
  const lastDate = streak.last_activity_date ? new Date(streak.last_activity_date).toISOString().split("T")[0] : null;

  if (lastDate === today) {
    return { currentStreak: streak.current_streak, longestStreak: streak.longest_streak, totalActivities: streak.total_activities, lastActivityDate: streak.last_activity_date };
  }

  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayStr = yesterday.toISOString().split("T")[0];

  let newStreak = 1;
  if (lastDate === yesterdayStr) {
    newStreak = streak.current_streak + 1;
  }

  const newLongest = Math.max(newStreak, streak.longest_streak);
  const newTotal = streak.total_activities + 1;

  const update = await pool.query(
    "UPDATE user_streaks SET current_streak = $1, longest_streak = $2, last_activity_date = $3, total_activities = $4 WHERE user_id = $5 RETURNING *",
    [newStreak, newLongest, today, newTotal, userId]
  );
  const row = update.rows[0];
  return { currentStreak: row.current_streak, longestStreak: row.longest_streak, totalActivities: row.total_activities, lastActivityDate: row.last_activity_date };
}
