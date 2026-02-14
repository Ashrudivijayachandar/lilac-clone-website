'use client';

import { useAppear } from '@/hooks/useAppear';

export default function Intro() {
  const title = useAppear(0);
  const text1 = useAppear(100);
  const text2 = useAppear(200);
  const button = useAppear(300);
  const image = useAppear(150);

  return (
    <section className="min-h-screen bg-[#EFE9E1] flex items-stretch">
      <div className="w-full grid md:grid-cols-2 gap-0">

        <div className="flex flex-col justify-between pt-20 pb-8">
          <div className="px-12 md:px-20 lg:px-32">
            <div className="max-w-xl space-y-6">
              <div
                ref={title.ref}
                className={`transition-all duration-700 ease-signature ${
                  title.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
                }`}
              >
                <h2 className="text-4xl md:text-5xl font-normal text-[#2A2A2A] leading-tight mb-8">
                  Therapy that helps you feel grounded again.
                </h2>
              </div>

              <div
                ref={text1.ref}
                className={`transition-all duration-700 ease-signature ${
                  text1.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
                }`}
              >
                <p className="text-base md:text-lg text-[#2A2A2A] leading-relaxed font-normal mb-6">
                  You may feel overwhelmed by anxiety, stress, or the lingering effects of past experiences—even while appearing functional on the outside.
                </p>
              </div>

              <div
                ref={text2.ref}
                className={`transition-all duration-700 ease-signature ${
                  text2.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
                }`}
              >
                <p className="text-base md:text-lg text-[#2A2A2A] leading-relaxed font-normal">
                  I'm here to help you move from constant worry and exhaustion to a place of calm, clarity, and emotional balance.
                </p>
              </div>
            </div>
          </div>

          <div
            ref={button.ref}
            className={`w-full border-t border-[#2A2A2A] pt-6 text-center transition-all duration-700 ease-signature ${
              button.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
            }`}
          >
            <button className="text-[#2A2A2A] font-medium tracking-[0.2em] text-sm hover:opacity-70 transition-opacity active:scale-95 ease-bounce duration-200">
              GET IN TOUCH →
            </button>
          </div>
        </div>

        <div
          ref={image.ref}
          className={`relative min-h-screen transition-all duration-700 ease-signature ${
            image.isVisible ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <img
            src="/images/office1.jpg"
            alt="Therapy office environment"
            className="absolute inset-0 w-full h-full object-cover"
          />
        </div>

      </div>
    </section>
  );
}
