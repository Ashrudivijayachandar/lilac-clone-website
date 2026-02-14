"use client";
import { useState } from "react";

export default function Background() {
  const [openSection, setOpenSection] = useState<string | null>(null);

  const toggleSection = (section: string) => {
    setOpenSection(openSection === section ? null : section);
  };

  return (
    <section className="py-24 bg-[#E5DED4]">
      <div className="max-w-4xl mx-auto px-8">

        <h2 className="text-5xl font-light text-center mb-16 text-[#3D4F3D]">
          My Professional Background
        </h2>

        <div className="space-y-6">

          <div className="border-b-2 border-[#3D4F3D] pb-6">
            <button
              onClick={() => toggleSection("education")}
              className="w-full flex justify-between items-center text-left"
            >
              <span className="text-2xl font-light text-[#3D4F3D]">Education</span>
              <span className="text-3xl text-[#3D4F3D]">{openSection === "education" ? "−" : "+"}</span>
            </button>
            {openSection === "education" && (
              <div className="mt-6 text-[#3D4F3D] leading-relaxed">
                <p className="mb-4">
                  <strong>Doctor of Psychology (PsyD), Clinical Psychology</strong><br />
                  Pepperdine University, Los Angeles, CA
                </p>
                <p>
                  <strong>Bachelor of Arts (BA), Psychology</strong><br />
                  University of California, Berkeley
                </p>
              </div>
            )}
          </div>

          <div className="border-b-2 border-[#3D4F3D] pb-6">
            <button
              onClick={() => toggleSection("licensure")}
              className="w-full flex justify-between items-center text-left"
            >
              <span className="text-2xl font-light text-[#3D4F3D]">Licensure</span>
              <span className="text-3xl text-[#3D4F3D]">{openSection === "licensure" ? "−" : "+"}</span>
            </button>
            {openSection === "licensure" && (
              <div className="mt-6 text-[#3D4F3D] leading-relaxed">
                <p>
                  Licensed Clinical Psychologist<br />
                  California Board of Psychology<br />
                  License #PSY12345
                </p>
              </div>
            )}
          </div>

          <div className="border-b-2 border-[#3D4F3D] pb-6">
            <button
              onClick={() => toggleSection("certifications")}
              className="w-full flex justify-between items-center text-left"
            >
              <span className="text-2xl font-light text-[#3D4F3D]">Certifications</span>
              <span className="text-3xl text-[#3D4F3D]">{openSection === "certifications" ? "−" : "+"}</span>
            </button>
            {openSection === "certifications" && (
              <div className="mt-6 text-[#3D4F3D] leading-relaxed">
                <ul className="space-y-2">
                  <li>• EMDR Certified Therapist (EMDRIA)</li>
                  <li>• Certified in Trauma-Focused Cognitive Behavioral Therapy</li>
                  <li>• Mindfulness-Based Stress Reduction (MBSR) Training</li>
                </ul>
              </div>
            )}
          </div>

        </div>

      </div>
    </section>
  );
}
