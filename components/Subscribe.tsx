'use client';

import { useAppear } from '@/hooks/useAppear';

export default function Subscribe() {
  const container = useAppear(0);

  return (
    <section className="py-32 bg-[#7A7F58]">
      <div className="max-w-7xl mx-auto px-8">
        <div
          ref={container.ref}
          className={`border-2 border-white py-20 px-12 md:px-20 transition-all duration-700 ease-signature ${
            container.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
          }`}
        >
          <div className="max-w-3xl mx-auto text-center space-y-8">
            <h2 className="text-5xl md:text-6xl font-normal text-white mb-6">
              Subscribe
            </h2>
            
            <p className="text-base text-white leading-relaxed mb-10">
              Sign up with your email address to receive news and updates.
            </p>

            <div className="flex flex-col md:flex-row gap-4 justify-center items-center mb-8">
              <input
                type="email"
                placeholder="Email Address"
                className="w-full md:w-96 px-6 py-4 bg-white text-[#7A7F58] placeholder-[#7A7F58]/50 focus:outline-none focus:ring-2 focus:ring-white transition-all"
              />
              <button className="px-12 py-4 border-2 border-white text-white hover:bg-white hover:text-[#7A7F58] transition-all font-semibold tracking-wider active:scale-95 ease-bounce duration-200">
                SIGN UP
              </button>
            </div>

            <p className="text-base text-white leading-relaxed">
              We respect your privacy.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
