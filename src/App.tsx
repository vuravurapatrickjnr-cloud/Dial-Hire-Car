import { Hero } from './components/Hero';
import { About } from './components/About';
import { Vehicles } from './components/Vehicles';
import { Features } from './components/Features';
import { Booking } from './components/Booking';
import { Location } from './components/Location';
import { Reviews } from './components/Reviews';
import { FAQs } from './components/FAQs';
import { Footer } from './components/Footer';
import { Toaster } from 'react-hot-toast';

export default function App() {
  return (
    <div className="min-h-screen bg-neutral-50 font-sans text-neutral-900 selection:bg-blue-200">
      <nav className="sticky top-0 z-50 flex items-center justify-between bg-white/80 px-6 py-4 backdrop-blur-md shadow-sm">
        <div className="text-xl font-bold tracking-tight text-blue-900">
          Dial Hire Car
        </div>
        <div className="hidden md:flex gap-6 text-sm font-medium text-neutral-600">
          <a href="#about" className="hover:text-blue-600 transition-colors">About</a>
          <a href="#vehicles" className="hover:text-blue-600 transition-colors">Vehicles</a>
          <a href="#booking" className="hover:text-blue-600 transition-colors">Book Now</a>
          <a href="#location" className="hover:text-blue-600 transition-colors">Location</a>
        </div>
        <a href="#booking" className="rounded-full bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 hover:shadow transition-all">
          Book Now
        </a>
      </nav>
      <main>
        <Hero />
        <About />
        <Vehicles />
        <Features />
        <Booking />
        <Reviews />
        <Location />
        <FAQs />
      </main>
      <Footer />
      <Toaster position="bottom-right" />
    </div>
  );
}
