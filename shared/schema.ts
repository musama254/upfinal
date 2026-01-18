import { z } from "zod";

export const widgetTypes = ["metric", "bar", "line", "pie", "donut", "table"] as const;
export type WidgetType = typeof widgetTypes[number];

export const chartColorPresets = [
  { name: "Ocean", colors: ["#3b82f6", "#0ea5e9", "#06b6d4", "#14b8a6"] },
  { name: "Sunset", colors: ["#f97316", "#fb923c", "#fdba74", "#fcd34d"] },
  { name: "Forest", colors: ["#22c55e", "#4ade80", "#86efac", "#10b981"] },
  { name: "Purple", colors: ["#a855f7", "#c084fc", "#d8b4fe", "#e9d5ff"] },
  { name: "Pink", colors: ["#ec4899", "#f472b6", "#fb7185", "#fda4af"] },
  { name: "Mono", colors: ["#64748b", "#94a3b8", "#cbd5e1", "#e2e8f0"] },
] as const;

export const widgetSchema = z.object({
  id: z.string(),
  type: z.enum(widgetTypes),
  title: z.string().min(1, "Title is required"),
  x: z.number(),
  y: z.number(),
  w: z.number(),
  h: z.number(),
  dataSourceId: z.string().optional(),
  config: z.object({
    colors: z.array(z.string()).optional(),
    xAxisKey: z.string().optional(),
    yAxisKey: z.string().optional(),
    showGrid: z.boolean().optional(),
    showLegend: z.boolean().optional(),
  }).optional(),
});

export const insertWidgetSchema = widgetSchema.omit({ id: true });

export type Widget = z.infer<typeof widgetSchema>;
export type InsertWidget = z.infer<typeof insertWidgetSchema>;

export const dataSourceSchema = z.object({
  id: z.string(),
  name: z.string().min(1, "Name is required"),
  type: z.enum(["csv", "json"]),
  data: z.array(z.record(z.any())),
  columns: z.array(z.string()),
});

export const insertDataSourceSchema = dataSourceSchema.omit({ id: true });

export type DataSource = z.infer<typeof dataSourceSchema>;
export type InsertDataSource = z.infer<typeof insertDataSourceSchema>;

export const quizSchema = z.object({
  id: z.string(),
  question: z.string(),
  options: z.array(z.string()),
  correctOption: z.number(),
});

export const insertQuizSchema = quizSchema.omit({ id: true });
export type Quiz = z.infer<typeof quizSchema>;
export type InsertQuiz = z.infer<typeof insertQuizSchema>;

export const dashboardSchema = z.object({
  id: z.string(),
  name: z.string().min(1, "Dashboard name is required"),
  widgets: z.array(widgetSchema),
  dataSources: z.array(dataSourceSchema),
});

export const insertDashboardSchema = dashboardSchema.omit({ id: true });

export type Dashboard = z.infer<typeof dashboardSchema>;
export type InsertDashboard = z.infer<typeof insertDashboardSchema>;

export * from "./models/auth";
