import { useState, useEffect } from "react";
import { useParams, Link } from "wouter";
import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Phone, MessageCircle, Star } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import MapView from "@/components/map-view";

export default function RideTracking() {
  const { rideId } = useParams();
  const [timeToArrival, setTimeToArrival] = useState(3);
  const { toast } = useToast();

  const { data: ride, isLoading } = useQuery({
    queryKey: ["/api/rides", rideId],
    refetchInterval: 2000, // Update every 2 seconds
    enabled: !!rideId,
  });

  const cancelRideMutation = useMutation({
    mutationFn: async () => {
      const response = await apiRequest("PATCH", `/api/rides/${rideId}`, {
        status: "cancelled"
      });
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/rides", rideId] });
      toast({
        title: "Ride cancelled",
        description: "Your ride has been cancelled",
      });
    },
  });

  // Simulate countdown timer
  useEffect(() => {
    if ((ride as any)?.status === 'accepted' && timeToArrival > 0) {
      const timer = setInterval(() => {
        setTimeToArrival(prev => Math.max(0, prev - 1));
      }, 60000); // Decrease every minute
      
      return () => clearInterval(timer);
    }
  }, [(ride as any)?.status, timeToArrival]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-ios-light flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-ios-blue border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-ios-gray">Loading ride details...</p>
        </div>
      </div>
    );
  }

  if (!ride) {
    return (
      <div className="min-h-screen bg-ios-light flex items-center justify-center">
        <div className="text-center">
          <p className="text-ios-dark text-xl font-semibold mb-2">Ride not found</p>
          <Link href="/rider">
            <Button className="bg-ios-blue text-white">Book a new ride</Button>
          </Link>
        </div>
      </div>
    );
  }

  const getStatusColor = () => {
    switch ((ride as any)?.status) {
      case 'pending': return 'bg-yellow-500';
      case 'accepted': return 'bg-green-500';
      case 'in_progress': return 'bg-blue-500';
      case 'completed': return 'bg-green-600';
      case 'cancelled': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  const getStatusText = () => {
    switch ((ride as any)?.status) {
      case 'pending': return 'Looking for driver...';
      case 'accepted': return `Driver is on the way`;
      case 'in_progress': return 'Ride in progress';
      case 'completed': return 'Ride completed';
      case 'cancelled': return 'Ride cancelled';
      default: return 'Unknown status';
    }
  };

  return (
    <div className="min-h-screen bg-ios-light">
      {/* Status Bar */}
      <div className={`${getStatusColor()} text-white safe-area-top`}>
        <div className="p-4 text-center">
          <p className="font-semibold">{getStatusText()}</p>
          {(ride as any)?.status === 'accepted' && (
            <p className="text-sm opacity-90">
              Arriving in {timeToArrival} minute{timeToArrival !== 1 ? 's' : ''}
            </p>
          )}
        </div>
      </div>

      {/* Map Area */}
      <MapView 
        className="h-96" 
        showDriverLocation 
        showCurrentLocation 
        showRoute 
      />

      {/* Driver Info Card */}
      {(ride as any)?.status !== 'pending' && (
        <div className="bg-white p-4 border-b border-ios-light">
          <div className="flex items-center space-x-4">
            <img 
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100"
              alt="Driver profile"
              className="w-16 h-16 rounded-full object-cover"
            />
            <div className="flex-1">
              <h3 className="font-semibold text-ios-dark">Alex Johnson</h3>
              <p className="text-ios-gray text-sm">Honda Civic • ABC 1234</p>
              <div className="flex items-center space-x-1 mt-1">
                <Star className="text-yellow-500 w-4 h-4 fill-current" />
                <span className="text-ios-gray text-sm">4.9</span>
                <span className="text-ios-gray text-sm">• 2.3 km away</span>
              </div>
            </div>
            <div className="flex space-x-3">
              <button className="w-12 h-12 bg-ios-light rounded-full flex items-center justify-center">
                <Phone className="text-ios-blue w-5 h-5" />
              </button>
              <button className="w-12 h-12 bg-ios-light rounded-full flex items-center justify-center">
                <MessageCircle className="text-ios-blue w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Trip Details */}
      <div className="p-4">
        <Card className="ios-card mb-4">
          <CardContent className="p-4">
            <h3 className="font-semibold text-ios-dark mb-3">Trip Details</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <div>
                  <p className="font-medium text-ios-dark">{(ride as any)?.pickupLocation}</p>
                  <p className="text-ios-gray text-sm">Pickup location</p>
                </div>
              </div>
              <div className="w-px h-6 bg-ios-light ml-1.5"></div>
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <div>
                  <p className="font-medium text-ios-dark">{(ride as any)?.dropoffLocation}</p>
                  <p className="text-ios-gray text-sm">Destination</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="ios-card">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-ios-gray text-sm">Estimated fare</p>
                <p className="text-2xl font-bold text-ios-dark">
                  ${(ride as any)?.fare || "12.80"}
                </p>
              </div>
              <div className="text-right">
                <p className="text-ios-gray text-sm">Estimated time</p>
                <p className="text-lg font-semibold text-ios-dark">
                  {(ride as any)?.duration || 8} mins
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Action Buttons */}
      <div className="p-4 safe-area-bottom">
        {(ride as any)?.status === 'completed' ? (
          <Link href={`/trip-complete/${rideId}`}>
            <Button className="w-full bg-ios-blue text-white py-4 rounded-xl font-semibold text-lg smooth-transition active:scale-95">
              View Trip Summary
            </Button>
          </Link>
        ) : (
          <>
            <Button 
              onClick={() => cancelRideMutation.mutate()}
              disabled={cancelRideMutation.isPending}
              variant="destructive"
              className="w-full py-4 rounded-xl font-semibold text-lg smooth-transition active:scale-95 mb-3"
            >
              {cancelRideMutation.isPending ? "Cancelling..." : "Cancel Trip"}
            </Button>
            <Button 
              variant="outline"
              className="w-full border-2 border-ios-blue text-ios-blue py-4 rounded-xl font-semibold text-lg smooth-transition active:scale-95"
            >
              Share Trip
            </Button>
          </>
        )}
      </div>
    </div>
  );
}
