import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, decimal, boolean, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  email: text("email").notNull().unique(),
  phone: text("phone").notNull(),
  profileImage: text("profile_image"),
  userType: text("user_type").notNull(), // 'rider', 'driver', 'both'
  createdAt: timestamp("created_at").defaultNow(),
});

export const vehicles = pgTable("vehicles", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  driverId: varchar("driver_id").notNull(),
  type: text("type").notNull(), // 'bike', 'car', 'premium'
  make: text("make").notNull(),
  model: text("model").notNull(),
  plateNumber: text("plate_number").notNull(),
  color: text("color"),
  isActive: boolean("is_active").default(true),
});

export const rides = pgTable("rides", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  riderId: varchar("rider_id").notNull(),
  driverId: varchar("driver_id"),
  vehicleId: varchar("vehicle_id"),
  vehicleType: text("vehicle_type").notNull(),
  pickupLocation: text("pickup_location").notNull(),
  dropoffLocation: text("dropoff_location").notNull(),
  pickupLat: decimal("pickup_lat", { precision: 10, scale: 8 }),
  pickupLng: decimal("pickup_lng", { precision: 11, scale: 8 }),
  dropoffLat: decimal("dropoff_lat", { precision: 10, scale: 8 }),
  dropoffLng: decimal("dropoff_lng", { precision: 11, scale: 8 }),
  status: text("status").notNull().default('pending'), // 'pending', 'accepted', 'in_progress', 'completed', 'cancelled'
  fare: decimal("fare", { precision: 10, scale: 2 }),
  distance: decimal("distance", { precision: 8, scale: 2 }),
  duration: integer("duration"), // in minutes
  rating: integer("rating"), // 1-5 stars
  ratingComment: text("rating_comment"),
  createdAt: timestamp("created_at").defaultNow(),
  acceptedAt: timestamp("accepted_at"),
  completedAt: timestamp("completed_at"),
});

export const driverStats = pgTable("driver_stats", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  driverId: varchar("driver_id").notNull().unique(),
  totalEarnings: decimal("total_earnings", { precision: 12, scale: 2 }).default('0'),
  todayEarnings: decimal("today_earnings", { precision: 10, scale: 2 }).default('0'),
  totalRides: integer("total_rides").default(0),
  todayRides: integer("today_rides").default(0),
  hoursOnline: decimal("hours_online", { precision: 8, scale: 2 }).default('0'),
  rating: decimal("rating", { precision: 3, scale: 2 }).default('5.0'),
  isOnline: boolean("is_online").default(false),
  currentLat: decimal("current_lat", { precision: 10, scale: 8 }),
  currentLng: decimal("current_lng", { precision: 11, scale: 8 }),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  email: true,
  phone: true,
  userType: true,
  profileImage: true,
});

export const insertVehicleSchema = createInsertSchema(vehicles).pick({
  driverId: true,
  type: true,
  make: true,
  model: true,
  plateNumber: true,
  color: true,
});

export const insertRideSchema = createInsertSchema(rides).pick({
  riderId: true,
  vehicleType: true,
  pickupLocation: true,
  dropoffLocation: true,
  pickupLat: true,
  pickupLng: true,
  dropoffLat: true,
  dropoffLng: true,
});

export const updateRideSchema = createInsertSchema(rides).pick({
  status: true,
  driverId: true,
  vehicleId: true,
  fare: true,
  distance: true,
  duration: true,
  rating: true,
  ratingComment: true,
}).partial();

export const insertDriverStatsSchema = createInsertSchema(driverStats).pick({
  driverId: true,
  isOnline: true,
  currentLat: true,
  currentLng: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type InsertVehicle = z.infer<typeof insertVehicleSchema>;
export type Vehicle = typeof vehicles.$inferSelect;
export type InsertRide = z.infer<typeof insertRideSchema>;
export type Ride = typeof rides.$inferSelect;
export type UpdateRide = z.infer<typeof updateRideSchema>;
export type InsertDriverStats = z.infer<typeof insertDriverStatsSchema>;
export type DriverStats = typeof driverStats.$inferSelect;
