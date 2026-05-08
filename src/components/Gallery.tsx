import { useEffect, useRef } from "react";
import { useLocation } from "../LocationContext";
import { ChevronLeft, ChevronRight } from "lucide-react";

export function Gallery() {
  const { activeLocation } = useLocation();
  const galleryImages = activeLocation?.galleryImages || [];
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (galleryImages.length === 0) return;

    // Auto scroll every 3 seconds
    const interval = setInterval(() => {
      if (scrollRef.current) {
        const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
        const itemWidth =
          scrollRef.current.firstElementChild?.clientWidth || 300;
        const gap = 24; // approx gap
        const scrollAmount = itemWidth + gap;

        // Check if we reached the end
        if (scrollLeft + clientWidth + 10 >= scrollWidth) {
          scrollRef.current.scrollTo({ left: 0, behavior: "smooth" });
        } else {
          scrollRef.current.scrollBy({
            left: scrollAmount,
            behavior: "smooth",
          });
        }
      }
    }, 3000);

    return () => clearInterval(interval);
  }, [galleryImages]);

  const scrollLeft = () => {
    if (scrollRef.current) {
      const itemWidth = scrollRef.current.firstElementChild?.clientWidth || 300;
      scrollRef.current.scrollBy({
        left: -(itemWidth + 24),
        behavior: "smooth",
      });
    }
  };

  const scrollRight = () => {
    if (scrollRef.current) {
      const itemWidth = scrollRef.current.firstElementChild?.clientWidth || 300;
      scrollRef.current.scrollBy({ left: itemWidth + 24, behavior: "smooth" });
    }
  };

  if (galleryImages.length === 0) return null;

  return (
    <section id="gallery" className="py-20 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-12 gap-6">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Life at Nisarg Homes
            </h2>
            <p className="mt-4 text-lg text-gray-600 max-w-2xl">
              Take a visual tour of our spaces designed for your comfort and
              convenience.
            </p>
          </div>
          <div className="hidden flex-shrink-0 sm:flex items-center gap-3">
            <button
              onClick={scrollLeft}
              className="p-3 bg-white border border-gray-200 rounded-full hover:bg-gray-50 hover:shadow-sm transition-all text-gray-700"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={scrollRight}
              className="p-3 bg-white border border-gray-200 rounded-full hover:bg-gray-50 hover:shadow-sm transition-all text-gray-700"
              aria-label="Next image"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="relative -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8">
          <div
            ref={scrollRef}
            className="grid grid-rows-2 grid-flow-col auto-cols-[80vw] sm:auto-cols-[400px] md:auto-cols-[450px] gap-4 sm:gap-6 overflow-x-auto snap-mandatory snap-x pb-8"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {/* Injecting a style tag to hide webkit scrollbar just for this container */}
            <style
              dangerouslySetInnerHTML={{
                __html: `
              #gallery-scroll::-webkit-scrollbar { display: none; }
            `,
              }}
            />

            {galleryImages.map((img) => (
              <div
                key={img.id}
                className="relative w-full aspect-[4/3] overflow-hidden rounded-2xl group snap-start bg-gray-200 shadow-sm"
              >
                <img
                  src={img.url}
                  alt={img.title}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 p-5 w-full">
                    <h3 className="text-lg font-semibold text-white drop-shadow-md truncate">
                      {img.title}
                    </h3>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex sm:hidden justify-center items-center gap-4 mt-2">
            <button
              onClick={scrollLeft}
              className="p-3 bg-white border border-gray-200 rounded-full hover:bg-gray-50 transition-all text-gray-700"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={scrollRight}
              className="p-3 bg-white border border-gray-200 rounded-full hover:bg-gray-50 transition-all text-gray-700"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
