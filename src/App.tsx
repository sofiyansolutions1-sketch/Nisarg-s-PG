/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Header } from './components/Header';
import { HeroSlider } from './components/HeroSlider';
import { Welcome } from './components/Welcome';
import { Rooms } from './components/Rooms';
import { Facilities } from './components/Facilities';
import { Gallery } from './components/Gallery';
import { Policies } from './components/Policies';
import { Location } from './components/Location';
import { Footer } from './components/Footer';
import { LocationProvider } from './LocationContext';
import { LocationModal } from './components/LocationModal';
import { FloatingContact } from './components/FloatingContact';

function AppContent() {
  return (
    <div className="min-h-screen bg-white selection:bg-blue-100 selection:text-blue-900 scroll-smooth">
      <LocationModal />
      <FloatingContact />
      <Header />
      <main className="pt-14">
        <HeroSlider />
        <Welcome />
        <Rooms />
        <Facilities />
        <Gallery />
        <Policies />
        <Location />
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <LocationProvider>
      <AppContent />
    </LocationProvider>
  );
}
