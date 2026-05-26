import { motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';

export function Features() {
  const features = [
    "Affordable Daily Rates",
    "Clean & Well-Maintained Vehicles",
    "Friendly Local Service",
    "Easy Booking Process",
    "Convenient Kokopo Location",
    "Flexible Rental Options"
  ];

  return (
    <section className="py-24 px-6 lg:px-8 bg-neutral-50 relative overflow-hidden">
       <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-blue-100 blur-3xl opacity-50 pointer-events-none" />
       
      <div className="mx-auto max-w-4xl relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl">
            Why Choose Us
          </h2>
          <p className="mt-4 text-lg leading-8 text-neutral-600 max-w-2xl mx-auto">
            We prioritize your experience, ensuring every ride is safe, comfortable, and hassle-free.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
          {features.map((feature, idx) => (
            <motion.div
              key={feature}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="flex items-center gap-4 p-5 rounded-2xl bg-white shadow-sm border border-neutral-100 hover:border-blue-200 transition-colors"
            >
              <CheckCircle2 className="h-6 w-6 text-blue-600 flex-shrink-0" />
              <span className="text-lg font-medium text-neutral-800">{feature}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
