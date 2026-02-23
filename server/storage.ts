import { type Dashboard, type InsertDashboard, type DataSource, type InsertDataSource, type JournalEntry, type InsertJournalEntry, type WellnessGoal, type InsertWellnessGoal } from "@shared/schema";
import { randomUUID } from "crypto";
import { pool } from "./db";

export interface IStorage {
  getDashboard(id: string): Promise<Dashboard | undefined>;
  getAllDashboards(): Promise<Dashboard[]>;
  createDashboard(dashboard: InsertDashboard): Promise<Dashboard>;
  updateDashboard(id: string, dashboard: InsertDashboard): Promise<Dashboard>;
  deleteDashboard(id: string): Promise<void>;
  
  getDataSource(id: string): Promise<DataSource | undefined>;
  getAllDataSources(): Promise<DataSource[]>;
  createDataSource(dataSource: InsertDataSource): Promise<DataSource>;
  deleteDataSource(id: string): Promise<void>;

  getJournalEntries(userId: string): Promise<JournalEntry[]>;
  createJournalEntry(entry: InsertJournalEntry): Promise<JournalEntry>;

  getWellnessGoals(userId: string, date: string): Promise<WellnessGoal[]>;
  toggleWellnessGoal(userId: string, goalKey: string, completed: boolean, date: string): Promise<WellnessGoal | null>;
}

export class MemStorage implements IStorage {
  private dashboards: Map<string, Dashboard>;
  private dataSources: Map<string, DataSource>;

  constructor() {
    this.dashboards = new Map();
    this.dataSources = new Map();
  }

  async getDashboard(id: string): Promise<Dashboard | undefined> {
    return this.dashboards.get(id);
  }

  async getAllDashboards(): Promise<Dashboard[]> {
    return Array.from(this.dashboards.values());
  }

  async createDashboard(insertDashboard: InsertDashboard): Promise<Dashboard> {
    const id = randomUUID();
    const dashboard: Dashboard = { ...insertDashboard, id };
    this.dashboards.set(id, dashboard);
    return dashboard;
  }

  async updateDashboard(id: string, insertDashboard: InsertDashboard): Promise<Dashboard> {
    const dashboard: Dashboard = { ...insertDashboard, id };
    this.dashboards.set(id, dashboard);
    return dashboard;
  }

  async deleteDashboard(id: string): Promise<void> {
    this.dashboards.delete(id);
  }

  async getDataSource(id: string): Promise<DataSource | undefined> {
    return this.dataSources.get(id);
  }

  async getAllDataSources(): Promise<DataSource[]> {
    return Array.from(this.dataSources.values());
  }

  async createDataSource(insertDataSource: InsertDataSource): Promise<DataSource> {
    const id = randomUUID();
    const dataSource: DataSource = { ...insertDataSource, id };
    this.dataSources.set(id, dataSource);
    return dataSource;
  }

  async deleteDataSource(id: string): Promise<void> {
    this.dataSources.delete(id);
  }

  async getJournalEntries(userId: string): Promise<JournalEntry[]> {
    const result = await pool.query(
      "SELECT id, user_id as \"userId\", prompt, content, created_at as \"createdAt\" FROM journal_entries WHERE user_id = $1 ORDER BY created_at DESC LIMIT 20",
      [userId]
    );
    return result.rows;
  }

  async createJournalEntry(entry: InsertJournalEntry): Promise<JournalEntry> {
    const result = await pool.query(
      "INSERT INTO journal_entries (user_id, prompt, content) VALUES ($1, $2, $3) RETURNING id, user_id as \"userId\", prompt, content, created_at as \"createdAt\"",
      [entry.userId, entry.prompt, entry.content]
    );
    return result.rows[0];
  }

  async getWellnessGoals(userId: string, date: string): Promise<WellnessGoal[]> {
    const result = await pool.query(
      "SELECT id, user_id as \"userId\", goal_key as \"goalKey\", completed, completed_date as \"completedDate\" FROM wellness_goals WHERE user_id = $1 AND completed_date = $2",
      [userId, date]
    );
    return result.rows;
  }

  async toggleWellnessGoal(userId: string, goalKey: string, completed: boolean, date: string): Promise<WellnessGoal | null> {
    if (completed) {
      const result = await pool.query(
        "INSERT INTO wellness_goals (user_id, goal_key, completed, completed_date) VALUES ($1, $2, true, $3) ON CONFLICT (user_id, goal_key, completed_date) DO UPDATE SET completed = true RETURNING id, user_id as \"userId\", goal_key as \"goalKey\", completed, completed_date as \"completedDate\"",
        [userId, goalKey, date]
      );
      return result.rows[0];
    } else {
      await pool.query(
        "DELETE FROM wellness_goals WHERE user_id = $1 AND goal_key = $2 AND completed_date = $3",
        [userId, goalKey, date]
      );
      return null;
    }
  }
}

export const storage = new MemStorage();
