'use client';

import { useAppear } from '@/hooks/useAppear';

export default function Services() {
  const title = useAppear(0);
  const card1 = useAppear(100);
  const card2 = useAppear(200);
  const card3 = useAppear(300);

  return (
    <section className="py-24 bg-[#F5F3EF]">
      <div className="max-w-7xl mx-auto px-8">

        <div
          ref={title.ref}
          className={`transition-all duration-700 ease-signature ${
            title.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
          }`}
        >
          <h2 className="text-5xl font-normal text-center mb-20 text-[#3D4F3D]">
            What I Can Help With
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-10">

          <div
            ref={card1.ref}
            className={`bg-[#DDD5C8] p-10 border border-[#2A2A2A] hover:shadow-xl transition-all duration-700 ease-signature group cursor-pointer ${
              card1.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
            }`}
          >
            <h3 className="text-2xl font-normal mb-6 text-[#1A1A1A] font-[family-name:var(--font-inter)] group-hover:opacity-70 transition-opacity duration-300">
              Anxiety & Panic
            </h3>
            <p className="text-[#2A2A2A] leading-relaxed font-normal font-[family-name:var(--font-inter)]">
              Therapy for chronic worry, racing thoughts, panic attacks, and physical tension. We'll use CBT, mindfulness, and body-based approaches to help you feel calm and in control again.
            </p>
            <div className="mt-8 flex justify-center">
              <div className="w-48 h-48 rounded-full overflow-hidden">
                <img
                  src="/images/anxiety.jpg"
                  alt="Anxiety therapy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-signature"
                />
              </div>
            </div>
          </div>

          <div
            ref={card2.ref}
            className={`bg-[#DDD5C8] p-10 border border-[#2A2A2A] hover:shadow-xl transition-all duration-700 ease-signature group cursor-pointer ${
              card2.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
            }`}
          >
            <h3 className="text-2xl font-normal mb-6 text-[#1A1A1A] font-[family-name:var(--font-inter)] group-hover:opacity-70 transition-opacity duration-300">
              Trauma & EMDR
            </h3>
            <p className="text-[#2A2A2A] leading-relaxed font-normal font-[family-name:var(--font-inter)]">
              Gentle, paced trauma therapy for adults healing from single incidents or complex patterns. Using EMDR and somatic techniques, we'll help you process the past and feel safer in the present.
            </p>
            <div className="mt-8 flex justify-center">
              <div className="w-48 h-48 rounded-full overflow-hidden">
                <img
                  src="/images/trauma.jpg"
                  alt="Trauma therapy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-signature"
                />
              </div>
            </div>
          </div>

          <div
            ref={card3.ref}
            className={`bg-[#DDD5C8] p-10 border border-[#2A2A2A] hover:shadow-xl transition-all duration-700 ease-signature group cursor-pointer ${
              card3.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
            }`}
          >
            <h3 className="text-2xl font-normal mb-6 text-[#1A1A1A] font-[family-name:var(--font-inter)] group-hover:opacity-70 transition-opacity duration-300">
              Burnout & Balance
            </h3>
            <p className="text-[#2A2A2A] leading-relaxed font-normal font-[family-name:var(--font-inter)]">
              Support for professionals, creatives, and high-achievers experiencing exhaustion, perfectionism, and disconnection. Therapy focused on building resilience and sustainable well-being.
            </p>
            <div className="mt-8 flex justify-center">
              <div className="w-48 h-48 rounded-full overflow-hidden">
                <img
                  src="/images/balance.jpg"
                  alt="Burnout therapy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-signature"
                />
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
