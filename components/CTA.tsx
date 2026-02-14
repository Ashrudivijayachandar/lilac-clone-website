'use client';

import { useAppear } from '@/hooks/useAppear';

export default function CTA() {
  const title = useAppear(0);
  const text1 = useAppear(100);
  const text2 = useAppear(200);
  const button = useAppear(300);

  return (
    <section className="py-32 bg-[#7A7F58] text-center">
      <div className="max-w-3xl mx-auto px-8">

        <div
          ref={title.ref}
          className={`transition-all duration-700 ease-signature ${
            title.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
          }`}
        >
          <h2 className="text-5xl font-normal mb-8 text-white leading-tight">
            Get started today.
          </h2>
        </div>

        <div
          ref={text1.ref}
          className={`transition-all duration-700 ease-signature ${
            text1.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
          }`}
        >
          <p className="text-xl text-white mb-4 leading-relaxed font-normal">
            Ready to take the first step towards a happier, healthier you?
          </p>
        </div>

        <div
          ref={text2.ref}
          className={`transition-all duration-700 ease-signature ${
            text2.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
          }`}
        >
          <p className="text-xl text-white mb-12 leading-relaxed font-normal">
            Contact me to book your first session. I look forward to starting this therapeutic journey with you.
          </p>
        </div>

        <div
          ref={button.ref}
          className={`transition-all duration-700 ease-signature ${
            button.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
          }`}
        >
          <button className="border-2 border-white text-white px-10 py-4 hover:bg-white hover:text-[#8A8F65] transition-all text-lg font-normal active:scale-95 ease-bounce duration-200">
            GET IN TOUCH →
          </button>
        </div>

      </div>
    </section>
  );
}
