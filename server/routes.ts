import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import fs from "fs";
import path from "path";

export async function registerRoutes(app: Express): Promise<Server> {
  // API endpoint to get student data
  app.get("/api/student-data", (_req, res) => {
    try {
      const csvPath = path.join(process.cwd(), 'attached_assets', 'student_habits_performance_1762342662058.csv');
      const csvContent = fs.readFileSync(csvPath, 'utf-8');
      res.setHeader('Content-Type', 'text/csv');
      res.send(csvContent);
    } catch (error) {
      console.error('Error reading CSV:', error);
      res.status(500).json({ error: 'Failed to load student data' });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
