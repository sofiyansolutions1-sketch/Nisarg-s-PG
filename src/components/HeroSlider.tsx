import { useState, useEffect } from 'react';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';
import { useLocation } from '../LocationContext';

export function HeroSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const { activeLocation, setShowSelector } = useLocation();
  const images = activeLocation?.heroImages || [];

  useEffect(() => {
    if (images.length === 0) return;
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 3000); // Cycles every 3 seconds

    return () => clearInterval(timer);
  }, [images.length]);

  if (images.length === 0) return null;

  return (
    <section id="home" className="relative w-full aspect-video min-h-[350px] md:min-h-[500px] max-h-[80vh] overflow-hidden bg-gray-900">
      <AnimatePresence mode="popLayout">
        <motion.div
          key={`${activeLocation?.id}-${currentIndex}`}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
          className="absolute inset-0 w-full h-full"
        >
          {/* Image */}
          <img 
            src={images[currentIndex].url}
            alt={images[currentIndex].title}
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover"
          />
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
        </motion.div>
      </AnimatePresence>

      <div className="absolute inset-0 z-10 flex flex-col items-center justify-center text-center px-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${activeLocation?.id}-${currentIndex}`}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="max-w-3xl"
          >
            <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold text-white mb-6 drop-shadow-lg">
              {images[currentIndex].title}
            </h1>
            <p className="text-lg md:text-2xl text-gray-200 drop-shadow-md">
              {images[currentIndex].subtitle}
            </p>
          </motion.div>
        </AnimatePresence>
        
        <div className="mt-10">
            <button onClick={() => setShowSelector(true)} className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-full shadow-lg transition-transform hover:scale-105 active:scale-95 inline-block">
                Select PG Branch
            </button>
        </div>
      </div>

      {/* Progress Indicators */}
      <div className="absolute bottom-8 left-0 right-0 z-20 flex justify-center space-x-3">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className="group py-4 px-2"
            aria-label={`Go to slide ${index + 1}`}
          >
            <div 
              className={cn(
                "h-1.5 rounded-full transition-all duration-300",
                index === currentIndex 
                  ? "w-8 bg-blue-500" 
                  : "w-4 bg-white/50 group-hover:bg-white/75"
              )} 
            />
          </button>
        ))}
      </div>
    </section>
  );
}
