
"use client";

import AuthenticateSkillsSection from "@/components/authenticate-skills-section";
import WhyChooseSection from "@/components/why-choose-section";
import LoginSection from "@/components/login-section";
import TestimonialsSection from "@/components/testimonials-section";
import LetterCarousel from "@/components/letter-carousel";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="relative">

        {/* Homepage banner slides will be added here */}
        <section className="relative w-full overflow-hidden">
          {/* Four banner slides will be implemented in the next step */}
        </section>

        {/* SkillKwiz heading */}
        {/* <div className="relative mt-8 z-10">
          <div className="bg-[#f6c648] text-[#00418d] py-4 px-6 inline-block transform skew-x-12 -ml-4">
            <div className="transform -skew-x-12">
              <h2 className="text-xl font-bold">
                SkillKwiz – Verified Skills, Simplified Hiring
              </h2>
            </div>
          </div>

          <div className="mt-8 mb-12">
            <LetterCarousel />
          </div>
        </div> */}
        <LetterCarousel />
      </div>

      {/* Existing homepage sections */}
      <div className="bg-white relative z-10">
        <AuthenticateSkillsSection />
        <WhyChooseSection />
        <TestimonialsSection />
        <LoginSection />
      </div>
    </div>
  );
}
