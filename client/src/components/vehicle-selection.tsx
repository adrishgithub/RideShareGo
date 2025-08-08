interface VehicleOption {
  id: string;
  name: string;
  icon: React.ReactNode;
  waitTime: string;
  fare: string;
  duration: string;
}

interface VehicleSelectionProps {
  vehicles: VehicleOption[];
  selectedVehicle: string | null;
  onSelectVehicle: (vehicleId: string) => void;
}

export default function VehicleSelection({ vehicles, selectedVehicle, onSelectVehicle }: VehicleSelectionProps) {
  return (
    <div className="p-4">
      <h3 className="text-lg font-semibold text-ios-dark mb-4">Choose your ride</h3>
      <div className="space-y-3">
        {vehicles.map((vehicle) => (
          <div
            key={vehicle.id}
            onClick={() => onSelectVehicle(vehicle.id)}
            className={`bg-white p-4 rounded-xl ios-card smooth-transition active:scale-95 cursor-pointer ${
              selectedVehicle === vehicle.id ? 'ring-2 ring-ios-blue' : ''
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                {vehicle.icon}
                <div>
                  <h4 className="font-semibold text-ios-dark">{vehicle.name}</h4>
                  <p className="text-ios-gray text-sm">{vehicle.waitTime}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-semibold text-ios-dark">{vehicle.fare}</p>
                <p className="text-ios-gray text-sm">{vehicle.duration}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
