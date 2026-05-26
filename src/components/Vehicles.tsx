import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Car, CarFront, Truck, Plane, Search } from 'lucide-react';

export function Vehicles() {
  const [searchQuery, setSearchQuery] = useState('');

  const vehicles = [
    {
      name: "Sedan",
      description: "Perfect for city travel and business trips.",
      icon: Car,
      imagePlaceholder: "bg-blue-100"
    },
    {
      name: "SUV",
      description: "Comfortable for family trips and long-distance travel.",
      icon: CarFront,
      imagePlaceholder: "bg-blue-100"
    },
    {
      name: "Dual Cab / Utility",
      description: "Great for work sites and heavy travel.",
      icon: Truck,
      imagePlaceholder: "bg-blue-100"
    },
    {
      name: "Airport Transfer Vehicle",
      description: "Pickup and drop-off service available.",
      icon: Plane,
      imagePlaceholder: "bg-blue-100"
    }
  ];

  const filteredVehicles = vehicles.filter(vehicle => 
    vehicle.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    vehicle.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <section id="vehicles" className="py-24 px-6 lg:px-8 bg-neutral-900 border-t border-neutral-800">
      <div className="mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Our Vehicles
          </h2>
          <p className="mt-4 text-lg leading-8 text-neutral-400 max-w-2xl mx-auto">
            Available for Hire. We maintain a diverse fleet to suit your travel needs in Kokopo.
          </p>
        </div>

        <div className="max-w-md mx-auto mb-12 relative">
          <div className="relative flex items-center w-full h-12 rounded-full focus-within:shadow-lg bg-neutral-800 overflow-hidden border border-neutral-700/50 hover:border-neutral-600 focus-within:border-blue-500 transition-colors">
            <div className="grid place-items-center h-full w-12 text-neutral-400">
               <Search className="h-5 w-5" />
            </div>
            <input
              className="peer h-full w-full outline-none text-sm text-neutral-200 bg-transparent pr-2"
              type="text"
              id="search"
              placeholder="Search by type (e.g. SUV, Sedan)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredVehicles.length > 0 ? (
              filteredVehicles.map((vehicle, idx) => (
                <motion.div
                  layout
                  key={vehicle.name}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
                  transition={{ delay: idx * 0.05, duration: 0.3 }}
                  className="group relative flex flex-col items-start justify-between rounded-3xl bg-neutral-800 p-6 ring-1 ring-white/10 hover:ring-blue-500/50 transition-shadow shadow-xl shadow-black/20"
                >
                  <div className="w-full">
                    <div className={`mb-6 flex h-16 w-16 items-center justify-center rounded-2xl ${vehicle.imagePlaceholder} text-blue-600 transition-transform group-hover:scale-110`}>
                      <vehicle.icon className="h-8 w-8" />
                    </div>
                    <h3 className="text-xl font-semibold leading-7 text-white mb-2">
                      {vehicle.name}
                    </h3>
                    <p className="text-sm leading-6 text-neutral-400">
                      {vehicle.description}
                    </p>
                  </div>
                  <a href="#booking" className="mt-8 flex items-center gap-2 text-sm font-medium text-blue-400 hover:text-blue-300">
                    Book this <span aria-hidden="true">&rarr;</span>
                  </a>
                </motion.div>
              ))
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="col-span-full py-12 text-center text-neutral-500"
              >
                No vehicles found matching "{searchQuery}".
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
