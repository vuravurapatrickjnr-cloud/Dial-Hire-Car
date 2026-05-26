import { MapPin, Phone, Mail } from 'lucide-react';
import { motion } from 'motion/react';

export function Location() {
  return (
    <section id="location" className="py-24 px-6 lg:px-8 bg-white">
       <div className="mx-auto max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl mb-6">
                Visit Us
              </h2>
              <p className="text-lg leading-8 text-neutral-600 mb-10">
                We are conveniently located in Kokopo, ready to serve your transportation needs across East New Britain Province.
              </p>

              <div className="space-y-8">
                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="flex items-start gap-4"
                >
                  <div className="mt-1 flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
                    <MapPin className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-neutral-900">Address</h3>
                    <p className="mt-2 text-neutral-600">
                      Dial Hire Car<br />
                      Williams Road<br />
                      Kokopo, East New Britain Province<br />
                      Papua New Guinea
                    </p>
                  </div>
                </motion.div>

                <motion.div 
                   initial={{ opacity: 0, x: -20 }}
                   whileInView={{ opacity: 1, x: 0 }}
                   viewport={{ once: true }}
                   transition={{ delay: 0.1 }}
                   className="flex items-start gap-4"
                >
                  <div className="mt-1 flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
                    <Phone className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-neutral-900">Phone</h3>
                    <p className="mt-2 text-neutral-600 text-xl font-medium text-blue-600">
                      7192 0100
                    </p>
                  </div>
                </motion.div>
                
                <motion.div 
                   initial={{ opacity: 0, x: -20 }}
                   whileInView={{ opacity: 1, x: 0 }}
                   viewport={{ once: true }}
                   transition={{ delay: 0.2 }}
                   className="flex items-start gap-4"
                >
                  <div className="mt-1 flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
                    <Mail className="h-6 w-6" />
                  </div>
                  <div>
                     <h3 className="text-lg font-semibold text-neutral-900">Email Inquiries</h3>
                     <p className="mt-2 text-neutral-600">
                       Contact us via form or phone for email correspondence.
                     </p>
                  </div>
                </motion.div>
              </div>
            </div>

            {/* Map Frame */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="h-[450px] w-full rounded-3xl overflow-hidden shadow-xl bg-neutral-200 relative border border-neutral-200"
            >
               {/* As requested, a Google Maps embed for Kokopo, PNG */}
               <iframe
                  title="Map of Kokopo"
                  width="100%"
                  height="100%"
                  className="absolute inset-0"
                  frameBorder="0"
                  scrolling="no"
                  marginHeight={0}
                  marginWidth={0}
                  src="https://maps.google.com/maps?width=100%25&height=600&hl=en&q=Williams%20Road,%20Kokopo,%20Papua%20New%20Guinea+(Dial%20Hire%20Car)&t=&z=14&ie=UTF8&iwloc=B&output=embed"
                />
            </motion.div>

          </div>
       </div>
    </section>
  );
}
