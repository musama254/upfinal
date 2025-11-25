import { type Dashboard, type InsertDashboard, type DataSource, type InsertDataSource } from "@shared/schema";
import { randomUUID } from "crypto";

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
}

export const storage = new MemStorage();
