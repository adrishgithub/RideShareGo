import { useState } from "react";
import { Link } from "wouter";
import { ArrowLeft, Bike, Car } from "lucide-react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import MapView from "@/components/map-view";
import RideRequestSheet from "@/components/ride-request-sheet";

export default function DriverMode() {
  const [selectedVehicle, setSelectedVehicle] = useState<string | null>(null);
  const [isOnline, setIsOnline] = useState(true);
  const [showRideRequest, setShowRideRequest] = useState(false);

  // Get the first driver from the sample data
  const { data: allUsers } = useQuery({
    queryKey: ["/api/users"],
  });
  
  const driverId = (allUsers as any)?.find((user: any) => user.userType === "driver")?.id;

  const { data: driverStats, isLoading } = useQuery({
    queryKey: ["/api/drivers", driverId, "stats"],
    refetchInterval: 5000, // Update every 5 seconds
    enabled: !!driverId,
  });

  const { data: pendingRides } = useQuery({
    queryKey: ["/api/rides?status=pending"],
    refetchInterval: 3000, // Check for new rides every 3 seconds
  });

  const updateStatusMutation = useMutation({
    mutationFn: async (isOnline: boolean) => {
      const response = await apiRequest("PATCH", `/api/drivers/${driverId}/stats`, {
        isOnline,
        currentLat: "37.7749",
        currentLng: "-122.4194",
      });
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/drivers", driverId, "stats"] });
    },
  });

  const handleStatusToggle = (checked: boolean) => {
    setIsOnline(checked);
    updateStatusMutation.mutate(checked);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-ios-light flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-ios-blue border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-ios-gray">Loading driver dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-ios-light">
      {/* Top Bar */}
      <div className="bg-white safe-area-top">
        <div className="flex items-center justify-between p-4">
          <Link href="/">
            <button className="w-10 h-10 rounded-full bg-ios-light flex items-center justify-center">
              <ArrowLeft className="text-ios-dark w-5 h-5" />
            </button>
          </Link>
          <h2 className="text-xl font-semibold text-ios-dark">Driver Dashboard</h2>
          <div className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center">
            <div className="w-2 h-2 bg-white rounded-full"></div>
          </div>
        </div>
      </div>

      {/* Driver Stats */}
      <div className="p-4">
        <Card className="ios-card mb-4">
          <CardContent className="pt-6">
            <h3 className="text-lg font-semibold text-ios-dark mb-4">Today's Earnings</h3>
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center">
                <p className="text-2xl font-bold text-green-600">
                  ${(driverStats as any)?.todayEarnings || "0.00"}
                </p>
                <p className="text-ios-gray text-sm">Earnings</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-ios-blue">
                  {(driverStats as any)?.todayRides || 0}
                </p>
                <p className="text-ios-gray text-sm">Rides</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-ios-orange">
                  {(driverStats as any)?.hoursOnline || "0"}h
                </p>
                <p className="text-ios-gray text-sm">Online</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Vehicle Selection */}
      <div className="p-4">
        <h3 className="text-lg font-semibold text-ios-dark mb-4">Select Your Vehicle</h3>
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div 
            onClick={() => setSelectedVehicle('bike')}
            className={`bg-white p-4 rounded-xl ios-card text-center smooth-transition active:scale-95 cursor-pointer ${
              selectedVehicle === 'bike' ? 'ring-2 ring-ios-orange' : ''
            }`}
          >
            <Bike className="text-ios-orange text-3xl w-8 h-8 mx-auto mb-2" />
            <p className="font-semibold text-ios-dark">Motorcycle</p>
            <p className="text-ios-gray text-sm">Quick delivery</p>
          </div>
          <div 
            onClick={() => setSelectedVehicle('car')}
            className={`bg-white p-4 rounded-xl ios-card text-center smooth-transition active:scale-95 cursor-pointer ${
              selectedVehicle === 'car' ? 'ring-2 ring-ios-blue' : ''
            }`}
          >
            <Car className="text-ios-blue text-3xl w-8 h-8 mx-auto mb-2" />
            <p className="font-semibold text-ios-dark">Car</p>
            <p className="text-ios-gray text-sm">Standard rides</p>
          </div>
        </div>
      </div>

      {/* Map Area */}
      <div className="px-4">
        <MapView 
          className="h-64 rounded-xl overflow-hidden" 
          showDriverLocation 
          showRideRequests 
          rideRequests={(pendingRides as any) || []}
        />
      </div>

      {/* Status Controls */}
      <div className="p-4 safe-area-bottom">
        <Card className="ios-card mb-4">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-semibold text-ios-dark">
                  You're {isOnline ? 'Online' : 'Offline'}
                </h4>
                <p className="text-ios-gray text-sm">
                  {isOnline ? 'Looking for ride requests' : 'Not accepting rides'}
                </p>
              </div>
              <Switch 
                checked={isOnline}
                onCheckedChange={handleStatusToggle}
                disabled={updateStatusMutation.isPending}
              />
            </div>
          </CardContent>
        </Card>
        
        <Button 
          onClick={() => setShowRideRequest(true)}
          className="w-full bg-ios-blue text-white py-4 rounded-xl font-semibold text-lg smooth-transition active:scale-95"
        >
          View Ride Requests
        </Button>
      </div>

      {/* Ride Request Bottom Sheet */}
      <RideRequestSheet 
        isOpen={showRideRequest}
        onClose={() => setShowRideRequest(false)}
        rideRequests={(pendingRides as any) || []}
      />
    </div>
  );
}
