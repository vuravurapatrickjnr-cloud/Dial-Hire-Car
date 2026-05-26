import { useState } from 'react';
import { motion } from 'motion/react';
import toast from 'react-hot-toast';

export function Booking() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate network request
    setTimeout(() => {
      setIsSubmitting(false);
      toast.success('Booking request sent successfully! We will contact you soon.', {
        duration: 5000,
      });
      (e.target as HTMLFormElement).reset();
    }, 1500);
  };

  return (
    <section id="booking" className="py-24 px-6 lg:px-8 bg-blue-900 text-white">
      <div className="mx-auto max-w-3xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Book Your Vehicle Today
          </h2>
          <p className="mt-4 text-lg leading-8 text-blue-200">
            Fill out the form below to request a vehicle. We will get back to you to confirm the booking.
          </p>
        </div>

        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="bg-white rounded-3xl p-8 lg:p-12 shadow-2xl text-neutral-900"
        >
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="fullName" className="block text-sm font-medium leading-6 text-neutral-900">Full Name</label>
                <div className="mt-2">
                  <input required type="text" id="fullName" name="fullName" className="block w-full rounded-xl border-0 py-3 px-4 text-neutral-900 shadow-sm ring-1 ring-inset ring-neutral-300 placeholder:text-neutral-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6 bg-neutral-50" placeholder="John Doe" />
                </div>
              </div>
              
              <div>
                <label htmlFor="phoneNumber" className="block text-sm font-medium leading-6 text-neutral-900">Phone Number</label>
                <div className="mt-2">
                  <input required type="tel" id="phoneNumber" name="phoneNumber" className="block w-full rounded-xl border-0 py-3 px-4 text-neutral-900 shadow-sm ring-1 ring-inset ring-neutral-300 placeholder:text-neutral-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6 bg-neutral-50" placeholder="+675 7123 4567" />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="vehicleType" className="block text-sm font-medium leading-6 text-neutral-900">Vehicle Type</label>
                <div className="mt-2">
                  <select required id="vehicleType" name="vehicleType" className="block w-full rounded-xl border-0 py-3 px-4 text-neutral-900 shadow-sm ring-1 ring-inset ring-neutral-300 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6 bg-neutral-50">
                    <option value="">Select a vehicle</option>
                    <option value="Sedan">Sedan</option>
                    <option value="SUV">SUV</option>
                    <option value="Dual Cab">Dual Cab / Utility</option>
                    <option value="Airport Transfer">Airport Transfer Vehicle</option>
                  </select>
                </div>
              </div>
              
              <div>
                <label htmlFor="pickupLocation" className="block text-sm font-medium leading-6 text-neutral-900">Pickup Location</label>
                <div className="mt-2">
                  <input required type="text" id="pickupLocation" name="pickupLocation" className="block w-full rounded-xl border-0 py-3 px-4 text-neutral-900 shadow-sm ring-1 ring-inset ring-neutral-300 placeholder:text-neutral-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6 bg-neutral-50" placeholder="e.g. Tokua Airport, Hotel" />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="pickupDate" className="block text-sm font-medium leading-6 text-neutral-900">Pick-up Date</label>
                <div className="mt-2">
                  <input required type="date" id="pickupDate" name="pickupDate" className="block w-full rounded-xl border-0 py-3 px-4 text-neutral-900 shadow-sm ring-1 ring-inset ring-neutral-300 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6 bg-neutral-50" />
                </div>
              </div>
              
              <div>
                <label htmlFor="returnDate" className="block text-sm font-medium leading-6 text-neutral-900">Return Date</label>
                <div className="mt-2">
                  <input required type="date" id="returnDate" name="returnDate" className="block w-full rounded-xl border-0 py-3 px-4 text-neutral-900 shadow-sm ring-1 ring-inset ring-neutral-300 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6 bg-neutral-50" />
                </div>
              </div>
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-medium leading-6 text-neutral-900">Message / Special Request</label>
              <div className="mt-2">
                <textarea id="message" name="message" rows={4} className="block w-full rounded-xl border-0 py-3 px-4 text-neutral-900 shadow-sm ring-1 ring-inset ring-neutral-300 placeholder:text-neutral-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6 bg-neutral-50" placeholder="Any specific requirements..."></textarea>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full rounded-xl bg-blue-600 px-8 py-4 text-center text-sm font-semibold text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 transition-all disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Sending Request...' : 'Submit Booking'}
              </button>
            </div>
            <p className="text-sm text-neutral-500 text-center mt-4">
              Alternatively, you can book via <a href="https://wa.me/67571920100" target="_blank" rel="noreferrer" className="text-[#25D366] hover:underline font-medium">WhatsApp</a>.
            </p>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
