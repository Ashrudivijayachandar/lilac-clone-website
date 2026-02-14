'use client';

import { useAppear } from '@/hooks/useAppear';

export default function ContactHero() {
  const title = useAppear(0);
  const text1 = useAppear(100);
  const text2 = useAppear(200);
  const image1 = useAppear(150);
  const image2 = useAppear(250);
  const note = useAppear(300);

  return (
    <section className="min-h-screen bg-[#D5C4D8] pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-8">
        <div className="grid md:grid-cols-2 gap-16 items-start mb-20">
          
          <div className="space-y-6">
            <div
              ref={title.ref}
              className={`transition-all duration-700 ease-signature ${
                title.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
              }`}
            >
              <h1 className="text-6xl md:text-7xl font-normal text-[#3D4F3D] leading-tight mb-8">
                Let's Connect
              </h1>
            </div>

            <div
              ref={text1.ref}
              className={`transition-all duration-700 ease-signature ${
                text1.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
              }`}
            >
              <p className="text-lg md:text-xl text-[#3D4F3D] leading-relaxed font-normal mb-6">
                Starting therapy is courageous.
              </p>
            </div>

            <div
              ref={text2.ref}
              className={`transition-all duration-700 ease-signature ${
                text2.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
              }`}
            >
              <p className="text-lg md:text-xl text-[#3D4F3D] leading-relaxed font-normal">
                Get in touch for questions, or to book a free 15-minute consultation.
              </p>
            </div>

            <div className="pt-8">
              <div className="relative">
                <div
                  ref={image1.ref}
                  className={`relative transition-all duration-700 ease-signature ${
                    image1.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
                  }`}
                >
                  <div className="w-[350px] h-[500px] rounded-t-full overflow-hidden bg-white shadow-lg">
                    <img
                      src="/images/office2.jpg"
                      alt="Contact us"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  
                  <div
                    ref={image2.ref}
                    className={`absolute bottom-0 right-0 -translate-x-1/2 w-52 h-52 rounded-full overflow-hidden shadow-lg transition-all duration-700 ease-signature ${
                      image2.isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
                    }`}
                  >
                    <img
                      src="/images/office1.jpg"
                      alt="Decorative flowers"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div
            ref={note.ref}
            className={`mt-20 transition-all duration-700 ease-signature ${
              note.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
            }`}
          >
            <div className="bg-[#3D4F3D] p-8 md:p-12">
              <p className="text-white text-base leading-relaxed">
                <span className="font-semibold">PLEASE NOTE:</span> If you opt to use a "Form Block" on your contact page this is not HIPAA-compliant. Squarespace stores data that is input into forms in the Marketing tab under Profiles. Instead, you can embed a HIPAA-compliant form, a link to your client portal, or simply put your email address.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
