import { motion } from 'motion/react';
import { Star } from 'lucide-react';

export function Reviews() {
  const reviews = [
    { text: "Best in town.", author: "Local Business" },
    { text: "Friendly service and easy booking.", author: "Tourist" },
    { text: "The cars are well maintained and the pickup from Tokua Airport was seamless.", author: "Corporate Traveler" },
    { text: "Highly recommend Dial Hire Car for anyone visiting Kokopo.", author: "Family Visitor" }
  ];

  return (
    <section className="py-24 px-6 lg:px-8 bg-blue-50">
      <div className="mx-auto max-w-6xl text-center">
        <h2 className="text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl mb-12">
          Customer Reviews
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {reviews.map((review, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white p-8 rounded-3xl shadow-sm border border-neutral-100 flex flex-col items-center justify-center text-center"
            >
              <div className="flex gap-1 mb-4 text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-current" />
                ))}
              </div>
              <p className="text-xl font-medium text-neutral-800 mb-6 italic">"{review.text}"</p>
              <p className="text-sm font-semibold text-neutral-500 uppercase tracking-wider">{review.author}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
