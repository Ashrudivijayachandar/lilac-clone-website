'use client';

import { useAppear } from '@/hooks/useAppear';

export default function BlogHeader() {
  const image = useAppear(0);
  const title = useAppear(100);
  const text1 = useAppear(200);
  const text2 = useAppear(300);

  return (
    <section className="min-h-screen bg-[#EFE9E1] flex items-center pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-8 grid md:grid-cols-2 gap-16 items-center">

        <div
          ref={image.ref}
          className={`flex justify-center transition-all duration-700 ease-signature ${
            image.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
          }`}
        >
          <div className="w-[400px] h-[600px] rounded-t-full overflow-hidden bg-white shadow-lg">
            <img
              src="/images/office1.jpg"
              alt="Blog reading corner"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="space-y-6">
          <div
            ref={title.ref}
            className={`transition-all duration-700 ease-signature ${
              title.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
            }`}
          >
            <h1 className="text-6xl md:text-7xl font-normal text-[#3D4F3D] leading-tight mb-8">
              It's Maya Reynolds
            </h1>
          </div>

          <div
            ref={text1.ref}
            className={`transition-all duration-700 ease-signature ${
              text1.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
            }`}
          >
            <p className="text-lg md:text-xl text-[#3D4F3D] leading-relaxed font-normal mb-6">
              Insights on therapy, mental health, and healing. A space to explore anxiety, trauma, and finding peace in everyday life.
            </p>
          </div>

          <div
            ref={text2.ref}
            className={`transition-all duration-700 ease-signature ${
              text2.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
            }`}
          >
            <p className="text-lg md:text-xl text-[#3D4F3D] leading-relaxed font-normal">
              Glad you're here.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
