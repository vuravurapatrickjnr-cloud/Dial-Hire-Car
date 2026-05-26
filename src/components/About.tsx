import { motion } from 'motion/react';
import { Briefcase, Plane, Users, Map, Clock } from 'lucide-react';

export function About() {
  const purposes = [
    { text: "Business travel", icon: Briefcase },
    { text: "Airport pickup", icon: Plane },
    { text: "Family trips", icon: Users },
    { text: "Tourism & sightseeing", icon: Map },
    { text: "Short-term & long-term rentals", icon: Clock },
  ];

  return (
    <section id="about" className="py-24 px-6 lg:px-8 bg-white">
      <div className="mx-auto max-w-4xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl">
            Welcome to Dial Hire Car
          </h2>
          <p className="mt-4 text-lg leading-8 text-neutral-600 max-w-2xl mx-auto">
            Dial Hire Car provides trusted and convenient vehicle rental services in Kokopo, East New Britain Province.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
             <h3 className="text-2xl font-semibold text-neutral-900 mb-6">Whether you're visiting for:</h3>
             <ul className="space-y-4">
                {purposes.map((purpose, idx) => (
                  <motion.li 
                    key={purpose.text}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                    className="flex items-center gap-4 p-4 rounded-2xl bg-neutral-50 border border-neutral-100"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-100 text-blue-600">
                      <purpose.icon className="h-5 w-5" />
                    </div>
                    <span className="text-neutral-700 font-medium">{purpose.text}</span>
                  </motion.li>
                ))}
             </ul>
             <p className="mt-6 text-neutral-600 italic">
               —we have a vehicle ready for you.
             </p>
          </div>

          <div className="bg-blue-600 rounded-3xl p-8 xl:p-10 text-white shadow-xl shadow-blue-900/10">
            <h3 className="text-2xl font-semibold mb-6">Our Mission</h3>
            <div className="space-y-6 text-xl font-medium">
               <div className="flex items-center gap-3">
                 <div className="h-2 w-2 rounded-full bg-blue-300" />
                 <p>Reliable Cars.</p>
               </div>
               <div className="flex items-center gap-3">
                 <div className="h-2 w-2 rounded-full bg-blue-300" />
                 <p>Fair Prices.</p>
               </div>
               <div className="flex items-center gap-3">
                 <div className="h-2 w-2 rounded-full bg-blue-300" />
                 <p>Friendly Service.</p>
               </div>
            </div>
            <p className="mt-8 text-blue-100 leading-relaxed">
              We are committed to making your journey in Kokopo safe, comfortable, and memorable. From the moment you pick up the keys, you'll experience our dedication to quality.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
