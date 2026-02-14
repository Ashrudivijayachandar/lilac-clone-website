'use client';

import { useAppear } from '@/hooks/useAppear';

export default function About() {
  const text1 = useAppear(0);
  const text2 = useAppear(100);
  const text3 = useAppear(200);
  const text4 = useAppear(300);
  const image1 = useAppear(150);
  const image2 = useAppear(250);

  return (
    <section className="min-h-screen bg-[#EFE9E1] flex items-center">
      <div className="max-w-7xl mx-auto px-8 grid md:grid-cols-2 gap-16 items-center">

        <div className="space-y-6">
          <div
            ref={text1.ref}
            className={`transition-all duration-700 ease-signature ${
              text1.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
            }`}
          >
            <h2 className="text-4xl md:text-5xl font-normal text-[#3D4F3D] leading-tight mb-8">
              Hi, I'm Dr. Maya Reynolds.
            </h2>
          </div>

          <div
            ref={text2.ref}
            className={`transition-all duration-700 ease-signature ${
              text2.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
            }`}
          >
            <p className="text-base md:text-lg text-[#3D4F3D] leading-relaxed font-normal mb-6">
              I'm a licensed clinical psychologist based in Santa Monica, California. I specialize in helping adults navigate anxiety, trauma, and burnout—especially those who appear high-functioning on the outside but feel exhausted and overwhelmed internally.
            </p>
          </div>

          <div
            ref={text3.ref}
            className={`transition-all duration-700 ease-signature ${
              text3.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
            }`}
          >
            <p className="text-base md:text-lg text-[#3D4F3D] leading-relaxed font-normal mb-6">
              My approach is warm, collaborative, and grounded in evidence-based methods including CBT, EMDR, mindfulness, and body-oriented techniques. Together, we'll work to help you feel calmer, more regulated, and more connected to yourself.
            </p>
          </div>

          <div
            ref={text4.ref}
            className={`transition-all duration-700 ease-signature ${
              text4.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
            }`}
          >
            <p className="text-base md:text-lg text-[#3D4F3D] leading-relaxed font-normal mb-12">
              I believe therapy works best when you feel respected, understood, and actively involved in the healing process.
            </p>

            <button className="border-2 border-[#3D4F3D] text-[#3D4F3D] px-8 py-3 hover:bg-[#3D4F3D] hover:text-white transition-all font-normal tracking-wide active:scale-95 ease-bounce duration-200">
              LET'S CHAT →
            </button>
          </div>
        </div>

        <div className="relative flex items-center justify-center">
          <div
            ref={image1.ref}
            className={`relative transition-all duration-700 ease-signature ${
              image1.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
            }`}
          >
            <div className="w-[380px] h-[550px] rounded-t-full overflow-hidden bg-white shadow-lg">
              <img
                src="/images/doctor.png"
                alt="Dr. Maya Reynolds, Clinical Psychologist"
                className="w-full h-full object-cover"
              />
            </div>
            
            <div
              ref={image2.ref}
              className={`absolute -bottom-8 -right-8 w-56 h-56 rounded-full overflow-hidden shadow-lg transition-all duration-700 ease-signature ${
                image2.isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
              }`}
            >
              <img
                src="/images/flowers.jpg"
                alt="Decorative flowers"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
