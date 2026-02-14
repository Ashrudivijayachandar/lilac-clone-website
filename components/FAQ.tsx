"use client";
import { useState } from "react";
import { useAppear } from '@/hooks/useAppear';

export default function FAQ() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const image = useAppear(0);
  const title = useAppear(100);
  const faq1 = useAppear(200);
  const faq2 = useAppear(300);
  const faq3 = useAppear(400);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const faqs = [
    {
      question: "Do you offer in-person and online therapy?",
      answer: "Yes. I offer both in-person sessions at my Santa Monica office and secure telehealth sessions for clients located anywhere in California."
    },
    {
      question: "What issues do you specialize in?",
      answer: "I specialize in anxiety, panic, trauma (including EMDR therapy), burnout, and emotional stress—particularly for high-achieving adults who feel overwhelmed internally despite appearing functional externally."
    },
    {
      question: "What therapy approaches do you use?",
      answer: "I integrate evidence-based methods including Cognitive Behavioral Therapy (CBT), EMDR, mindfulness-based practices, and body-oriented techniques. My approach is collaborative, warm, and tailored to each client's unique needs."
    }
  ];

  return (
    <section className="min-h-screen bg-[#F5F3EF] flex items-center">
      <div className="max-w-7xl mx-auto px-8 md:px-12 lg:px-20 grid md:grid-cols-2 gap-20 items-center">

        <div className="flex justify-center items-center">
          <div
            ref={image.ref}
            className={`w-[400px] h-[550px] rounded-t-full overflow-hidden transition-all duration-700 ease-signature ${
              image.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
            }`}
          >
            <img
              src="/images/faq.jpg"
              alt="Frequently Asked Questions"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="max-w-xl">
          <div
            ref={title.ref}
            className={`transition-all duration-700 ease-signature ${
              title.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
            }`}
          >
            <h2 className="text-5xl md:text-6xl font-normal mb-12 text-[#3D4F3D]">
              FAQS
            </h2>
          </div>

          <div className="space-y-0">
            {faqs.map((faq, index) => {
              const faqRef = index === 0 ? faq1 : index === 1 ? faq2 : faq3;
              return (
              <div
                key={index}
                ref={faqRef.ref}
                className={`border-b border-[#3D4F3D] py-8 transition-all duration-700 ease-signature ${
                  faqRef.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
                }`}
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full flex justify-between items-center text-left"
                >
                  <span className="text-xl md:text-2xl font-normal text-[#3D4F3D] pr-6">
                    {faq.question}
                  </span>
                  <span className="text-4xl text-[#3D4F3D] flex-shrink-0 font-light">
                    {openFaq === index ? "−" : "+"}
                  </span>
                </button>
                {openFaq === index && (
                  <p className="mt-4 text-base md:text-lg text-[#3D4F3D] leading-relaxed font-normal">
                    {faq.answer}
                  </p>
                )}
              </div>
            )})}
          </div>
        </div>

      </div>
    </section>
  );
}
