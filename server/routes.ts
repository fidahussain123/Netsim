import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";

export async function registerRoutes(app: Express): Promise<Server> {
  // Network statistics
  app.get("/api/network/stats", async (_req, res) => {
    try {
      const stats = await storage.getNetworkStats();
      res.json(stats);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch network statistics" });
    }
  });

  // Network locations
  app.get("/api/network/locations", async (_req, res) => {
    try {
      const locations = await storage.getLocations();
      res.json(locations);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch network locations" });
    }
  });

  // VLANs
  app.get("/api/network/vlans", async (_req, res) => {
    try {
      const vlans = await storage.getVLANs();
      res.json(vlans);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch VLANs" });
    }
  });

  // Subnets
  app.get("/api/network/subnets", async (_req, res) => {
    try {
      const subnets = await storage.getSubnets();
      res.json(subnets);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch subnets" });
    }
  });

  // Devices
  app.get("/api/network/devices", async (_req, res) => {
    try {
      const devices = await storage.getDevices();
      res.json(devices);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch devices" });
    }
  });

  // All configurations
  app.get("/api/network/configurations", async (_req, res) => {
    try {
      const configurations = await storage.getConfigurations();
      res.json(configurations);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch configurations" });
    }
  });

  // Configurations by category
  app.get("/api/network/configurations/:category", async (req, res) => {
    try {
      const { category } = req.params;
      const configurations = await storage.getConfigurationsByCategory(category);
      res.json(configurations);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch configurations by category" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
