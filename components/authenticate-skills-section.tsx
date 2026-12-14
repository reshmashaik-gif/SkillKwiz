
import Image from "next/image";

export default function AuthenticateSkillsSection() {
  return (
    <section className="py-12 md:py-16 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 items-center gap-8">

          {/* Left side images */}
          <div className="relative w-full h-[440px] md:h-[480px]">
            <div className="absolute top-4 left-4 w-[75%] h-[75%] rotate-[-8deg] hover:rotate-[-4deg] transition-transform duration-500 z-10">
              <Image
                src="/images/homepage/skills_1.png"
                alt="Professional working at night"
                fill
                sizes="(max-width: 768px) 75vw, 25vw"
                className="rounded-lg object-contain"
              />
            </div>

            <div className="absolute bottom-0 left-[18%] w-[75%] h-[75%] rotate-[-4deg] hover:rotate-0 transition-transform duration-500">
              <Image
                src="/images/homepage/skills_2.png"
                alt="Professional in tech environment"
                fill
                sizes="(max-width: 768px) 75vw, 25vw"
                className="rounded-lg object-contain"
              />
            </div>
          </div>

          {/* Center content */}
          <div className="w-full text-center z-20">
            <h2 className="text-3xl md:text-4xl font-bold text-[#00418d] mb-5">
              Authenticate Skills,
              <br />
              Simplify Hiring
            </h2>

            <p className="text-gray-700 leading-relaxed">
              SkillKwiz ensures professionals are evaluated accurately in their
              chosen fields. Our secure testing centers provide authenticated
              skill assessments, giving you instant access to verified
              reports—eliminating the need for lengthy technical interviews.
            </p>
          </div>

          {/* Right side images */}
          <div className="relative w-full h-[440px] md:h-[480px]">
            <div className="absolute top-4 right-4 w-[75%] h-[75%] rotate-[8deg] hover:rotate-[4deg] transition-transform duration-500 z-10">
              <Image
                src="/images/homepage/skills_3.png"
                alt="Professional at workstation"
                fill
                sizes="(max-width: 768px) 75vw, 25vw"
                className="rounded-lg object-contain"
              />
            </div>

            <div className="absolute bottom-0 right-[18%] w-[75%] h-[75%] rotate-[4deg] hover:rotate-0 transition-transform duration-500">
              <Image
                src="/images/homepage/skills_4.png"
                alt="Business professional looking at digital interface"
                fill
                sizes="(max-width: 768px) 75vw, 25vw"
                className="rounded-lg object-contain"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
