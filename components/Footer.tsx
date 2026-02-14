export default function Footer() {
  return (
    <footer>
      {/* Upper Footer Section */}
      <div className="bg-[#F5F3EF] py-16">
        <div className="max-w-7xl mx-auto px-8 md:px-12">
          
          <div className="grid md:grid-cols-3 gap-20 items-start">
            
            {/* Left Column - Practice Info */}
            <div className="text-left">
              <h3 className="text-xl font-medium mb-4 text-[#1A1A1A]">
                Dr. Maya Reynolds
              </h3>
              <p className="text-[#1A1A1A] leading-relaxed font-normal mb-4">
                123th Street 45 W<br />
                Santa Monica, CA 90401
              </p>
              <p className="text-[#1A1A1A] mb-2 font-normal">
                <a href="mailto:contact@drmayareynolds.com" className="underline hover:no-underline">
                  contact@drmayareynolds.com
                </a>
              </p>
              <p className="text-[#1A1A1A] font-normal">
                <a href="tel:555-555-5555" className="underline hover:no-underline">
                  (555) 555-5555
                </a>
              </p>
            </div>

            {/* Middle Column - Hours */}
            <div className="text-center md:text-center">
              <h3 className="text-xl font-medium mb-4 text-[#1A1A1A]">
                Hours
              </h3>
              <p className="text-[#1A1A1A] leading-relaxed font-normal">
                Monday – Friday<br />
                10am – 6pm
              </p>
            </div>

            {/* Right Column - Find */}
            <div className="text-right">
              <h3 className="text-xl font-medium mb-4 text-[#1A1A1A]">
                Find
              </h3>
              <ul className="space-y-2 text-[#1A1A1A] font-normal">
                <li>
                  <a href="/" className="underline hover:no-underline">Home</a>
                </li>
                <li>
                  <a href="/contact" className="underline hover:no-underline">Contact</a>
                </li>
                <li>
                  <a href="/blog" className="underline hover:no-underline">Blog</a>
                </li>
              </ul>
            </div>

          </div>

        </div>
      </div>

      {/* Lower Footer Section */}
      <div className="bg-[#D9D5CC] py-12">
        <div className="max-w-7xl mx-auto px-8">
          
          <div className="flex flex-wrap justify-center gap-6 text-sm text-[#1A1A1A] mb-4 font-normal">
            <a href="#" className="underline hover:no-underline">Privacy & Cookies Policy</a>
            <a href="#" className="underline hover:no-underline">Good Faith Estimate</a>
            <a href="#" className="underline hover:no-underline">Website Terms & Conditions</a>
            <a href="#" className="underline hover:no-underline">Disclaimer</a>
          </div>
          
          <p className="text-center text-sm text-[#1A1A1A] mb-4 font-normal">
            Website Template Credits: <a href="#" className="underline hover:no-underline">Go Bloom Creative</a>
          </p>
          
          <p className="text-center text-sm text-[#1A1A1A] font-normal">
            All Rights Reserved © 2026 Dr. Maya Reynolds, LMFT.
          </p>

        </div>
      </div>
    </footer>
  );
}
