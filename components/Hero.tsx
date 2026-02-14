'use client';

import { useAppear } from '@/hooks/useAppear';

export default function Hero() {
  const image = useAppear(0);
  const title = useAppear(100);
  const subtitle = useAppear(200);
  const button = useAppear(300);

  return (
    <section className="min-h-screen bg-[#F5F3EF] flex items-center pt-32">
      <div className="max-w-7xl mx-auto px-8 grid md:grid-cols-2 gap-12 items-center">

        <div className="flex justify-start">
          <div
            ref={image.ref}
            className={`w-[450px] h-[550px] rounded-t-full overflow-hidden bg-white transition-all duration-700 ease-signature ${
              image.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
            }`}
          >
            <img
              src="/images/therapy%20office.jpg"
              alt="Therapy and healing in Santa Monica"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="pl-8">
          <div
            ref={title.ref}
            className={`transition-all duration-700 ease-signature ${
              title.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
            }`}
          >
            <h1 className="text-7xl font-normal text-[#2E3A2E] mb-8 leading-tight">
              Find calm and clarity in Santa Monica
            </h1>
          </div>

          <div
            ref={subtitle.ref}
            className={`transition-all duration-700 ease-signature ${
              subtitle.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
            }`}
          >
            <p className="text-xl text-[#3D4F3D] mb-10 font-normal">
              Therapy for Adults in Santa Monica, CA
            </p>
          </div>

          <div
            ref={button.ref}
            className={`transition-all duration-700 ease-signature ${
              button.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
            }`}
          >
            <button className="border-2 border-[#3D4F3D] text-[#3D4F3D] px-10 py-4 hover:bg-[#3D4F3D] hover:text-white transition-all font-normal tracking-wider active:scale-95 ease-bounce duration-200">
              CONNECT WITH ME →
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
