import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertRideSchema, updateRideSchema, insertUserSchema, insertVehicleSchema, insertDriverStatsSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  
  // User routes
  app.post("/api/users", async (req, res) => {
    try {
      const userData = insertUserSchema.parse(req.body);
      const user = await storage.createUser(userData);
      res.json(user);
    } catch (error) {
      res.status(400).json({ message: "Invalid user data", error });
    }
  });

  app.get("/api/users/:id", async (req, res) => {
    try {
      const user = await storage.getUser(req.params.id);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
      res.json(user);
    } catch (error) {
      res.status(500).json({ message: "Server error", error });
    }
  });

  app.get("/api/users", async (req, res) => {
    try {
      const users = await storage.getAllUsers();
      res.json(users);
    } catch (error) {
      res.status(500).json({ message: "Server error", error });
    }
  });

  // Vehicle routes
  app.post("/api/vehicles", async (req, res) => {
    try {
      const vehicleData = insertVehicleSchema.parse(req.body);
      const vehicle = await storage.createVehicle(vehicleData);
      res.json(vehicle);
    } catch (error) {
      res.status(400).json({ message: "Invalid vehicle data", error });
    }
  });

  app.get("/api/drivers/:driverId/vehicles", async (req, res) => {
    try {
      const vehicles = await storage.getVehiclesByDriverId(req.params.driverId);
      res.json(vehicles);
    } catch (error) {
      res.status(500).json({ message: "Server error", error });
    }
  });

  // Ride routes
  app.post("/api/rides", async (req, res) => {
    try {
      const rideData = insertRideSchema.parse(req.body);
      const ride = await storage.createRide(rideData);
      res.json(ride);
    } catch (error) {
      res.status(400).json({ message: "Invalid ride data", error });
    }
  });

  app.get("/api/rides/:id", async (req, res) => {
    try {
      const ride = await storage.getRide(req.params.id);
      if (!ride) {
        return res.status(404).json({ message: "Ride not found" });
      }
      res.json(ride);
    } catch (error) {
      res.status(500).json({ message: "Server error", error });
    }
  });

  app.patch("/api/rides/:id", async (req, res) => {
    try {
      const updates = updateRideSchema.parse(req.body);
      const ride = await storage.updateRide(req.params.id, updates);
      if (!ride) {
        return res.status(404).json({ message: "Ride not found" });
      }
      res.json(ride);
    } catch (error) {
      res.status(400).json({ message: "Invalid update data", error });
    }
  });

  app.get("/api/riders/:riderId/rides", async (req, res) => {
    try {
      const rides = await storage.getRidesByRiderId(req.params.riderId);
      res.json(rides);
    } catch (error) {
      res.status(500).json({ message: "Server error", error });
    }
  });

  app.get("/api/drivers/:driverId/rides", async (req, res) => {
    try {
      const rides = await storage.getRidesByDriverId(req.params.driverId);
      res.json(rides);
    } catch (error) {
      res.status(500).json({ message: "Server error", error });
    }
  });

  app.get("/api/rides", async (req, res) => {
    try {
      const { status } = req.query;
      if (status === 'pending') {
        const rides = await storage.getPendingRides();
        res.json(rides);
      } else {
        res.status(400).json({ message: "Invalid query parameters" });
      }
    } catch (error) {
      res.status(500).json({ message: "Server error", error });
    }
  });

  // Driver stats routes
  app.post("/api/driver-stats", async (req, res) => {
    try {
      const statsData = insertDriverStatsSchema.parse(req.body);
      const stats = await storage.createDriverStats(statsData);
      res.json(stats);
    } catch (error) {
      res.status(400).json({ message: "Invalid driver stats data", error });
    }
  });

  app.get("/api/drivers/:driverId/stats", async (req, res) => {
    try {
      const stats = await storage.getDriverStats(req.params.driverId);
      if (!stats) {
        return res.status(404).json({ message: "Driver stats not found" });
      }
      res.json(stats);
    } catch (error) {
      res.status(500).json({ message: "Server error", error });
    }
  });

  app.patch("/api/drivers/:driverId/stats", async (req, res) => {
    try {
      const stats = await storage.updateDriverStats(req.params.driverId, req.body);
      if (!stats) {
        return res.status(404).json({ message: "Driver stats not found" });
      }
      res.json(stats);
    } catch (error) {
      res.status(400).json({ message: "Invalid update data", error });
    }
  });

  app.get("/api/drivers/online", async (req, res) => {
    try {
      const onlineDrivers = await storage.getOnlineDrivers();
      res.json(onlineDrivers);
    } catch (error) {
      res.status(500).json({ message: "Server error", error });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
