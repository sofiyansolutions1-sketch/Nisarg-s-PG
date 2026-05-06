import { MapPin, Building2, ChevronRight } from 'lucide-react';
import { useLocation } from '../LocationContext';
import { locationOptions } from '../data';
import { motion, AnimatePresence } from 'motion/react';

export function LocationModal() {
  const { showSelector, setActiveLocation } = useLocation();

  return (
    <AnimatePresence>
      {showSelector && (
        <motion.div
           initial={{ opacity: 0 }}
           animate={{ opacity: 1 }}
           exit={{ opacity: 0 }}
           className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center bg-gray-900/60 backdrop-blur-sm sm:p-4"
        >
          <motion.div 
            initial={{ y: "100%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: "100%", opacity: 0 }}
            transition={{ type: "spring", bounce: 0, duration: 0.4 }}
            className="bg-white rounded-t-3xl sm:rounded-3xl p-5 sm:p-6 w-full max-w-md shadow-2xl relative max-h-[85vh] flex flex-col"
          >
            {/* Mobile handle indicator */}
            <div className="w-10 h-1 bg-gray-200 rounded-full mx-auto mb-4 sm:hidden" />

            <div className="text-center mb-5 shrink-0">
               <div className="mx-auto bg-gradient-to-tr from-blue-600 to-indigo-600 w-12 h-12 rounded-xl flex items-center justify-center mb-3 text-white shadow-md shadow-blue-500/20">
                  <Building2 className="h-6 w-6" />
               </div>
               <h2 className="text-xl sm:text-2xl font-bold text-gray-900 tracking-tight">Select PG Branch</h2>
               <p className="mt-1.5 text-sm text-gray-500 font-medium">Choose your preferred location</p>
            </div>

            <div className="space-y-2.5 overflow-y-auto pb-4 sm:pb-0 scroll-smooth custom-scrollbar px-1">
               {locationOptions.map((loc) => (
                 <button
                   key={loc.id}
                   onClick={() => setActiveLocation(loc.id)}
                   className="w-full flex items-center justify-between p-3.5 sm:p-4 rounded-xl border border-gray-100 hover:border-blue-400 hover:shadow-sm hover:bg-blue-50/30 transition-all text-left group bg-white"
                 >
                   <div className="flex items-center gap-3.5">
                     <div className="bg-gray-50 p-2.5 rounded-lg group-hover:bg-blue-100/50 transition-colors text-gray-400 group-hover:text-blue-600">
                       <MapPin className="h-5 w-5" />
                     </div>
                     <div>
                       <div className="font-semibold text-gray-900 group-hover:text-blue-700 text-sm sm:text-base transition-colors">{loc.name}</div>
                       <div className="text-xs text-gray-500 mt-0.5">{loc.city}</div>
                     </div>
                   </div>
                   <ChevronRight className="h-4 w-4 text-gray-300 group-hover:text-blue-500 transition-colors" />
                 </button>
               ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
