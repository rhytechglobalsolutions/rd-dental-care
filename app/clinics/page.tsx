import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  MapPin,
  Phone,
  Mail,
  Navigation,
  Clock3,
  Building2,
  Sparkles,
} from "lucide-react";

import { clinics } from "@/lib/site";
import CTA from "@/components/CTA";

export const metadata: Metadata = {
  title: "Our Dental Clinics in Chennai | RD Dental Care",
  description:
    "Explore RD Dental Care and GV Dental Care clinic locations in Kodambakkam, Perambur, Rangarajapuram and Guindy, Chennai. Find branch addresses and contact details.",
  alternates: {
    canonical: "https://www.prodentist.in/clinics/",
  },
  openGraph: {
    title: "Find Your Nearest Dental Clinic | RD Dental Care Chennai",
    description:
      "Discover our dental clinic locations across Chennai. Find addresses, contact details and directions to your preferred RD Dental Care or GV Dental Care branch.",
    url: "https://www.prodentist.in/clinics/",
    type: "website",
  },
};

function getMapUrl(address: string) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
}

function getPhoneUrl(phone: string) {
  return `tel:${phone.replace(/\D/g, "")}`;
}

export default function Clinics() {
  return (
    <main className="overflow-hidden bg-[#fbfaf7] text-[#102b50]">
      {/* HERO */}
      <section className="relative flex min-h-[680px] items-end overflow-hidden bg-[#071a32] md:min-h-[790px]">
        {/* Cinematic background */}
        <div
          className="absolute inset-0 scale-[1.04] bg-cover bg-center opacity-35"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=85&w=2200&auto=format&fit=crop')",
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#071a32] via-[#071a32]/90 to-[#071a32]/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#071a32] via-transparent to-[#071a32]/25" />

        {/* Decorative elements */}
        <div className="pointer-events-none absolute -right-36 top-12 h-[600px] w-[600px] rounded-full border border-white/[0.09]" />
        <div className="pointer-events-none absolute -right-12 top-36 h-[420px] w-[420px] rounded-full border border-[#d7b56d]/20" />

        <div className="relative mx-auto w-full max-w-[1440px] px-6 pb-20 pt-44 md:px-12 md:pb-28 lg:px-20">
          <div className="mb-9 flex items-center gap-4">
            <span className="h-px w-12 bg-[#d7b56d]" />
            <span className="text-[10px] font-bold uppercase tracking-[0.32em] text-[#dfbf79]">
              RD Dental Care · Our locations
            </span>
          </div>

          <div className="grid items-end gap-12 lg:grid-cols-[1fr_300px]">
            <div>
              <h1 className="max-w-5xl text-5xl font-medium leading-[1.04] tracking-[-0.06em] text-white sm:text-6xl md:text-7xl lg:text-[94px]">
                Exceptional care,
                <br />
                <span className="font-light italic text-[#dfbf79]">
                  within your reach.
                </span>
              </h1>

              <p className="mt-9 max-w-2xl text-sm leading-8 text-white/65 md:text-base md:leading-9">
                Wherever you are in Chennai, finding the right place for your
                dental care should feel simple. Explore our RD Dental Care and
                GV Dental Care locations and choose the clinic that works best
                for you.
              </p>

              <div className="mt-11 flex flex-wrap gap-4">
                <Link
                  href="#clinic-locations"
                  className="group inline-flex items-center gap-5 bg-[#d7b56d] px-7 py-4 text-[10px] font-bold uppercase tracking-[0.17em] text-[#102b50] transition duration-300 hover:bg-white"
                >
                  Explore our clinics
                  <ArrowUpRight
                    size={16}
                    className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </Link>

                <Link
                  href="/contact"
                  className="inline-flex items-center gap-3 border border-white/30 px-7 py-4 text-[10px] font-bold uppercase tracking-[0.17em] text-white transition hover:border-[#d7b56d] hover:text-[#dfbf79]"
                >
                  Contact our team
                </Link>
              </div>
            </div>

            <div className="hidden border-l border-white/20 pb-2 pl-8 lg:block">
              <MapPin size={23} className="text-[#dfbf79]" />

              <p className="mt-6 text-4xl font-light text-white">
                Chennai
              </p>

              <p className="mt-3 text-xs leading-7 text-white/55">
                Multiple clinic locations across the city, making it easier
                to find your preferred dental care destination.
              </p>
            </div>
          </div>

          <div className="mt-20 grid grid-cols-2 border-t border-white/20 pt-7 md:grid-cols-3">
            <div>
              <p className="text-3xl font-light text-[#dfbf79]">
                {String(clinics.length).padStart(2, "0")}
              </p>
              <p className="mt-2 text-[9px] font-semibold uppercase tracking-[0.2em] text-white/50">
                Clinic locations
              </p>
            </div>

            <div className="border-l border-white/20 pl-6">
              <p className="text-lg font-medium text-white">RD & GV</p>
              <p className="mt-2 text-[9px] font-semibold uppercase tracking-[0.2em] text-white/50">
                Dental Care
              </p>
            </div>

            <div className="hidden border-l border-white/20 pl-6 md:block">
              <p className="text-lg font-medium text-white">Your choice</p>
              <p className="mt-2 text-[9px] font-semibold uppercase tracking-[0.2em] text-white/50">
                Find your preferred branch
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="mx-auto max-w-[1440px] px-6 py-18 md:px-12 md:py-32 lg:px-20">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-28">
          <div>
            <div className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.3em] text-[#a47d38]">
              <span className="h-px w-9 bg-[#d7b56d]" />
              Care across Chennai
            </div>

            <h2 className="mt-7 text-4xl font-medium leading-[1.12] tracking-[-0.05em] md:text-5xl">
              Your dental care,
              <br />
              <span className="font-light italic text-[#a47d38]">
                closer to home.
              </span>
            </h2>
          </div>

          <div className="lg:pt-8">
            <p className="text-base leading-9 text-[#102b50]/65">
              RD Dental Care and GV Dental Care serve patients through
              multiple clinic locations in Chennai. Each location offers a
              convenient starting point for discussing your dental concerns
              and exploring suitable treatment options.
            </p>

            <p className="mt-6 text-sm leading-8 text-[#102b50]/55">
              Explore the branch details below to find the address, contact
              information and directions. For appointment availability,
              please contact your preferred clinic directly.
            </p>
          </div>
        </div>
      </section>

      {/* LOCATION DIRECTORY */}
      <section
        id="clinic-locations"
        className="bg-[#f1eee7] py-18 md:py-32"
      >
        <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-20">
          <div className="flex flex-col justify-between gap-8 border-b border-[#102b50]/15 pb-12 md:flex-row md:items-end">
            <div>
              <div className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.3em] text-[#a47d38]">
                <span className="h-px w-9 bg-[#d7b56d]" />
                Find your clinic
              </div>

              <h2 className="mt-6 text-4xl font-medium leading-tight tracking-[-0.05em] md:text-6xl">
                Four locations.
                <br />
                <span className="font-light italic text-[#a47d38]">
                  One commitment to care.
                </span>
              </h2>

              <p className="mt-6 max-w-xl text-sm leading-8 text-[#102b50]/55">
                Select your preferred clinic to view its address and contact
                the branch directly.
              </p>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#b38b3d]/40 text-[#a47d38]">
                <Building2 size={20} />
              </div>
              <div>
                <p className="text-2xl font-medium tabular-nums">
                  {String(clinics.length).padStart(2, "0")}
                </p>
                <p className="mt-1 text-[9px] font-bold uppercase tracking-[0.2em] text-[#102b50]/50">
                  Chennai branches
                </p>
              </div>
            </div>
          </div>

          {/* CLINIC CARDS */}
          <div className="mt-14 grid gap-6 lg:grid-cols-2">
            {clinics.map((clinic, index) => {
              const primaryPhone = clinic.phones?.[0];

              return (
                <article
                  key={clinic.branch}
                  className="group relative flex flex-col overflow-hidden border border-[#102b50]/10 bg-[#fbfaf7] transition-all duration-500 hover:-translate-y-1 hover:border-[#b38b3d]/60 hover:shadow-[0_25px_65px_rgba(16,43,80,0.08)]"
                >
                  {/* Card top */}
                  <div className="relative overflow-hidden bg-[#102b50] px-8 py-9 text-white md:px-10 md:py-11">
                    <div className="absolute -right-12 -top-20 h-64 w-64 rounded-full border border-white/[0.08] transition-transform duration-700 group-hover:scale-110" />
                    <div className="absolute -right-2 top-0 h-44 w-44 rounded-full border border-[#d7b56d]/20" />

                    <div className="relative flex items-start justify-between gap-5">
                      <div>
                        <div className="flex items-center gap-3">
                          <span className="h-px w-7 bg-[#d7b56d]" />
                          <span className="text-[9px] font-bold uppercase tracking-[0.25em] text-[#dfbf79]">
                            Chennai · Location {String(index + 1).padStart(2, "0")}
                          </span>
                        </div>

                        <h3 className="mt-7 max-w-sm text-3xl font-medium tracking-[-0.045em] md:text-4xl">
                          {clinic.branch}
                        </h3>

                        <p className="mt-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/55">
                          {clinic.name}
                        </p>
                      </div>

                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#d7b56d]/40 text-[#dfbf79] transition duration-500 group-hover:bg-[#d7b56d] group-hover:text-[#102b50]">
                        <MapPin size={20} />
                      </div>
                    </div>

                    <div className="relative mt-10 flex items-center justify-between border-t border-white/15 pt-5">
                      <span className="text-[9px] uppercase tracking-[0.2em] text-white/45">
                        RD Dental Care · Chennai
                      </span>
                      <span className="text-xs tracking-[0.2em] text-[#dfbf79]">
                        0{index + 1}
                      </span>
                    </div>
                  </div>

                  {/* Card body */}
                  <div className="flex flex-1 flex-col p-8 md:p-10">
                    <div className="flex items-center gap-3 text-[9px] font-bold uppercase tracking-[0.23em] text-[#a47d38]">
                      <span className="h-px w-6 bg-[#d7b56d]" />
                      Visit this location
                    </div>

                    {/* Address */}
                    <div className="mt-7 flex items-start gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#f1eee7] text-[#a47d38]">
                        <MapPin size={17} />
                      </div>

                      <div className="min-w-0">
                        <p className="text-[9px] font-bold uppercase tracking-[0.17em] text-[#102b50]/45">
                          Clinic address
                        </p>
                        <p className="mt-2 text-sm leading-7 text-[#102b50]/75">
                          {clinic.address}
                        </p>
                      </div>
                    </div>

                    <div className="my-7 h-px bg-[#102b50]/10" />

                    {/* Contact details */}
                    <div className="grid gap-6 sm:grid-cols-2">
                      <div className="flex items-start gap-3">
                        <Phone
                          size={17}
                          className="mt-1 shrink-0 text-[#b38b3d]"
                        />
                        <div className="min-w-0">
                          <p className="text-[9px] font-bold uppercase tracking-[0.17em] text-[#102b50]/45">
                            Call the clinic
                          </p>

                          <div className="mt-2 space-y-2">
                            {clinic.phones?.map((phone) => (
                              <a
                                key={phone}
                                href={getPhoneUrl(phone)}
                                className="block break-words text-xs font-semibold text-[#102b50] transition hover:text-[#a47d38]"
                              >
                                {phone}
                              </a>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <Mail
                          size={17}
                          className="mt-1 shrink-0 text-[#b38b3d]"
                        />
                        <div className="min-w-0">
                          <p className="text-[9px] font-bold uppercase tracking-[0.17em] text-[#102b50]/45">
                            Email enquiries
                          </p>
                          <a
                            href={`mailto:${clinic.email}`}
                            className="mt-2 block break-all text-xs font-semibold leading-6 text-[#102b50] transition hover:text-[#a47d38]"
                          >
                            {clinic.email}
                          </a>
                        </div>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="mt-auto flex flex-wrap gap-3 border-t border-[#102b50]/10 pt-8 mt-9">
                      <a
                        href={getMapUrl(clinic.address)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/direction inline-flex flex-1 items-center justify-center gap-3 bg-[#102b50] px-5 py-4 text-[9px] font-bold uppercase tracking-[0.16em] text-white transition hover:bg-[#b38b3d]"
                      >
                        <Navigation size={14} />
                        Get directions
                        <ArrowUpRight
                          size={14}
                          className="transition-transform group-hover/direction:translate-x-0.5 group-hover/direction:-translate-y-0.5"
                        />
                      </a>

                      {primaryPhone && (
                        <a
                          href={getPhoneUrl(primaryPhone)}
                          className="inline-flex flex-1 items-center justify-center gap-3 border border-[#102b50]/20 px-5 py-4 text-[9px] font-bold uppercase tracking-[0.16em] text-[#102b50] transition hover:border-[#b38b3d] hover:text-[#a47d38]"
                        >
                          <Phone size={14} />
                          Call branch
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* VISIT INFORMATION */}
      <section className="mx-auto max-w-[1440px] px-6 py-18 md:px-12 md:py-32 lg:px-20">
        <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:items-center">
          <div>
            <div className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.3em] text-[#a47d38]">
              <span className="h-px w-9 bg-[#d7b56d]" />
              Planning your visit
            </div>

            <h2 className="mt-7 text-4xl font-medium leading-[1.13] tracking-[-0.05em] md:text-5xl">
              A smoother visit
              <br />
              <span className="font-light italic text-[#a47d38]">
                starts before you arrive.
              </span>
            </h2>

            <p className="mt-6 max-w-lg text-sm leading-8 text-[#102b50]/60">
              A little preparation can make your clinic visit easier. Contact
              your chosen branch before travelling to confirm appointment
              availability and any information you may need.
            </p>

            <Link
              href="/contact"
              className="group mt-9 inline-flex items-center gap-4 border-b border-[#b38b3d] pb-3 text-[10px] font-bold uppercase tracking-[0.17em] text-[#102b50] transition hover:text-[#a47d38]"
            >
              Contact our team
              <ArrowRight
                size={15}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
          </div>

          <div className="border border-[#102b50]/10 bg-[#f1eee7] p-8 md:p-11">
            <div className="flex items-center gap-4 border-b border-[#102b50]/10 pb-7">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#102b50] text-[#dfbf79]">
                <Clock3 size={20} />
              </div>

              <div>
                <h3 className="text-lg font-semibold">Before your appointment</h3>
                <p className="mt-1 text-xs text-[#102b50]/50">
                  A few simple things to remember
                </p>
              </div>
            </div>

            <div className="space-y-7 pt-8">
              <div className="flex gap-4">
                <span className="text-xs font-semibold text-[#a47d38]">01</span>
                <div>
                  <h4 className="text-sm font-semibold">Choose your location</h4>
                  <p className="mt-2 text-xs leading-6 text-[#102b50]/55">
                    Review the clinic addresses and select your preferred
                    branch.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <span className="text-xs font-semibold text-[#a47d38]">02</span>
                <div>
                  <h4 className="text-sm font-semibold">Confirm availability</h4>
                  <p className="mt-2 text-xs leading-6 text-[#102b50]/55">
                    Contact the branch directly to discuss appointment
                    availability.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <span className="text-xs font-semibold text-[#a47d38]">03</span>
                <div>
                  <h4 className="text-sm font-semibold">Plan your journey</h4>
                  <p className="mt-2 text-xs leading-6 text-[#102b50]/55">
                    Use the directions link to navigate to your chosen clinic.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative overflow-hidden bg-[#102b50] px-6 py-18 text-white md:px-12 md:py-32">
        <div className="absolute -right-32 -top-32 h-[500px] w-[500px] rounded-full border border-white/[0.07]" />
        <div className="absolute -right-12 -top-12 h-[330px] w-[330px] rounded-full border border-[#d7b56d]/15" />

        <div className="relative mx-auto max-w-[1100px] text-center">
          <div className="flex items-center justify-center gap-3 text-[10px] font-bold uppercase tracking-[0.3em] text-[#dfbf79]">
            <Sparkles size={14} />
            Your smile deserves thoughtful care
          </div>

          <h2 className="mx-auto mt-7 max-w-4xl text-4xl font-medium leading-[1.12] tracking-[-0.05em] md:text-6xl">
            Your preferred clinic is just a conversation away.
          </h2>

          <p className="mx-auto mt-7 max-w-2xl text-sm leading-8 text-white/60">
            Have a dental concern or looking to arrange a visit? Get in touch
            with our team and take the next step towards understanding your
            dental care options.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-5 bg-[#d7b56d] px-8 py-5 text-[10px] font-bold uppercase tracking-[0.17em] text-[#102b50] transition hover:bg-white"
            >
              Arrange an appointment
              <ArrowUpRight
                size={16}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>

            <Link
              href="/services"
              className="inline-flex items-center gap-4 border border-white/25 px-8 py-5 text-[10px] font-bold uppercase tracking-[0.17em] text-white transition hover:border-[#d7b56d] hover:text-[#dfbf79]"
            >
              Explore treatments
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      
    </main>
  );
}