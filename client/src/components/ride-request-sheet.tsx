import { useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import type { Ride } from "@shared/schema";

interface RideRequestSheetProps {
  isOpen: boolean;
  onClose: () => void;
  rideRequests: Ride[];
}

export default function RideRequestSheet({ isOpen, onClose, rideRequests }: RideRequestSheetProps) {
  const { toast } = useToast();

  const acceptRideMutation = useMutation({
    mutationFn: async (rideId: string) => {
      const response = await apiRequest("PATCH", `/api/rides/${rideId}`, {
        status: "accepted",
        driverId: "sample-driver-id", // Mock driver ID
      });
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/rides"] });
      toast({
        title: "Ride accepted!",
        description: "Navigating to pickup location...",
      });
      onClose();
    },
  });

  if (!isOpen) return null;

  const currentRequest = rideRequests[0]; // Show first pending request

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-end" onClick={onClose}>
      <div 
        className="bg-white rounded-t-3xl p-6 w-full max-h-[80vh] bottom-sheet active"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-12 h-1 bg-ios-light rounded-full mx-auto mb-6"></div>
        
        {currentRequest ? (
          <>
            <h3 className="text-xl font-bold text-ios-dark mb-4">New Ride Request</h3>
            
            <div className="bg-ios-light rounded-xl p-4 mb-4">
              <div className="flex items-center justify-between mb-3">
                <span className="text-ios-gray">Pickup</span>
                <span className="font-medium text-ios-dark">2.3 km away</span>
              </div>
              <p className="font-medium text-ios-dark mb-2">{currentRequest.pickupLocation}</p>
              <p className="text-ios-gray text-sm">→ {currentRequest.dropoffLocation}</p>
            </div>
            
            <div className="flex items-center justify-between mb-6">
              <div>
                <p className="text-ios-gray text-sm">Estimated earnings</p>
                <p className="text-2xl font-bold text-green-600">$12.80</p>
              </div>
              <div className="text-right">
                <p className="text-ios-gray text-sm">Trip duration</p>
                <p className="text-lg font-semibold text-ios-dark">8 mins</p>
              </div>
            </div>
            
            <div className="flex space-x-4">
              <Button 
                onClick={onClose}
                variant="outline"
                className="flex-1 border-2 border-ios-gray text-ios-gray py-3 rounded-xl font-semibold"
              >
                Decline
              </Button>
              <Button 
                onClick={() => acceptRideMutation.mutate(currentRequest.id)}
                disabled={acceptRideMutation.isPending}
                className="flex-1 bg-green-500 text-white py-3 rounded-xl font-semibold"
              >
                {acceptRideMutation.isPending ? "Accepting..." : "Accept"}
              </Button>
            </div>
          </>
        ) : (
          <div className="text-center py-8">
            <p className="text-ios-gray text-lg">No ride requests available</p>
            <p className="text-ios-gray text-sm mt-2">Check back in a moment</p>
          </div>
        )}
      </div>
    </div>
  );
}
