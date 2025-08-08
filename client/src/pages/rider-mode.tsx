import { useState } from "react";
import { Link } from "wouter";
import { ArrowLeft, User, MapPin, Car, Bike } from "lucide-react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import MapView from "@/components/map-view";
import VehicleSelection from "@/components/vehicle-selection";

export default function RiderMode() {
  const [pickupLocation, setPickupLocation] = useState("Current Location");
  const [dropoffLocation, setDropoffLocation] = useState("");
  const [selectedVehicle, setSelectedVehicle] = useState<string | null>(null);
  const { toast } = useToast();

  // Get the first rider from the sample data
  const { data: allUsers } = useQuery({
    queryKey: ["/api/users"],
  });
  
  const riderId = (allUsers as any)?.find((user: any) => user.userType === "rider")?.id;

  const vehicleOptions = [
    {
      id: "bike",
      name: "Bike",
      icon: <Bike className="text-ios-orange text-2xl w-6 h-6" />,
      waitTime: "2-3 mins away",
      fare: "$5.50",
      duration: "5 min ride"
    },
    {
      id: "car",
      name: "RideShare",
      icon: <Car className="text-ios-blue text-2xl w-6 h-6" />,
      waitTime: "4-6 mins away", 
      fare: "$12.80",
      duration: "8 min ride"
    },
    {
      id: "premium",
      name: "Premium",
      icon: <Car className="text-purple-600 text-2xl w-6 h-6" />,
      waitTime: "3-5 mins away",
      fare: "$18.50", 
      duration: "8 min ride"
    }
  ];

  const bookRideMutation = useMutation({
    mutationFn: async (rideData: any) => {
      const response = await apiRequest("POST", "/api/rides", rideData);
      return response.json();
    },
    onSuccess: (ride) => {
      queryClient.invalidateQueries({ queryKey: ["/api/riders"] });
      toast({
        title: "Ride booked successfully!",
        description: "Looking for nearby drivers...",
      });
      // Navigate to ride tracking
      window.location.href = `/ride/${ride.id}`;
    },
    onError: () => {
      toast({
        title: "Booking failed",
        description: "Please try again",
        variant: "destructive",
      });
    },
  });

  const handleBookRide = () => {
    if (!selectedVehicle) {
      toast({
        title: "Please select a vehicle",
        description: "Choose your preferred ride type",
        variant: "destructive",
      });
      return;
    }

    if (!dropoffLocation.trim()) {
      toast({
        title: "Please enter destination",
        description: "Where would you like to go?",
        variant: "destructive",
      });
      return;
    }

    if (!riderId) {
      toast({
        title: "User not found",
        description: "Please try again",
        variant: "destructive",
      });
      return;
    }
    
    bookRideMutation.mutate({
      riderId,
      vehicleType: selectedVehicle,
      pickupLocation,
      dropoffLocation,
      pickupLat: "37.7749",
      pickupLng: "-122.4194",
      dropoffLat: "37.7849",
      dropoffLng: "-122.4094",
    });
  };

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
          <h2 className="text-xl font-semibold text-ios-dark">Book Ride</h2>
          <button className="w-10 h-10 rounded-full bg-ios-light flex items-center justify-center">
            <User className="text-ios-dark w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Map Area */}
      <MapView className="h-96" showCurrentLocation showDestination />

      {/* Location Input */}
      <div className="bg-white p-4 border-b border-ios-light">
        <div className="space-y-4">
          <div className="flex items-center space-x-3">
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            <Input 
              type="text" 
              placeholder="Pickup location" 
              value={pickupLocation}
              onChange={(e) => setPickupLocation(e.target.value)}
              className="flex-1 py-3 px-4 bg-ios-light rounded-xl text-ios-dark border-0"
            />
          </div>
          <div className="flex items-center space-x-3">
            <div className="w-3 h-3 bg-red-500 rounded-full"></div>
            <Input 
              type="text" 
              placeholder="Where to?" 
              value={dropoffLocation}
              onChange={(e) => setDropoffLocation(e.target.value)}
              className="flex-1 py-3 px-4 bg-ios-light rounded-xl text-ios-dark border-0"
            />
          </div>
        </div>
      </div>

      {/* Vehicle Selection */}
      <VehicleSelection 
        vehicles={vehicleOptions}
        selectedVehicle={selectedVehicle}
        onSelectVehicle={setSelectedVehicle}
      />

      {/* Book Button */}
      <div className="p-4 safe-area-bottom">
        <Button 
          onClick={handleBookRide}
          disabled={bookRideMutation.isPending}
          className="w-full bg-ios-blue text-white py-4 rounded-xl font-semibold text-lg smooth-transition active:scale-95"
        >
          {bookRideMutation.isPending ? "Booking..." : "Book Ride"}
        </Button>
      </div>
    </div>
  );
}
