import { Link } from "wouter";
import { Car, Bike } from "lucide-react";

export default function Landing() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-ios-blue to-blue-600 flex flex-col justify-between safe-area-top safe-area-bottom">
      {/* Header */}
      <div className="text-center pt-16 px-6">
        <div className="w-24 h-24 bg-white rounded-full mx-auto mb-6 flex items-center justify-center">
          <Car className="text-ios-blue text-3xl w-8 h-8" />
        </div>
        <h1 className="text-4xl font-bold text-white mb-3">RideShare</h1>
        <p className="text-blue-100 text-lg">Smart transportation for everyone</p>
      </div>
      
      {/* Features */}
      <div className="px-6">
        <div className="grid grid-cols-2 gap-4 mb-8">
          <div className="bg-white/10 backdrop-blur rounded-xl p-4 text-center">
            <Bike className="text-white text-2xl w-6 h-6 mx-auto mb-2" />
            <p className="text-white text-sm">2-Wheeler</p>
          </div>
          <div className="bg-white/10 backdrop-blur rounded-xl p-4 text-center">
            <Car className="text-white text-2xl w-6 h-6 mx-auto mb-2" />
            <p className="text-white text-sm">4-Wheeler</p>
          </div>
        </div>
      </div>
      
      {/* Action Buttons */}
      <div className="px-6 space-y-4">
        <Link href="/rider">
          <button className="w-full bg-white text-ios-blue py-4 rounded-xl font-semibold text-lg smooth-transition active:scale-95">
            Book a Ride
          </button>
        </Link>
        <Link href="/driver">
          <button className="w-full border-2 border-white text-white py-4 rounded-xl font-semibold text-lg smooth-transition active:scale-95">
            Drive & Earn
          </button>
        </Link>
        <p className="text-center text-blue-100 text-sm">
          New user? <span className="text-white font-medium">Sign up free</span>
        </p>
      </div>
    </div>
  );
}
