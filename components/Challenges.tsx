'use client';

import { useAppear } from '@/hooks/useAppear';

export default function Challenges() {
  const title = useAppear(0);
  const intro = useAppear(100);
  const item1 = useAppear<HTMLLIElement>(150);
  const item2 = useAppear<HTMLLIElement>(200);
  const item3 = useAppear<HTMLLIElement>(250);
  const item4 = useAppear<HTMLLIElement>(300);
  const item5 = useAppear<HTMLLIElement>(350);
  const outro = useAppear(400);

  return (
    <section className="min-h-screen flex items-stretch">
      <div className="w-full grid md:grid-cols-2 gap-0">

        <div className="relative min-h-screen">
          <img
            src="/images/challenges.jpg"
            alt="Support for emotional challenges"
            className="absolute inset-0 w-full h-full object-cover"
          />
        </div>

        <div className="bg-[#D5C4D8] flex flex-col justify-between pt-20 pb-8">
          <div className="px-12 md:px-20 lg:px-32">
            <div className="max-w-xl space-y-6">
              <div
                ref={title.ref}
                className={`transition-all duration-700 ease-signature ${
                  title.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
                }`}
              >
                <h2 className="text-4xl md:text-5xl font-normal text-[#3D4F3D] mb-8 leading-tight">
                  You don't have to face this <em className="italic">alone.</em>
                </h2>
              </div>

              <div
                ref={intro.ref}
                className={`transition-all duration-700 ease-signature ${
                  intro.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
                }`}
              >
                <p className="text-base md:text-lg text-[#3D4F3D] mb-8 font-normal leading-relaxed">
                  If you are experiencing any of these, there's hope:
                </p>
              </div>

              <ul className="space-y-4 text-base md:text-lg text-[#3D4F3D] mb-10">
                <li
                  ref={item1.ref}
                  className={`flex items-start transition-all duration-700 ease-signature ${
                    item1.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'
                  }`}
                >
                  <span className="mr-3">•</span>
                  <span>Constant worry or racing thoughts that won't stop</span>
                </li>
                <li
                  ref={item2.ref}
                  className={`flex items-start transition-all duration-700 ease-signature ${
                    item2.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'
                  }`}
                >
                  <span className="mr-3">•</span>
                  <span>Feeling emotionally exhausted or burned out</span>
                </li>
                <li
                  ref={item3.ref}
                  className={`flex items-start transition-all duration-700 ease-signature ${
                    item3.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'
                  }`}
                >
                  <span className="mr-3">•</span>
                  <span>Struggling with the impact of past trauma</span>
                </li>
                <li
                  ref={item4.ref}
                  className={`flex items-start transition-all duration-700 ease-signature ${
                    item4.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'
                  }`}
                >
                  <span className="mr-3">•</span>
                  <span>Physical tension, panic attacks, or trouble sleeping</span>
                </li>
                <li
                  ref={item5.ref}
                  className={`flex items-start transition-all duration-700 ease-signature ${
                    item5.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'
                  }`}
                >
                  <span className="mr-3">•</span>
                  <span>A sense of being overwhelmed by daily responsibilities</span>
                </li>
              </ul>

              <div
                ref={outro.ref}
                className={`transition-all duration-700 ease-signature ${
                  outro.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
                }`}
              >
                <p className="text-base md:text-lg text-[#3D4F3D] font-normal leading-relaxed">
                  With compassionate guidance, we'll work together to help you navigate the challenges you're facing.
                </p>
              </div>
            </div>
          </div>

          <div className="w-full border-t border-[#2A2A2A] pt-6 text-center">
            <button className="text-[#2A2A2A] font-medium tracking-[0.2em] text-sm hover:opacity-70 transition-opacity active:scale-95 ease-bounce duration-200">
              WORK WITH ME →
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
