import { useState } from 'react';
import { Menu, X, Home } from 'lucide-react';
import { cn } from '../lib/utils';
import { useLocation } from '../LocationContext';

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const { setShowSelector, activeLocation } = useLocation();

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'View PG Location', action: () => setShowSelector(true) },
    { name: 'Facilities', href: '#facilities' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Policies', href: '#policies' },
    { name: 'Location', href: '#location' },
  ];

  return (
    <header className="fixed w-full bg-white/95 backdrop-blur-sm shadow-sm z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-14">
          <div className="flex items-center gap-2 lg:gap-3">
            <div className="bg-gradient-to-br from-gray-900 to-black p-1.5 sm:p-2 rounded-lg sm:rounded-xl shadow-md text-white flex-shrink-0 border border-gray-800">
              <Home className="h-4 w-4 sm:h-5 sm:w-5" />
            </div>
            <div className="flex flex-col sm:flex-row sm:items-baseline -space-y-0.5 sm:space-y-0 sm:gap-2">
              <span className="font-extrabold text-xl sm:text-2xl text-gray-900 tracking-tight whitespace-nowrap">
                Nisarg Homes
              </span>
              {activeLocation && (
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <span className="hidden sm:block text-gray-400 font-light select-none text-2xl leading-none">/</span>
                  <span className="text-base sm:text-xl font-bold text-gray-800 tracking-tight whitespace-nowrap drop-shadow-sm uppercase">
                    {activeLocation.name}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-6">
            {navLinks.map((link) => (
              link.href ? (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-gray-600 hover:text-blue-600 hover:bg-gray-50 px-3 py-2 rounded-md text-sm font-medium transition-colors"
                >
                  {link.name}
                </a>
              ) : (
                <button
                  key={link.name}
                  onClick={link.action}
                  className="text-gray-600 hover:text-blue-600 hover:bg-gray-50 px-3 py-2 rounded-md text-sm font-medium transition-colors"
                >
                  {link.name}
                </button>
              )
            ))}
          </nav>

          {/* Mobile Navigation Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-600 hover:text-gray-900 focus:outline-none"
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      <div 
        className={cn(
          "md:hidden absolute w-full bg-white border-b shadow-lg transition-all duration-300 ease-in-out origin-top",
          isOpen ? "scale-y-100 opacity-100" : "scale-y-0 opacity-0 pointer-events-none"
        )}
      >
        <div className="px-4 pt-2 pb-6 space-y-1">
          {navLinks.map((link) => (
            link.href ? (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block px-3 py-3 rounded-md text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50 transition-colors"
              >
                {link.name}
              </a>
            ) : (
              <button
                key={link.name}
                onClick={() => {
                  link.action?.();
                  setIsOpen(false);
                }}
                className="block w-full text-left px-3 py-3 rounded-md text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50 transition-colors"
              >
                {link.name}
              </button>
            )
          ))}
        </div>
      </div>
    </header>
  );
}
