import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { useLocation } from '../LocationContext';

export function Location() {
  const { activeLocation } = useLocation();

  if (!activeLocation) return null;

  return (
    <section id="location" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Prime Location
          </h2>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            Conveniently located near major tech parks and universities, saving your daily commute time.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
          {/* Contact Details */}
          <div className="flex flex-col justify-center space-y-8">
            <div className="flex items-start gap-4">
              <div className="bg-blue-50 p-3 rounded-lg shrink-0">
                <MapPin className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-1">Visit Us</h3>
                <p className="text-gray-600 leading-relaxed whitespace-pre-line">
                  {activeLocation.address}{'\n'}
                  {activeLocation.city}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-blue-50 p-3 rounded-lg shrink-0">
                <Phone className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-1">Call Us</h3>
                <p className="text-gray-600 whitespace-pre-line">
                  {activeLocation.phone1}
                  {activeLocation.phone1 !== activeLocation.phone2 && `\n${activeLocation.phone2}`}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-blue-50 p-3 rounded-lg shrink-0">
                <Mail className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-1">Email Us</h3>
                <p className="text-gray-600 whitespace-pre-line">
                  {activeLocation.email}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-blue-50 p-3 rounded-lg shrink-0">
                <Clock className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-1">Visiting Hours</h3>
                <p className="text-gray-600 whitespace-pre-line">
                  Monday - Sunday{'\n'}
                  9:00 AM - 7:00 PM
                </p>
              </div>
            </div>
          </div>

          {/* Map Area */}
          <div className="bg-gray-200 rounded-3xl overflow-hidden h-[400px] lg:h-[500px] flex items-center justify-center relative shadow-inner">
             <div 
               className="absolute inset-0 bg-cover bg-center opacity-80 mix-blend-overlay"
               style={{ backgroundImage: `url(${activeLocation.mapImage})` }}
             ></div>
             <div className="absolute inset-0 bg-blue-900/10 backdrop-blur-[2px]"></div>
             
             <div className="z-10 bg-white/95 backdrop-blur px-8 py-6 rounded-2xl shadow-xl text-center border border-gray-100 max-w-sm mx-4">
                <MapPin className="h-8 w-8 text-blue-600 mx-auto mb-3" />
                <h4 className="font-bold text-gray-900 text-lg">Nisarg Homes {activeLocation.name}</h4>
                <p className="text-sm text-gray-500 mt-2 line-clamp-2">{activeLocation.address}</p>
                <button 
                  onClick={() => window.open(activeLocation.mapUrl || `https://maps.google.com/?q=${encodeURIComponent(activeLocation.address)}`, '_blank', 'noopener,noreferrer')}
                  className="mt-4 w-full py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition shadow-sm"
                >
                  Get Directions
                </button>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
}
