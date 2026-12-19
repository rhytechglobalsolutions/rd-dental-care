
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Sparkles,
  Stethoscope,
} from "lucide-react";

import ServiceCard from "@/components/ServiceCard";
import CTA from "@/components/CTA";
import { services } from "@/lib/site";

export const metadata: Metadata = {
  title: "Dental Treatments & Services | RD Dental Care Chennai",
  description:
    "Explore dental implants, cosmetic dentistry, laser dentistry, digital dentistry and more at RD Dental Care, Chennai. Discover dental treatments designed around your needs.",
};

export default function Services() {
  return (
    <main className="overflow-hidden bg-[#fbfaf7]">

      {/* =====================================================
          HERO — LUXURY EDITORIAL INTRODUCTION
      ====================================================== */}

      <section className="relative isolate flex min-h-[650px] items-center overflow-hidden bg-[#081d37] md:min-h-[740px]">

        <div
          className="absolute inset-0 -z-30 scale-[1.02] bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=2400&q=90')",
          }}
        />

        <div className="absolute inset-0 -z-20 bg-[#071a32]/65" />

        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#071a32] via-[#0a2342]/90 to-[#0a2342]/35" />

        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#071a32]/90 via-transparent to-[#071a32]/20" />

        <div className="pointer-events-none absolute -right-40 top-0 -z-10 h-[550px] w-[550px] rounded-full bg-[#c5a15c]/10 blur-[130px]" />

        <div className="relative mx-auto w-full max-w-7xl px-6 py-32 lg:px-12">

          <div className="max-w-[1000px]">

            <div className="mb-10 flex items-center gap-4">
              <span className="h-px w-12 bg-[#dfbf79]" />

              <span className="text-[9px] font-bold uppercase tracking-[0.32em] text-[#dfbf79]">
                Clinical expertise · Thoughtful care
              </span>
            </div>

            <h1 className="text-[clamp(3.5rem,7vw,7.2rem)] font-light leading-[0.98] tracking-[-0.065em] text-white">
              Dental care,
              <br />
              <span className=" italic text-[#dfbf79]">
                considered
              </span>
              <br />
              from every angle.
            </h1>

            <p className="mt-10 max-w-[570px] text-sm leading-[2.1] text-white/65 md:text-base">
              Every smile has its own story. Explore our range of dental
              treatments, with an approach that begins by understanding
              your needs and an appropriate clinical assessment.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">

              <Link
                href="#treatments"
                className="group inline-flex min-h-[56px] items-center gap-5 bg-[#c5a15c] px-7 py-4 text-[9px] font-bold uppercase tracking-[0.2em] text-[#071a32] transition-all duration-500 hover:bg-[#e5cc91]"
              >
                Explore treatments
                <ArrowUpRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>

              <Link
                href="/contact"
                className="inline-flex min-h-[56px] items-center gap-4 border border-white/30 px-7 py-4 text-[9px] font-bold uppercase tracking-[0.2em] text-white transition-all duration-300 hover:border-[#dfbf79] hover:text-[#dfbf79]"
              >
                Speak with our team
                <ArrowRight size={15} className="text-[#dfbf79]" />
              </Link>

            </div>

          </div>

          {/* Hero bottom information */}

          <div className="mt-24 flex flex-wrap items-center justify-between gap-8 border-t border-white/15 pt-8">

            <div className="flex items-center gap-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#dfbf79]/35">
                <Stethoscope
                  size={19}
                  className="text-[#dfbf79]"
                  strokeWidth={1.3}
                />
              </div>

              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-white">
                  A considered approach
                </p>
                <p className="mt-1 text-[10px] text-white/45">
                  Care shaped around individual needs
                </p>
              </div>
            </div>

            <a
              href="#treatments"
              className="group flex items-center gap-4 text-[9px] font-bold uppercase tracking-[0.2em] text-white/60 transition-colors hover:text-[#dfbf79]"
            >
              Discover our expertise
              <ArrowDown
                size={15}
                className="text-[#dfbf79] transition-transform group-hover:translate-y-1"
              />
            </a>

          </div>

        </div>

        <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-[#dfbf79]/70 to-transparent" />

      </section>


      {/* =====================================================
          INTRODUCTION — OUR APPROACH
      ====================================================== */}

      <section className="relative overflow-hidden bg-[#fbfaf7] px-6 py-24 md:py-32">

        <div className="pointer-events-none absolute -right-40 top-0 h-[500px] w-[500px] rounded-full border border-[#b38b3d]/10" />

        <div className="relative mx-auto grid max-w-7xl gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:items-end lg:gap-24">

          <div>
            <div className="mb-6 flex items-center gap-3">
              <span className="h-px w-10 bg-[#b38b3d]" />
              <span className="text-[9px] font-bold uppercase tracking-[0.28em] text-[#cfa216]">
                Our treatments
              </span>
            </div>

            <h2 className="text-[clamp(2.8rem,5vw,5rem)] font-light leading-[1.08] tracking-[-0.06em] text-[#102b50]">
              A considered
              <span className="block  italic text-[#b38b3d]">
                approach to care.
              </span>
            </h2>
          </div>

          <div className="max-w-[610px] lg:pb-2">
            <p className="text-sm leading-[2.1] text-[#687587]">
              Dental care is not one-size-fits-all. Different needs call
              for different approaches, and the right treatment begins
              with understanding your oral health.
            </p>

            <p className="mt-5 text-sm leading-[2.1] text-[#687587]">
              Explore our range of services to learn more about the
              treatments available at RD Dental Care. Our team can
              help you understand the next steps following a clinical
              assessment.
            </p>

            <div className="mt-8 flex items-center gap-3">
              <Sparkles size={16} className="text-[#b38b3d]" />
              <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#102b50]/65">
                Individual needs. Thoughtful treatment.
              </span>
            </div>
          </div>

        </div>
      </section>


      {/* =====================================================
          TREATMENT DIRECTORY — SERVICE COLLECTION
      ====================================================== */}

      <section
        id="treatments"
        className="relative overflow-hidden bg-[#f1eee7] px-6 py-24 md:py-32"
      >

        <div className="pointer-events-none absolute -left-48 top-32 h-[550px] w-[550px] rounded-full border border-[#b38b3d]/10" />

        <div className="relative mx-auto max-w-7xl">

          {/* Section heading */}

          <div className="mb-16 flex flex-col justify-between gap-8 border-b border-[#102b50]/10 pb-10 md:flex-row md:items-end">

            <div className="max-w-2xl">

              <div className="mb-6 flex items-center gap-3">
                <span className="h-px w-10 bg-[#b38b3d]" />
                <span className="text-[9px] font-bold uppercase tracking-[0.28em] text-[#cfa216]">
                  The treatment collection
                </span>
              </div>

              <h2 className="text-[clamp(2.8rem,5vw,5rem)] font-light leading-[1.08] tracking-[-0.06em] text-[#102b50]">
                Expertise for
                <span className="block  italic text-[#b38b3d]">
                  every smile.
                </span>
              </h2>

              <p className="mt-6 max-w-xl text-sm leading-[2] text-[#687587]">
                Explore our dental services and discover more about
                the treatment options available.
              </p>

            </div>

            <div className="flex items-center gap-5 md:pb-2">

              <div className="text-right">
                <p className=" text-5xl text-[#102b50]">
                  {String(services.length).padStart(2, "0")}
                </p>
                <p className="mt-2 text-[8px] font-bold uppercase tracking-[0.2em] text-[#7a8796]">
                  Treatment categories
                </p>
              </div>

              <div className="h-14 w-px bg-[#b38b3d]/40" />

              <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#b38b3d]/40 text-[#cfa216]">
                <Stethoscope size={20} strokeWidth={1.3} />
              </div>

            </div>

          </div>


          {/* Existing service cards */}

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

            {services.map((service, index) => (
              <div
                key={service.slug}
                className="group relative"
              >

                <div className="absolute -inset-[1px] bg-gradient-to-br from-[#b38b3d]/35 via-transparent to-[#102b50]/10 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                <div className="relative h-full">
                  <ServiceCard service={service} />
                </div>

              </div>
            ))}

          </div>

          {/* Bottom note */}

          <div className="mt-16 flex flex-col justify-between gap-5 border-t border-[#102b50]/10 pt-8 sm:flex-row sm:items-center">

            <p className="max-w-xl text-[11px] leading-7 text-[#687587]">
              The suitability of any dental treatment depends on an
              individual clinical assessment and your specific oral
              health requirements.
            </p>

            <Link
              href="/contact"
              className="group inline-flex shrink-0 items-center gap-4 text-[9px] font-bold uppercase tracking-[0.2em] text-[#cfa216]"
            >
              Discuss your needs
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#b38b3d]/40 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:bg-[#102b50] group-hover:text-white">
                <ArrowUpRight size={15} />
              </span>
            </Link>

          </div>

        </div>

      </section>


      {/* =====================================================
          CLOSING EDITORIAL STATEMENT
      ====================================================== */}

      <section className="relative overflow-hidden bg-[#102b50] px-6 py-24 md:py-32">

        <div className="pointer-events-none absolute -right-40 -top-40 h-[550px] w-[550px] rounded-full border border-white/[0.06]" />

        <div className="pointer-events-none absolute -right-20 -top-20 h-[350px] w-[350px] rounded-full border border-[#dfbf79]/10" />

        <div className="relative mx-auto max-w-[1100px] text-center">

          <div className="mb-8 flex items-center justify-center gap-4">
            <span className="h-px w-10 bg-[#dfbf79]" />
            <span className="text-[9px] font-bold uppercase tracking-[0.28em] text-[#dfbf79]">
              Your smile, our commitment
            </span>
            <span className="h-px w-10 bg-[#dfbf79]" />
          </div>

          <h2 className="text-[clamp(2.8rem,6vw,6rem)] font-light leading-[1.08] tracking-[-0.06em] text-white">
            Thoughtful care.
            <br />
            <span className=" italic text-[#dfbf79]">
              A more confident smile.
            </span>
          </h2>

          <p className="mx-auto mt-8 max-w-xl text-sm leading-[2] text-white/55">
            Have questions about a treatment? Speak with our team
            to understand your options and the next steps.
          </p>

          <Link
            href="/contact"
            className="group mt-10 inline-flex min-h-[58px] items-center gap-5 bg-[#c5a15c] px-8 py-5 text-[9px] font-bold uppercase tracking-[0.2em] text-[#071a32] transition-all duration-500 hover:bg-[#e5cc91]"
          >
            Book an appointment
            <ArrowUpRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Link>

        </div>

      </section>


      {/* =====================================================
          EXISTING SITE CTA
      ====================================================== */}

      {/* <CTA /> */}

    </main>
  );
}
