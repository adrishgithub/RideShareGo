import { type User, type InsertUser, type Vehicle, type InsertVehicle, type Ride, type InsertRide, type UpdateRide, type DriverStats, type InsertDriverStats } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // User operations
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  getAllUsers(): Promise<User[]>;
  
  // Vehicle operations
  getVehiclesByDriverId(driverId: string): Promise<Vehicle[]>;
  createVehicle(vehicle: InsertVehicle): Promise<Vehicle>;
  
  // Ride operations
  getRide(id: string): Promise<Ride | undefined>;
  getRidesByRiderId(riderId: string): Promise<Ride[]>;
  getRidesByDriverId(driverId: string): Promise<Ride[]>;
  getPendingRides(): Promise<Ride[]>;
  createRide(ride: InsertRide): Promise<Ride>;
  updateRide(id: string, updates: UpdateRide): Promise<Ride | undefined>;
  
  // Driver stats operations
  getDriverStats(driverId: string): Promise<DriverStats | undefined>;
  createDriverStats(stats: InsertDriverStats): Promise<DriverStats>;
  updateDriverStats(driverId: string, updates: Partial<DriverStats>): Promise<DriverStats | undefined>;
  getOnlineDrivers(): Promise<DriverStats[]>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private vehicles: Map<string, Vehicle>;
  private rides: Map<string, Ride>;
  private driverStats: Map<string, DriverStats>;

  constructor() {
    this.users = new Map();
    this.vehicles = new Map();
    this.rides = new Map();
    this.driverStats = new Map();
    
    // Initialize with sample data
    this.initializeSampleData();
  }

  private initializeSampleData() {
    // Sample rider
    const riderId = randomUUID();
    const rider: User = {
      id: riderId,
      username: "john_rider",
      email: "john@example.com",
      phone: "+1234567890",
      userType: "rider",
      profileImage: null,
      createdAt: new Date(),
    };
    this.users.set(riderId, rider);

    // Sample driver
    const driverId = randomUUID();
    const driver: User = {
      id: driverId,
      username: "alex_driver",
      email: "alex@example.com", 
      phone: "+1234567891",
      userType: "driver",
      profileImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100",
      createdAt: new Date(),
    };
    this.users.set(driverId, driver);

    // Sample vehicle
    const vehicleId = randomUUID();
    const vehicle: Vehicle = {
      id: vehicleId,
      driverId: driverId,
      type: "car",
      make: "Honda",
      model: "Civic",
      plateNumber: "ABC 1234",
      color: "White",
      isActive: true,
    };
    this.vehicles.set(vehicleId, vehicle);

    // Sample driver stats
    const stats: DriverStats = {
      id: randomUUID(),
      driverId: driverId,
      totalEarnings: "1250.50",
      todayEarnings: "127.50",
      totalRides: 156,
      todayRides: 12,
      hoursOnline: "6.5",
      rating: "4.9",
      isOnline: true,
      currentLat: "37.7749",
      currentLng: "-122.4194",
    };
    this.driverStats.set(driverId, stats);
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.email === email);
  }

  async getAllUsers(): Promise<User[]> {
    return Array.from(this.users.values());
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { 
      ...insertUser, 
      id, 
      profileImage: insertUser.profileImage || null,
      createdAt: new Date() 
    };
    this.users.set(id, user);
    return user;
  }

  async getVehiclesByDriverId(driverId: string): Promise<Vehicle[]> {
    return Array.from(this.vehicles.values()).filter(vehicle => vehicle.driverId === driverId);
  }

  async createVehicle(insertVehicle: InsertVehicle): Promise<Vehicle> {
    const id = randomUUID();
    const vehicle: Vehicle = { 
      ...insertVehicle, 
      id,
      color: insertVehicle.color || null,
      isActive: true
    };
    this.vehicles.set(id, vehicle);
    return vehicle;
  }

  async getRide(id: string): Promise<Ride | undefined> {
    return this.rides.get(id);
  }

  async getRidesByRiderId(riderId: string): Promise<Ride[]> {
    return Array.from(this.rides.values()).filter(ride => ride.riderId === riderId);
  }

  async getRidesByDriverId(driverId: string): Promise<Ride[]> {
    return Array.from(this.rides.values()).filter(ride => ride.driverId === driverId);
  }

  async getPendingRides(): Promise<Ride[]> {
    return Array.from(this.rides.values()).filter(ride => ride.status === 'pending');
  }

  async createRide(insertRide: InsertRide): Promise<Ride> {
    const id = randomUUID();
    const ride: Ride = {
      ...insertRide,
      id,
      driverId: null,
      vehicleId: null,
      status: 'pending',
      fare: null,
      distance: null,
      duration: null,
      rating: null,
      ratingComment: null,
      createdAt: new Date(),
      acceptedAt: null,
      completedAt: null,
      pickupLat: insertRide.pickupLat || null,
      pickupLng: insertRide.pickupLng || null,
      dropoffLat: insertRide.dropoffLat || null,
      dropoffLng: insertRide.dropoffLng || null,
    };
    this.rides.set(id, ride);
    return ride;
  }

  async updateRide(id: string, updates: UpdateRide): Promise<Ride | undefined> {
    const ride = this.rides.get(id);
    if (!ride) return undefined;

    const updatedRide = { ...ride, ...updates };
    
    if (updates.status === 'accepted' && !ride.acceptedAt) {
      updatedRide.acceptedAt = new Date();
    }
    
    if (updates.status === 'completed' && !ride.completedAt) {
      updatedRide.completedAt = new Date();
    }
    
    this.rides.set(id, updatedRide);
    return updatedRide;
  }

  async getDriverStats(driverId: string): Promise<DriverStats | undefined> {
    return this.driverStats.get(driverId);
  }

  async createDriverStats(insertStats: InsertDriverStats): Promise<DriverStats> {
    const id = randomUUID();
    const stats: DriverStats = {
      ...insertStats,
      id,
      totalEarnings: "0",
      todayEarnings: "0",
      totalRides: 0,
      todayRides: 0,
      hoursOnline: "0",
      rating: "5.0",
      isOnline: insertStats.isOnline || false,
      currentLat: insertStats.currentLat || null,
      currentLng: insertStats.currentLng || null,
    };
    this.driverStats.set(insertStats.driverId, stats);
    return stats;
  }

  async updateDriverStats(driverId: string, updates: Partial<DriverStats>): Promise<DriverStats | undefined> {
    const stats = this.driverStats.get(driverId);
    if (!stats) return undefined;

    const updatedStats = { ...stats, ...updates };
    this.driverStats.set(driverId, updatedStats);
    return updatedStats;
  }

  async getOnlineDrivers(): Promise<DriverStats[]> {
    return Array.from(this.driverStats.values()).filter(stats => stats.isOnline);
  }
}

export const storage = new MemStorage();
