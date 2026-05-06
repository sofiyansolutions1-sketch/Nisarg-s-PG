import { createContext, useContext, useState, ReactNode } from 'react';
import { locations, LocationData } from './data';

interface LocationContextType {
  activeLocation: LocationData | null;
  setActiveLocation: (id: string) => void;
  showSelector: boolean;
  setShowSelector: (show: boolean) => void;
}

const LocationContext = createContext<LocationContextType | undefined>(undefined);

export function LocationProvider({ children }: { children: ReactNode }) {
  const [activeLocationId, setActiveLocationId] = useState<string>('gandhinagar');
  const [showSelector, setShowSelector] = useState<boolean>(true);

  const activeLocation = activeLocationId ? locations[activeLocationId] : null;

  const handleSetLocation = (id: string) => {
    setActiveLocationId(id);
    setShowSelector(false);
  };

  return (
    <LocationContext.Provider value={{
      activeLocation,
      setActiveLocation: handleSetLocation,
      showSelector,
      setShowSelector
    }}>
      {children}
    </LocationContext.Provider>
  );
}

export function useLocation() {
  const context = useContext(LocationContext);
  if (context === undefined) {
    throw new Error('useLocation must be used within a LocationProvider');
  }
  return context;
}
