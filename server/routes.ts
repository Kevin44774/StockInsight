import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";

export async function registerRoutes(app: Express): Promise<Server> {
  // Blog posts API
  app.get("/api/blog-posts", async (req, res) => {
    try {
      const posts = await storage.getBlogPosts();
      res.json(posts);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch blog posts" });
    }
  });

  // Portfolio returns API
  app.get("/api/portfolio-returns", async (req, res) => {
    try {
      const returns = await storage.getPortfolioReturns();
      res.json(returns);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch portfolio returns" });
    }
  });

  // Equity curve data API
  app.get("/api/equity-data", async (req, res) => {
    try {
      const equityData = await storage.getEquityData();
      res.json(equityData);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch equity data" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
