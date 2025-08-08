import { useState } from "react";
import { useParams, Link } from "wouter";
import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Check, Star } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function TripComplete() {
  const { rideId } = useParams();
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const { toast } = useToast();

  const { data: ride, isLoading } = useQuery({
    queryKey: ["/api/rides", rideId],
    enabled: !!rideId,
  });

  const submitRatingMutation = useMutation({
    mutationFn: async () => {
      const response = await apiRequest("PATCH", `/api/rides/${rideId}`, {
        rating,
        ratingComment: comment,
      });
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/rides", rideId] });
      toast({
        title: "Thank you for your feedback!",
        description: "Your rating has been submitted",
      });
    },
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-ios-light flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-ios-blue border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-ios-gray">Loading trip details...</p>
        </div>
      </div>
    );
  }

  if (!ride) {
    return (
      <div className="min-h-screen bg-ios-light flex items-center justify-center">
        <div className="text-center">
          <p className="text-ios-dark text-xl font-semibold mb-2">Trip not found</p>
          <Link href="/rider">
            <Button className="bg-ios-blue text-white">Book a new ride</Button>
          </Link>
        </div>
      </div>
    );
  }

  const tripDistance = (ride as any)?.distance || "3.2";
  const tripDuration = (ride as any)?.duration || 12;
  const totalFare = (ride as any)?.fare || "12.80";

  return (
    <div className="min-h-screen bg-ios-light flex flex-col">
      {/* Header */}
      <div className="bg-white safe-area-top">
        <div className="p-4 text-center">
          <div className="w-16 h-16 bg-green-500 rounded-full mx-auto mb-4 flex items-center justify-center">
            <Check className="text-white w-8 h-8" />
          </div>
          <h2 className="text-2xl font-bold text-ios-dark">Trip Complete!</h2>
          <p className="text-ios-gray">Thank you for riding with us</p>
        </div>
      </div>

      {/* Trip Summary */}
      <div className="flex-1 p-4">
        <Card className="ios-card mb-4">
          <CardContent className="p-6">
            <h3 className="font-semibold text-ios-dark mb-4">Trip Summary</h3>
            <div className="space-y-4">
              <div className="flex justify-between">
                <span className="text-ios-gray">Distance</span>
                <span className="font-medium text-ios-dark">{tripDistance} km</span>
              </div>
              <div className="flex justify-between">
                <span className="text-ios-gray">Duration</span>
                <span className="font-medium text-ios-dark">{tripDuration} mins</span>
              </div>
              <div className="flex justify-between">
                <span className="text-ios-gray">Base fare</span>
                <span className="font-medium text-ios-dark">$8.50</span>
              </div>
              <div className="flex justify-between">
                <span className="text-ios-gray">Time fare</span>
                <span className="font-medium text-ios-dark">$2.80</span>
              </div>
              <div className="flex justify-between">
                <span className="text-ios-gray">Distance fare</span>
                <span className="font-medium text-ios-dark">$1.50</span>
              </div>
              <hr className="border-ios-light" />
              <div className="flex justify-between">
                <span className="font-semibold text-ios-dark">Total</span>
                <span className="font-bold text-xl text-ios-dark">${totalFare}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Driver Rating */}
        <Card className="ios-card mb-4">
          <CardContent className="p-6">
            <h3 className="font-semibold text-ios-dark mb-4">Rate your driver</h3>
            <div className="text-center">
              <img 
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100"
                alt="Driver Alex Johnson"
                className="w-20 h-20 rounded-full mx-auto mb-3 object-cover"
              />
              <p className="font-medium text-ios-dark mb-4">Alex Johnson</p>
              <div className="flex justify-center space-x-2 mb-4">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className={`w-8 h-8 cursor-pointer transition-colors ${
                      star <= rating 
                        ? 'text-yellow-500 fill-current' 
                        : 'text-gray-300'
                    }`}
                    onClick={() => setRating(star)}
                  />
                ))}
              </div>
              <Textarea
                placeholder="Add a comment (optional)"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                className="w-full p-3 bg-ios-light rounded-xl text-ios-dark resize-none border-0"
                rows={3}
              />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Action Buttons */}
      <div className="p-4 safe-area-bottom">
        <Button 
          onClick={() => submitRatingMutation.mutate()}
          disabled={submitRatingMutation.isPending}
          className="w-full bg-ios-blue text-white py-4 rounded-xl font-semibold text-lg smooth-transition active:scale-95 mb-3"
        >
          {submitRatingMutation.isPending ? "Submitting..." : "Submit Rating"}
        </Button>
        <Link href="/rider">
          <Button 
            variant="outline"
            className="w-full border-2 border-ios-blue text-ios-blue py-4 rounded-xl font-semibold text-lg smooth-transition active:scale-95 mb-3"
          >
            Book Another Ride
          </Button>
        </Link>
        <Link href="/">
          <Button 
            variant="outline"
            className="w-full border-2 border-ios-blue text-ios-blue py-4 rounded-xl font-semibold text-lg smooth-transition active:scale-95"
          >
            Done
          </Button>
        </Link>
      </div>
    </div>
  );
}
