import { 
  Wifi, Dumbbell, Coffee, WashingMachine, Gamepad2, ChefHat, 
  ShieldCheck, Car, Bed, Lock, Monitor, Droplet, 
  Refrigerator, Wind, Flame, Thermometer, Sparkles, Zap, DefaultIcon
} from 'lucide-react';
import { useLocation } from '../LocationContext';
import { ElementType } from 'react';

const iconMap: Record<string, ElementType> = {
  bed: Bed,
  lock: Lock,
  monitor: Monitor,
  droplet: Droplet,
  refrigerator: Refrigerator,
  wind: Wind,
  flame: Flame,
  coffee: Coffee,
  thermometer: Thermometer,
  wifi: Wifi,
  sparkles: Sparkles,
  car: Car,
  zap: Zap,
  dumbbell: Dumbbell,
  washingMachine: WashingMachine,
  gamepad: Gamepad2,
  chefHat: ChefHat,
  shield: ShieldCheck
};

const defaultFacilities = [
  { name: 'High-Speed WiFi', iconName: 'wifi', description: 'Seamless connectivity throughout the building.' },
  { name: 'Fitness Center', iconName: 'dumbbell', description: 'Fully equipped gym to keep you healthy.' },
  { name: 'Cafeteria', iconName: 'coffee', description: 'Nutritious & hygienic meals served 3 times a day.' },
  { name: 'Laundry Service', iconName: 'washingMachine', description: 'Washing machines and professional laundry services.' },
  { name: 'Recreation Area', iconName: 'gamepad', description: 'PS5, pool table, and board games for unwinding.' },
  { name: 'Common Kitchen', iconName: 'chefHat', description: 'Accessible 24/7 for your midnight cravings.' },
  { name: '24/7 Security', iconName: 'shield', description: 'Guards, CCTV, and biometric access control.' },
  { name: 'Ample Parking', iconName: 'car', description: 'Secure parking space for two and four-wheelers.' },
];

export function Facilities() {
  const { activeLocation } = useLocation();
  const displayFacilities = activeLocation?.facilities || defaultFacilities;

  if (displayFacilities.length === 0) return null;

  return (
    <section id="facilities" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl text-balance">
            Premium Facilities
          </h2>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            Everything you need for a comfortable and productive stay is included.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6 sm:gap-8">
          {displayFacilities.map((facility, index) => {
            const IconComponent = facility.iconName ? (iconMap[facility.iconName] || Coffee) : Coffee;
            return (
              <div 
                key={index} 
                className="group p-5 sm:p-6 bg-gray-50 rounded-2xl hover:bg-blue-600 transition-colors duration-300 flex flex-col items-center sm:items-start text-center sm:text-left"
              >
                <div className="mb-4 inline-flex items-center justify-center w-12 h-12 rounded-xl bg-white shadow-sm group-hover:bg-blue-500 transition-colors shrink-0">
                  <IconComponent className="h-6 w-6 text-blue-600 group-hover:text-white" />
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-1.5 sm:mb-2 group-hover:text-white transition-colors">
                    {facility.name}
                  </h3>
                  {facility.description && (
                     <p className="text-gray-600 group-hover:text-blue-100 transition-colors text-xs sm:text-sm leading-relaxed">
                       {facility.description}
                     </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
