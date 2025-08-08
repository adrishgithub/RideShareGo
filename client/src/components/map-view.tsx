import { MapPin, Navigation } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Ride } from "@shared/schema";

interface MapViewProps {
  className?: string;
  showCurrentLocation?: boolean;
  showDestination?: boolean;
  showDriverLocation?: boolean;
  showRoute?: boolean;
  showRideRequests?: boolean;
  rideRequests?: Ride[];
}

export default function MapView({ 
  className,
  showCurrentLocation,
  showDestination,
  showDriverLocation,
  showRoute,
  showRideRequests,
  rideRequests = []
}: MapViewProps) {
  return (
    <div className={cn("relative bg-gray-300", className)}>
      {/* Background map image */}
      <img 
        src="https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
        alt="City map view"
        className="w-full h-full object-cover"
      />
      
      {/* Current Location Pin */}
      {showCurrentLocation && (
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <div className="w-6 h-6 bg-ios-blue rounded-full border-4 border-white pulse-location"></div>
        </div>
      )}

      {/* Destination Pin */}
      {showDestination && (
        <div className="absolute top-1/3 right-1/4 transform -translate-y-1/2">
          <div className="w-6 h-6 bg-red-500 rounded-full border-4 border-white"></div>
        </div>
      )}
      
      {/* Driver Location */}
      {showDriverLocation && (
        <div className="absolute bottom-20 left-8">
          <div className="w-8 h-8 bg-green-500 rounded-full border-4 border-white flex items-center justify-center">
            <div className="w-2 h-2 bg-white rounded-full"></div>
          </div>
        </div>
      )}

      {/* Ride Request Markers */}
      {showRideRequests && rideRequests.map((_, index) => (
        <div 
          key={index}
          className={`absolute w-6 h-6 bg-ios-blue rounded-full border-2 border-white animate-ping ${
            index === 0 ? 'top-4 left-4' : 'bottom-6 right-6'
          }`}
        ></div>
      ))}
      
      {/* Route Line */}
      {showRoute && (
        <svg className="absolute inset-0 w-full h-full pointer-events-none">
          <path 
            d="M 50 350 Q 200 200 350 150" 
            stroke="#007AFF" 
            strokeWidth="3" 
            fill="none" 
            strokeDasharray="10,5" 
            opacity="0.8"
          />
        </svg>
      )}
      
      {/* Location Button */}
      <button className="absolute bottom-4 right-4 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center">
        <Navigation className="text-ios-blue w-5 h-5" />
      </button>
    </div>
  );
}
