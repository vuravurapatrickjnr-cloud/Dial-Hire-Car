import { motion } from 'motion/react';
import { Phone, CalendarCheck, MessageCircle } from 'lucide-react';

export function Hero() {
  const WHATSAPP_NUMBER = "67571920100"; // Assuming country code +675 for PNG

  return (
    <section className="relative px-6 py-24 md:py-32 lg:px-8 bg-blue-900 border-b border-blue-950 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 z-0 opacity-10">
        <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="1"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="mx-auto max-w-4xl text-center relative z-10">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-4xl font-extrabold tracking-tight text-white sm:text-6xl mb-6"
        >
          Dial Hire Car
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mx-auto mt-4 max-w-2xl text-xl text-blue-100"
        >
          Reliable Car Hire in Kokopo. Explore Kokopo and East New Britain with comfort, safety, and affordable rates.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-4 text-blue-200"
        >
          <div className="flex items-center gap-2">
             <span className="font-semibold text-white">Location:</span> Williams Road, Kokopo
          </div>
          <div className="hidden sm:block text-blue-400">•</div>
          <div className="flex items-center gap-2">
            <span className="font-semibold text-white">Call Us:</span> 7192 0100
          </div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#booking"
            className="flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-white px-8 py-3.5 text-sm font-semibold text-blue-900 shadow-sm hover:bg-neutral-100 transition-colors"
          >
            <CalendarCheck className="h-5 w-5" />
            Book Now
          </a>
          <a
            href="tel:71920100"
            className="flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-blue-800 px-8 py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-700 transition-colors ring-1 ring-inset ring-blue-700 hover:ring-blue-600"
          >
            <Phone className="h-5 w-5" />
            Call Us
          </a>
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hi%20Dial%20Hire%20Car,%20I%20would%20like%20to%20make%20a%20booking%20inquiry.`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#25D366] px-8 py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-[#20bd5a] transition-colors"
          >
            <MessageCircle className="h-5 w-5" />
            WhatsApp Booking
          </a>
        </motion.div>
      </div>
    </section>
  );
}
