'use client';

import { useAppear } from '@/hooks/useAppear';

export default function BookingSection() {
  const title = useAppear(0);
  const text = useAppear(100);
  const widget = useAppear(200);

  return (
    <section className="py-32 bg-[#EFE9E1]">
      <div className="max-w-4xl mx-auto px-8 text-center">
        <div
          ref={title.ref}
          className={`transition-all duration-700 ease-signature ${
            title.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
          }`}
        >
          <h2 className="text-5xl md:text-6xl font-normal text-[#3D4F3D] mb-12">
            Book an appointment.
          </h2>
        </div>

        <div
          ref={text.ref}
          className={`transition-all duration-700 ease-signature ${
            text.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
          }`}
        >
          <p className="text-lg md:text-xl text-[#3D4F3D] leading-relaxed font-normal mb-16 max-w-3xl mx-auto">
            Add some text here if you like, and add your scheduling widget below (you can get one by signing up for a scheduling account through Squarespace, the top-tier plan is HIPAA compliant OR you can use your client portal).
          </p>
        </div>

        <div
          ref={widget.ref}
          className={`transition-all duration-700 ease-signature ${
            widget.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
          }`}
        >
          <div className="bg-white p-16 shadow-lg">
            <p className="text-2xl text-[#1A1A1A] mb-8 font-medium">
              This page is not active
            </p>
            <p className="text-base text-[#3D4F3D] mb-8">
              If you're the owner, please log into your account to<br />
              start a free trial or subscribe.
            </p>
            <button className="bg-[#1A1A1A] text-white px-8 py-4 hover:opacity-80 transition-all font-medium tracking-wide active:scale-95 ease-bounce duration-200">
              GO TO ACCOUNT
            </button>
            <p className="text-sm text-[#3D4F3D] mt-12">
              Powered by<br />
              <span className="font-medium">acuity:scheduling</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
