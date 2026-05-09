import { Wifi, Tv, Wind, Coffee, X } from 'lucide-react';
import { useLocation } from '../LocationContext';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export function Rooms() {
  const { activeLocation } = useLocation();
  const rooms = activeLocation?.rooms || [];
  const [selectedRoom, setSelectedRoom] = useState<string | null>(null);
  const [formData, setFormData] = useState({ name: '', phone: '', date: '', message: '' });

  if (rooms.length === 0) return null;

  const handleSubmit = (e: any) => {
    e.preventDefault();
    const phoneToUse = activeLocation?.phone1?.replace(/\D/g, '') || '';
    const text = `Hi, I am inquiring about the ${selectedRoom} room at ${activeLocation?.name}.\n\n*Name:* ${formData.name}\n*Phone:* ${formData.phone}\n*Move-in Date:* ${formData.date}\n*Message:* ${formData.message}`;
    window.open(`https://wa.me/${phoneToUse}?text=${encodeURIComponent(text)}`, '_blank');
    setSelectedRoom(null);
    setFormData({ name: '', phone: '', date: '', message: '' });
  };

  return (
    <section id="rooms" className="py-20 bg-gray-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl text-balance">
            Our Accommodations
          </h2>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            Find the perfect room that suits your lifestyle and needs. All rooms come fully furnished.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {rooms.map((room) => (
            <div key={room.id} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300 border border-gray-100 flex flex-col">
              <div className="relative h-64 overflow-hidden bg-gray-200">
                <img 
                  src={room.image} 
                  alt={room.name} 
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                />
                <button 
                  onClick={() => setSelectedRoom(room.name)}
                  className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm px-4 py-2 rounded-xl text-sm font-bold text-gray-900 shadow-lg border border-gray-100 break-words max-w-[80%] text-right cursor-pointer hover:bg-white transition-colors"
                >
                  {room.price}
                </button>
              </div>
              
              <div className="p-6 flex-1 flex flex-col">
                <div className="mb-4">
                  <p className="text-sm font-medium text-blue-600 mb-1">{room.type}</p>
                  <h3 className="text-xl font-bold text-gray-900 leading-tight">{room.name}</h3>
                </div>
                
                <p className="text-gray-600 mb-6 flex-1 text-sm leading-relaxed">
                  {room.description}
                </p>
                
                <div className="pt-4 border-t border-gray-100">
                  <h4 className="text-sm font-semibold text-gray-900 mb-3">Room Highlights</h4>
                  <ul className="grid grid-cols-2 gap-2 text-sm text-gray-600">
                    {room.amenities.map((amenity, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0" />
                        <span className="truncate" title={amenity}>{amenity}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <button 
                  onClick={() => setSelectedRoom(room.name)}
                  className="mt-8 w-full py-3.5 px-4 bg-gray-900 hover:bg-gray-800 text-white font-medium rounded-xl transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0"
                >
                  Check Availability
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Inquiry Form Modal */}
      <AnimatePresence>
        {selectedRoom && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-gray-900/60 backdrop-blur-sm"
              onClick={() => setSelectedRoom(null)}
            />
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              className="bg-white rounded-3xl p-6 md:p-8 w-full max-w-md relative z-10 shadow-2xl"
            >
              <button 
                onClick={() => setSelectedRoom(null)}
                className="absolute top-4 right-4 text-gray-400 hover:text-gray-900 bg-gray-100 hover:bg-gray-200 rounded-full p-2 transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
              
              <h3 className="text-2xl font-bold text-gray-900 mb-1 pr-8">Inquire Room</h3>
              <p className="text-gray-600 mb-6 text-sm flex items-center gap-2">
                <span className="font-semibold text-blue-600">{selectedRoom}</span>
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Your Name</label>
                  <input required type="text" id="name" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all bg-gray-50 focus:bg-white" placeholder="John Doe" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                  <input required type="tel" id="phone" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all bg-gray-50 focus:bg-white" placeholder="+91 99139 22255" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} />
                </div>
                <div>
                  <label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-1">Expected Move-in Date</label>
                  <input required type="date" id="date" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all bg-gray-50 focus:bg-white" value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})} />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">Message (Optional)</label>
                  <textarea id="message" rows={3} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all bg-gray-50 focus:bg-white resize-none" placeholder="Any specific requirements?" value={formData.message} onChange={e => setFormData({...formData, message: e.target.value})}></textarea>
                </div>
                <button type="submit" className="w-full py-3.5 px-4 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-xl transition-all shadow-md hover:shadow-lg mt-2 flex justify-center items-center gap-2">
                  Send via WhatsApp
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
