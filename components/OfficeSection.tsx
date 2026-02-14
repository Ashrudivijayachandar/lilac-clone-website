'use client';

import { useAppear } from '@/hooks/useAppear';

export default function OfficeSection() {
  const title = useAppear(0);
  const address = useAppear(100);
  const hours = useAppear(200);
  const map = useAppear(150);

  return (
    <section className="py-20 bg-[#7A7F58]">
      <div className="max-w-7xl mx-auto px-8">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          
          <div className="space-y-12">
            <div
              ref={title.ref}
              className={`transition-all duration-700 ease-signature ${
                title.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
              }`}
            >
              <h2 className="text-5xl md:text-6xl font-normal text-white mb-12">
                My Office
              </h2>
            </div>

            <div
              ref={address.ref}
              className={`transition-all duration-700 ease-signature ${
                address.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
              }`}
            >
              <p className="text-lg text-white leading-relaxed">
                123 Example Street<br />
                Minneapolis, MN
              </p>
            </div>

            <div
              ref={hours.ref}
              className={`transition-all duration-700 ease-signature ${
                hours.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
              }`}
            >
              <h3 className="text-3xl md:text-4xl font-normal text-white mb-6">
                Hours
              </h3>
              <p className="text-lg text-white leading-relaxed">
                Monday – Friday<br />
                10am – 6pm
              </p>
            </div>
          </div>

          <div
            ref={map.ref}
            className={`transition-all duration-700 ease-signature ${
              map.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
            }`}
          >
            <div className="w-full h-[500px] bg-white shadow-lg overflow-hidden">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d11549.475542997732!2d-93.26499999999999!3d44.977753!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x52b333909377bbbd%3A0x939fc9842f7aee07!2sMinneapolis%2C%20MN%2C%20USA!5e0!3m2!1sen!2s!4v1234567890123!5m2!1sen!2s"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
