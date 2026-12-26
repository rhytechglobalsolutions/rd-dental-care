
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowDown,
  ArrowUpRight,
  Award,
  HeartHandshake,
  Microscope,
  Sparkles,
  ShieldCheck,
  Stethoscope,
} from "lucide-react";
import SectionTitle from "@/components/SectionTitle";
import CTA from "@/components/CTA";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Discover the story of RD Dental Care and GV Dental Care, established in Chennai in 2008. Learn about our approach to compassionate, patient-centred dental healthcare.",
};

const principles = [
  {
    number: "01",
    title: "Quality healthcare delivery",
    description:
      "Providing top-tier dental treatments with attention to individual needs.",
    icon: Award,
    detail: "A commitment to quality",
  },
  {
    number: "02",
    title: "Community outreach",
    description:
      "Engaging with the community and contributing to oral health awareness.",
    icon: HeartHandshake,
    detail: "Care beyond the clinic",
  },
  {
    number: "03",
    title: "Research & education",
    description:
      "Recognising the importance of continuous learning and innovation.",
    icon: Microscope,
    detail: "Knowledge that moves care forward",
  },
];

export default function About() {
  return (
    <main className="overflow-hidden bg-[#fbfaf7]">

      {/* =====================================================
          HERO — EDITORIAL BRAND INTRODUCTION
      ====================================================== */}

      <section className="relative isolate flex min-h-[650px] items-center overflow-hidden bg-[#081d37] md:min-h-[760px]">

        <div
          className="absolute inset-0 -z-30 scale-[1.02] bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=2400&q=90')",
          }}
        />

        <div className="absolute inset-0 -z-20 bg-[#071a32]/65" />

        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#071a32] via-[#0a2342]/90 to-[#0a2342]/35" />

        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#071a32]/90 via-transparent to-[#071a32]/20" />

        <div className="pointer-events-none absolute -right-40 top-0 -z-10 h-[550px] w-[550px] rounded-full bg-[#c5a15c]/10 blur-[130px]" />

        <div className="relative mx-auto w-full max-w-7xl px-6 py-32 lg:px-0">

          <div className="max-w-[950px]">

            <div className="mb-10 flex items-center gap-4">
              <span className="h-px w-12 bg-[#dfbf79]" />

              <span className="text-[9px] font-bold uppercase tracking-[0.32em] text-[#dfbf79]">
                The story behind our care
              </span>

              <span className="hidden h-px w-12 bg-white/30 sm:block" />

              <span className="hidden text-[9px] uppercase tracking-[0.22em] text-white/45 sm:block">
                Chennai · Since 2008
              </span>
            </div>

            <h1 className="text-[clamp(3.4rem,7vw,7rem)] font-light leading-[0.98] tracking-[-0.065em] text-white">
              A legacy of care.
              <br />

              <span className=" italic text-[#dfbf79]">
                A future of possibility.
              </span>
            </h1>

            <p className="mt-10 max-w-[590px] text-sm leading-[2.1] text-white/65 md:text-base">
              Founded with a vision to deliver unparalleled dental care
              to the community, RD Dental Care has remained committed
              to oral health and patient wellbeing.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">

              <Link
                href="/clinics"
                className="group inline-flex min-h-[56px] items-center gap-5 bg-[#c5a15c] px-7 py-4 text-[9px] font-bold uppercase tracking-[0.2em] text-[#071a32] transition-all duration-500 hover:bg-[#e5cc91]"
              >
                Explore our clinics
                <ArrowUpRight
                  size={16}
                  className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>

              <a
                href="#our-journey"
                className="group inline-flex min-h-[56px] items-center gap-4 border border-white/30 px-7 py-4 text-[9px] font-bold uppercase tracking-[0.2em] text-white transition-colors hover:border-[#dfbf79] hover:text-[#dfbf79]"
              >
                Discover our journey
                <ArrowDown
                  size={15}
                  className="text-[#dfbf79] transition-transform group-hover:translate-y-1"
                />
              </a>

            </div>

          </div>

          {/* Bottom hero information */}

          <div className="mt-24 flex flex-wrap items-center gap-x-12 gap-y-7 border-t border-white/15 pt-8">

            <div>
              <p className=" text-4xl text-[#dfbf79]">
                2008
              </p>
              <p className="mt-2 text-[8px] font-bold uppercase tracking-[0.22em] text-white/45">
                Our beginning
              </p>
            </div>

            <div className="h-12 w-px bg-white/20" />

            <div>
              <p className=" text-4xl text-white">
                15+
              </p>
              <p className="mt-2 text-[8px] font-bold uppercase tracking-[0.22em] text-white/45">
                Years of experience
              </p>
            </div>

            <div className="h-12 w-px bg-white/20" />

            <div>
              <p className=" text-4xl text-white">
                04
              </p>
              <p className="mt-2 text-[8px] font-bold uppercase tracking-[0.22em] text-white/45">
                Clinic locations
              </p>
            </div>

          </div>

        </div>

        <div className="absolute bottom-0 left-0 h-[2px] w-full bg-gradient-to-r from-transparent via-[#c5a15c] to-transparent" />

      </section>


      {/* =====================================================
          OUR JOURNEY — HERITAGE AND HISTORY
      ====================================================== */}

      <section
        id="our-journey"
        className="relative overflow-hidden bg-[#fbfaf7] py-18 md:py-36"
      >

        <div className="pointer-events-none absolute -right-48 top-20 h-[550px] w-[550px] rounded-full border border-[#b38b3d]/10" />

        <div className="relative mx-auto max-w-7xl px-6 lg:px-12">

          <div className="mb-16 flex flex-col justify-between gap-6 border-b border-[#102b50]/10 pb-8 md:flex-row md:items-end">

            <div>
              <div className="mb-5 flex items-center gap-3">
                <span className="h-px w-10 bg-[#b38b3d]" />
                <span className="text-[9px] font-bold uppercase tracking-[0.28em] text-[#cfa216]">
                  Our journey · 2008 onwards
                </span>
              </div>

              <p className=" text-base italic text-[#102b50]/55">
                Every lasting legacy begins with a purpose.
              </p>
            </div>

            <span className="text-[9px] font-bold uppercase tracking-[0.22em] text-[#102b50]/35">
              A story of commitment
            </span>

          </div>

          <div className="grid items-center gap-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-24">

            {/* Image composition */}

            <div className="relative">

              <div className="relative min-h-[430px] overflow-hidden md:min-h-[620px]">

                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-[1500ms] hover:scale-105"
                  style={{
                    backgroundImage:
                      "url('https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1400&q=90')",
                  }}
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#071a32]/65 via-transparent to-transparent" />

                <div className="absolute bottom-8 left-8">
                  <p className="text-[9px] font-bold uppercase tracking-[0.25em] text-white/65">
                    Our beginnings
                  </p>
                  <p className="mt-3  text-3xl italic text-white md:text-4xl">
                    A purpose that continues.
                  </p>
                </div>

              </div>

              {/* Floating year panel */}

              <div className="absolute -bottom-8 right-0 bg-[#102b50] px-8 py-7 text-white md:-right-8 md:px-12 md:py-10">

                <p className="text-[9px] font-bold uppercase tracking-[0.25em] text-[#dfbf79]">
                  Established
                </p>

                <p className="mt-2  text-6xl text-[#dfbf79] md:text-7xl">
                  2008
                </p>

                <p className="mt-3 text-[10px] text-white/55">
                  The beginning of our journey.
                </p>

              </div>

              <div className="absolute -left-4 -top-4 -z-10 h-full w-full border border-[#b38b3d]/25 md:-left-6 md:-top-6" />

            </div>

            {/* Story content */}

            <div className="pt-8 lg:pt-0">

              <div className="mb-6 flex items-center gap-3">
                <span className="h-px w-9 bg-[#b38b3d]" />
                <span className="text-[9px] font-bold uppercase tracking-[0.25em] text-[#cfa216]">
                  The foundation
                </span>
              </div>

              <h2 className="text-[clamp(2.6rem,4.5vw,4.8rem)] font-light leading-[1.1] tracking-[-0.06em] text-[#102b50]">
                Rooted in experience.
                <span className="block  italic text-[#b38b3d]">
                  Guided by compassion.
                </span>
              </h2>

              <p className="mt-9 text-sm leading-[2.1] text-[#687587]">
                RD Dental Care is a renowned clinic providing speciality DENTAL treatments with set standard and high quality care since 2008 . Initially started as a simple single dental chair practice at KODAMBAKKAM  station road in the year 2008, currently Dr. Santhosh together with his wife Dr. Nandhini and a team of dental specialist are running 2 clinics in KODAMBAKKAM with 5 dental units now transformed as a speciality DENTAL centre providing  one of a kind of dental care focusing on quality and sterilization at international standards. The clinics are completely digital and all latest technologies till date were incorporated in the practice. 
              </p>

              <p className="mt-5 text-sm leading-[2.1] text-[#687587]">
                Another branch with same standards was started in the year 2012 at perambur which is now a speciality digital dental clinic with 2 dental units and inhouse dental xray facility. We had started a similar new dental clinic in Guindy in the year 2026 with 2 dental units.RD DENTAL CARE aims to provide quality dentistry across city in different locations with same level of care under the brand name RD DENTAL CARE.
              </p>

              {/* Stats */}

              <div className="mt-12 grid grid-cols-2 border-y border-[#102b50]/10 py-8">

                <div className="border-r border-[#102b50]/10 pr-5">
                  <p className=" text-5xl tracking-tight text-[#b38b3d]">
                    15+
                  </p>
                  <p className="mt-3 text-[9px] font-bold uppercase tracking-[0.2em] text-[#7a8796]">
                    Years of experience
                  </p>
                </div>

                <div className="pl-7">
                  <p className=" text-5xl tracking-tight text-[#b38b3d]">
                    04
                  </p>
                  <p className="mt-3 text-[9px] font-bold uppercase tracking-[0.2em] text-[#7a8796]">
                    Clinic locations
                  </p>
                </div>

              </div>

              <Link
                href="/clinics"
                className="group mt-9 inline-flex items-center gap-4 text-[9px] font-bold uppercase tracking-[0.2em] text-[#cfa216]"
              >
                Discover our locations
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#b38b3d]/40 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:bg-[#102b50] group-hover:text-white">
                  <ArrowUpRight size={15} />
                </span>
              </Link>

            </div>

          </div>
        </div>
      </section>


      {/* =====================================================
          BRAND PHILOSOPHY — DARK LUXURY SECTION
      ====================================================== */}

      <section className="relative overflow-hidden bg-[#102b50] px-6 py-18 md:py-36">

        <div className="pointer-events-none absolute -right-40 -top-40 h-[600px] w-[600px] rounded-full border border-white/[0.06]" />
        <div className="pointer-events-none absolute -right-20 -top-20 h-[360px] w-[360px] rounded-full border border-[#dfbf79]/10" />

        <div className="relative mx-auto max-w-7xl">

          <div className="grid gap-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">

            <div>
              <div className="mb-7 flex items-center gap-3">
                <span className="h-px w-10 bg-[#dfbf79]" />
                <span className="text-[9px] font-bold uppercase tracking-[0.28em] text-[#dfbf79]">
                  What guides us
                </span>
              </div>

              <h2 className="text-[clamp(2.8rem,5vw,5rem)] font-light leading-[1.08] tracking-[-0.06em] text-white">
                Care is more than
                <span className="block  italic text-[#dfbf79]">
                  a procedure.
                </span>
              </h2>

              <p className="mt-8 max-w-md text-[13px] leading-[2.1] text-white/55">
                Our approach is shaped by a commitment to quality,
                community engagement and the continuous pursuit
                of knowledge.
              </p>

              <div className="mt-12 flex items-center gap-5 border-t border-white/15 pt-8">
                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#dfbf79]/35">
                  <ShieldCheck size={22} className="text-[#dfbf79]" strokeWidth={1.3} />
                </div>

                <div>
                  <p className=" text-xl italic text-white">
                    Guided by purpose.
                  </p>
                  <p className="mt-1 text-[9px] uppercase tracking-[0.16em] text-white/40">
                    Our guiding philosophy
                  </p>
                </div>
              </div>
            </div>

            {/* Principle cards */}

            <div className="border-t border-white/15">

              {principles.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.number}
                    className="group grid gap-6 border-b border-white/15 py-9 transition-all duration-500 hover:bg-white/[0.025] sm:grid-cols-[55px_1fr_45px] sm:items-center sm:gap-8"
                  >

                    <span className=" text-xl text-[#dfbf79]/65">
                      {item.number}
                    </span>

                    <div>
                      <p className="mb-3 text-[8px] font-bold uppercase tracking-[0.22em] text-[#dfbf79]/70">
                        {item.detail}
                      </p>

                      <h3 className="text-2xl font-light tracking-tight text-white transition-colors group-hover:text-[#dfbf79] md:text-3xl">
                        {item.title}
                      </h3>

                      <p className="mt-3 max-w-lg text-xs leading-7 text-white/45">
                        {item.description}
                      </p>
                    </div>

                    <div className="hidden h-11 w-11 items-center justify-center rounded-full border border-white/15 text-[#dfbf79] transition-all duration-500 group-hover:border-[#dfbf79]/50 group-hover:bg-[#dfbf79] group-hover:text-[#102b50] sm:flex">
                      <Icon size={19} strokeWidth={1.3} />
                    </div>

                  </div>
                );
              })}

            </div>

          </div>
        </div>
      </section>


      {/* =====================================================
          CLOSING BRAND STATEMENT
      ====================================================== */}

      <section className="relative overflow-hidden bg-[#f1eee7] px-6 py-18 md:py-32">

        <div className="pointer-events-none absolute -left-32 top-0 h-[450px] w-[450px] rounded-full border border-[#b38b3d]/10" />

        <div className="relative mx-auto max-w-[1200px] text-center">

          <div className="mx-auto mb-8 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-[#b38b3d]" />
            <span className="text-[9px] font-bold uppercase tracking-[0.28em] text-[#cfa216]">
              Our commitment
            </span>
            <span className="h-px w-10 bg-[#b38b3d]" />
          </div>

          <p className="mx-auto max-w-4xl  text-[clamp(2.2rem,5vw,4.7rem)] leading-[1.25] text-[#102b50]">
            A healthier smile begins with
            <span className="italic text-[#b38b3d]">
              {" "}thoughtful care.
            </span>
          </p>

          <p className="mx-auto mt-7 max-w-xl text-xs leading-7 text-[#687587]">
            Discover the clinics, people and approach behind RD Dental Care
            and GV Dental Care.
          </p>

          <Link
            href="/contact"
            className="group mt-10 inline-flex min-h-[58px] items-center gap-5 bg-[#102b50] px-8 py-5 text-[9px] font-bold uppercase tracking-[0.2em] text-white transition-all duration-500 hover:bg-[#b38b3d] hover:text-[#102b50]"
          >
            Connect with our team
            <ArrowUpRight
              size={16}
              className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Link>

        </div>
      </section>


      {/* FINAL CTA */}

      <CTA />

    </main>
  );
}
