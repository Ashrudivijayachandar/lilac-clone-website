'use client';

import { useAppear } from '@/hooks/useAppear';

export default function SocialSection() {
  const title = useAppear(0);
  const image1 = useAppear<HTMLAnchorElement>(100);
  const image2 = useAppear<HTMLAnchorElement>(150);
  const image3 = useAppear<HTMLAnchorElement>(200);
  const image4 = useAppear<HTMLAnchorElement>(250);

  return (
    <section className="py-32 bg-[#EFE9E1]">
      <div className="max-w-7xl mx-auto px-8">
        <div
          ref={title.ref}
          className={`mb-16 transition-all duration-700 ease-signature ${
            title.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
          }`}
        >
          <h2 className="text-5xl md:text-6xl font-normal text-[#3D4F3D]">
            Find me on social.
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <a
            href="#"
            ref={image1.ref}
            className={`group cursor-pointer overflow-hidden transition-all duration-700 ease-signature ${
              image1.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
            }`}
          >
            <div className="aspect-square overflow-hidden">
              <img
                src="/images/social%20media%201.jpg"
                alt="Social media 1"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 ease-signature"
              />
            </div>
          </a>

          <a
            href="#"
            ref={image2.ref}
            className={`group cursor-pointer overflow-hidden transition-all duration-700 ease-signature ${
              image2.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
            }`}
          >
            <div className="aspect-square overflow-hidden">
              <img
                src="/images/social%20media%202.jpg"
                alt="Social media 2"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 ease-signature"
              />
            </div>
          </a>

          <a
            href="#"
            ref={image3.ref}
            className={`group cursor-pointer overflow-hidden transition-all duration-700 ease-signature ${
              image3.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
            }`}
          >
            <div className="aspect-square overflow-hidden">
              <img
                src="/images/social%20media%203.jpg"
                alt="Social media 3"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 ease-signature"
              />
            </div>
          </a>

          <a
            href="#"
            ref={image4.ref}
            className={`group cursor-pointer overflow-hidden transition-all duration-700 ease-signature ${
              image4.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
            }`}
          >
            <div className="aspect-square overflow-hidden">
              <img
                src="/images/social%20media%204.jpg"
                alt="Social media 4"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 ease-signature"
              />
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
