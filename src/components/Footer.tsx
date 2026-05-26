export function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-neutral-950 text-white py-12 px-6 lg:px-8">
      <div className="mx-auto max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-8 items-center border-b border-neutral-800 pb-8">
        <div>
           <div className="text-2xl font-bold tracking-tight text-white mb-2">
             Dial Hire Car
           </div>
           <p className="text-neutral-400">
             Reliable Car Rental Services in Kokopo
           </p>
        </div>
        <div className="md:text-right text-neutral-400 space-y-2">
           <p>Williams Road, Kokopo</p>
           <p>Phone: <span className="text-blue-400 font-semibold">7192 0100</span></p>
        </div>
      </div>
      
      <div className="mx-auto max-w-6xl mt-8 flex flex-col md:flex-row items-center justify-between text-sm text-neutral-500">
         <p>&copy; {currentYear} Dial Hire Car. All rights reserved.</p>
         <div className="mt-4 md:mt-0 flex gap-4">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
         </div>
      </div>
    </footer>
  );
}
