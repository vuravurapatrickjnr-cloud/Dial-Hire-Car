import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: "What are the requirements to rent a vehicle?",
    answer: "You need a valid driver's license, proof of identification (like a passport or national ID), and a deposit or valid credit card for the booking."
  },
  {
    question: "Do your rental rates include insurance?",
    answer: "Yes, our daily rental rates include standard comprehensive insurance. However, an excess fee may apply in the event of an accident where you are at fault."
  },
  {
    question: "Do you offer long-term hiring options?",
    answer: "Absolutely! We offer flexible long-term rental plans for corporate clients and individuals at discounted rates. Please contact us directly to discuss your specific needs."
  },
  {
    question: "Is there an age limit for renting a car?",
    answer: "Yes, drivers must be at least 25 years old and have held a valid driver's license for a minimum of 2 years."
  },
  {
    question: "Can I pick up the vehicle at Tokua Airport?",
    answer: "Yes, we offer convenient airport pickup and drop-off services. Just provide your flight details when filling out the booking request."
  }
];

export function FAQs() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faqs" className="py-24 px-6 lg:px-8 bg-neutral-100">
      <div className="mx-auto max-w-3xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-lg leading-8 text-neutral-600">
            Find answers to common questions about our rental process.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-2xl border border-neutral-200 overflow-hidden shadow-sm"
            >
              <button
                className="w-full px-6 py-5 text-left flex justify-between items-center focus:outline-none focus-visible:bg-neutral-50 hover:bg-neutral-50 transition-colors"
                onClick={() => toggleFaq(index)}
              >
                <span className="font-semibold text-neutral-900 pr-4">{faq.question}</span>
                <ChevronDown
                  className={`h-5 w-5 text-neutral-500 transition-transform duration-200 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="px-6 pb-5 pt-0 text-neutral-600 leading-relaxed border-t border-neutral-100 mt-2">
                      <div className="pt-4">{faq.answer}</div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
