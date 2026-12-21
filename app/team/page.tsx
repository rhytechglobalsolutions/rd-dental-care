
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Heart,
  Sparkles,
  Stethoscope,
  GraduationCap,
  BadgeCheck,
} from "lucide-react";

import { doctors } from "@/lib/site";
import CTA from "@/components/CTA";

export const metadata: Metadata = {
  title: "Our Dental Specialists & Doctors | RD Dental Care Chennai",
  description:
    "Meet the dental doctors and specialists at RD Dental Care, Chennai. Explore their qualifications, clinical expertise, professional achievements and individual profiles.",
  alternates: {
    canonical: "https://www.rddentalcare.com/team",
  },
  openGraph: {
    title: "Meet Our Dental Doctors | RD Dental Care Chennai",
    description:
      "Discover the dental professionals, specialist expertise and clinical team associated with RD Dental Care in Chennai.",
    url: "https://www.rddentalcare.com/team",
    type: "website",
  },
};

function getInitials(name: string) {
  return name
    .replace(/^Dr\.?\s*/i, "")
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0))
    .join("")
    .toUpperCase();
}

function getDoctorSlug(name: string) {
  return name
    .toLowerCase()
    .replace(/^dr\.?\s*/, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export default function Team() {
  return (
    <main className="overflow-hidden bg-[#fbfaf7] text-[#102b50]">

      {/* HERO */}
      <section className="relative flex min-h-[690px] items-end overflow-hidden bg-[#071a32] md:min-h-[790px]">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_78%_30%,rgba(183,145,77,0.17),transparent_42%)]" />

        <div className="absolute -right-36 top-12 h-[600px] w-[600px] rounded-full border border-white/[0.07]" />
        <div className="absolute -right-16 top-32 h-[440px] w-[440px] rounded-full border border-[#d7b56d]/15" />
        <div className="absolute right-24 top-52 h-[260px] w-[260px] rounded-full border border-white/[0.06]" />

        <div className="absolute inset-0 bg-gradient-to-r from-[#071a32] via-[#071a32]/95 to-[#071a32]/55" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#071a32] via-transparent to-transparent" />

        <div className="relative mx-auto w-full max-w-[1440px] px-6 pb-24 pt-44 md:px-12 md:pb-32 lg:px-20">
          <div className="mb-10 flex items-center gap-4">
            <span className="h-px w-12 bg-[#d7b56d]" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.34em] text-[#dfbf79]">
              The people behind your care
            </span>
          </div>

          <div className="grid items-end gap-12 lg:grid-cols-[1fr_340px]">
            <div>
              <h1 className="max-w-5xl text-5xl font-medium leading-[1.04] tracking-[-0.06em] text-white sm:text-6xl md:text-7xl lg:text-[96px]">
                Exceptional care.
                <br />
                <span className="font-light italic text-[#dfbf79]">
                  Human at heart.
                </span>
              </h1>

              <p className="mt-9 max-w-2xl text-sm leading-8 text-white/60 md:text-base md:leading-9">
                Behind every confident smile is a team of professionals who
                listen, understand and care. Discover the qualifications,
                clinical expertise and professional achievements of the
                dental team associated with RD Dental Care.
              </p>

              <div className="mt-11 flex flex-wrap gap-4">
                <Link
                  href="#our-clinicians"
                  className="group inline-flex items-center gap-5 bg-[#d7b56d] px-7 py-4 text-[10px] font-bold uppercase tracking-[0.18em] text-[#102b50] transition duration-300 hover:bg-white"
                >
                  Meet our clinicians
                  <ArrowUpRight
                    size={16}
                    className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </Link>

                <Link
                  href="/contact"
                  className="inline-flex items-center gap-3 border border-white/25 px-7 py-4 text-[10px] font-bold uppercase tracking-[0.18em] text-white transition hover:border-[#d7b56d] hover:text-[#dfbf79]"
                >
                  Arrange a visit
                </Link>
              </div>
            </div>

            {/* EDITORIAL SIDE PANEL */}
            <div className="hidden border-l border-white/15 pb-2 pl-9 lg:block">
              <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#dfbf79]">
                Our philosophy
              </span>

              <p className="mt-6 text-2xl font-light leading-[1.5] text-white/90">
                Dentistry is not just about teeth.
                <span className="text-[#dfbf79]"> It is about people.</span>
              </p>

              <div className="mt-9 flex items-center gap-3 text-white/45">
                <Heart size={15} className="text-[#dfbf79]" />
                <span className="text-[9px] uppercase tracking-[0.2em]">
                  Care with empathy
                </span>
              </div>
            </div>
          </div>

          {/* BOTTOM INFORMATION STRIP */}
          <div className="mt-24 grid grid-cols-2 border-t border-white/15 pt-7 md:grid-cols-3">
            <div className="pr-5">
              <p className="text-[10px] uppercase tracking-[0.22em] text-white/40">
                Our focus
              </p>
              <p className="mt-3 text-sm font-medium text-white">
                Patient-centred care
              </p>
            </div>

            <div className="border-l border-white/15 px-5">
              <p className="text-[10px] uppercase tracking-[0.22em] text-white/40">
                Our approach
              </p>
              <p className="mt-3 text-sm font-medium text-white">
                Thoughtful dentistry
              </p>
            </div>

            <div className="hidden border-l border-white/15 pl-5 md:block">
              <p className="text-[10px] uppercase tracking-[0.22em] text-white/40">
                Our priority
              </p>
              <p className="mt-3 text-sm font-medium text-white">
                Your individual needs
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="mx-auto max-w-[1440px] px-6 py-18 md:px-12 md:py-32 lg:px-20">
        <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-28">
          <div>
            <span className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.3em] text-[#a47d38]">
              <span className="h-px w-9 bg-[#d7b56d]" />
              A team built around care
            </span>

            <h2 className="mt-7 text-4xl font-medium leading-[1.13] tracking-[-0.05em] md:text-5xl">
              Knowledge with a
              <span className="font-light italic text-[#a47d38]">
                {" "}human touch.
              </span>
            </h2>
          </div>

          <div className="lg:pt-8">
            <p className="text-base leading-9 text-[#102b50]/65">
              Choosing a dental professional is an important part of your
              healthcare journey. We believe that good dentistry begins with
              understanding the person behind the smile.
            </p>

            <p className="mt-6 text-sm leading-8 text-[#102b50]/55">
              Explore the professional qualifications, clinical interests,
              areas of expertise and achievements of our clinicians. Each
              profile offers an introduction to the professional background
              and services associated with the respective doctor.
            </p>
          </div>
        </div>
      </section>

      {/* CLINICIAN SECTION */}
      <section
        id="our-clinicians"
        className="relative bg-[#f1eee7] py-18 md:py-32"
      >
        <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-20">

          {/* SECTION HEADER */}
          <div className="flex flex-col justify-between gap-8 border-b border-[#102b50]/15 pb-12 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.3em] text-[#a47d38]">
                <span className="h-px w-9 bg-[#d7b56d]" />
                The clinical team
              </span>

              <h2 className="mt-6 text-4xl font-medium leading-tight tracking-[-0.05em] md:text-6xl">
                Meet the people
                <br />
                <span className="font-light italic text-[#a47d38]">
                  behind the expertise.
                </span>
              </h2>

              <p className="mt-6 max-w-xl text-sm leading-8 text-[#102b50]/55">
                Discover the qualifications, specialisations and professional
                experience of our dental clinicians.
              </p>
            </div>

            <div className="flex items-center gap-4 pb-1">
              <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#b38b3d]/40 text-[#a47d38]">
                <Stethoscope size={20} />
              </div>

              <div>
                <p className="text-2xl font-medium tabular-nums">
                  {String(doctors.length).padStart(2, "0")}
                </p>
                <p className="mt-1 text-[9px] uppercase tracking-[0.2em] text-[#102b50]/50">
                  Listed professionals
                </p>
              </div>
            </div>
          </div>

          {/* DOCTOR CARDS */}
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {doctors.map((doctor, index) => {
              const doctorSlug = getDoctorSlug(doctor.name);

              return (
                <article
                  key={doctor.name}
                  className="group relative flex flex-col overflow-hidden border border-[#102b50]/10 bg-[#fbfaf7] transition-all duration-500 hover:-translate-y-2 hover:border-[#b38b3d]/60 hover:shadow-[0_24px_65px_rgba(16,43,80,0.09)]"
                >
                  {/* DOCTOR PHOTOGRAPH */}
                  <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden bg-[#e9e4d9]">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(183,145,77,0.18),transparent_65%)]" />

                    {doctor.image ? (
                      <Image
                        src={doctor.image}
                        alt={`${doctor.name} - Dental professional at RD Dental Care`}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                      />
                    ) : (
                      <div className="relative z-[1] flex h-32 w-32 items-center justify-center rounded-full border border-[#b38b3d]/40 bg-[#fbfaf7]/80 text-4xl font-light tracking-widest text-[#a47d38] shadow-[0_10px_40px_rgba(16,43,80,0.06)] transition duration-500 group-hover:scale-105 md:h-36 md:w-36">
                        {getInitials(doctor.name)}
                      </div>
                    )}

                    <div className="pointer-events-none absolute inset-5 z-[2] border border-[#102b50]/10 transition-all duration-500 group-hover:inset-3 group-hover:border-[#b38b3d]/50" />

                    <div className="absolute left-8 top-8 z-[3] text-[9px] font-bold tracking-[0.2em] text-[#102b50]/70">
                      RD DENTAL CARE
                    </div>

                    <span className="absolute bottom-8 right-8 z-[3] text-[10px] tracking-[0.2em] text-[#a47d38]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  {/* CARD INFORMATION */}
                  <div className="flex flex-1 flex-col p-7 md:p-9">
                    <div className="flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.23em] text-[#a47d38]">
                      <span className="h-px w-6 bg-[#d7b56d]" />
                      Clinical professional
                    </div>

                    <h3 className="mt-5 text-2xl font-semibold leading-tight tracking-[-0.04em] text-[#102b50] md:text-[27px]">
                      {doctor.name}
                    </h3>

                    <p className="mt-3 text-xs font-semibold leading-6 text-[#a47d38]">
                      {doctor.credentials}
                    </p>

                    <div className="my-6 h-px w-full bg-[#102b50]/10" />

                    {/* PROFESSIONAL ROLE */}
                    <div className="flex items-start gap-3">
                      <Award
                        size={17}
                        className="mt-0.5 shrink-0 text-[#b38b3d]"
                      />
                      <p className="text-xs font-semibold leading-6 text-[#344c6a]">
                        {doctor.role}
                      </p>
                    </div>

                    {/* BIOGRAPHY */}
                    <p className="mt-5 text-sm leading-7 text-[#738093]">
                      {doctor.bio}
                    </p>

                    {/* CLINICAL EXPERTISE */}
                    {/* {doctor.expertise?.length > 0 && (
                      <div className="mt-7">
                        <p className="flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.2em] text-[#a47d38]">
                          <Stethoscope size={14} />
                          Clinical expertise
                        </p>

                        <div className="mt-4 flex flex-wrap gap-2">
                          {doctor.expertise.slice(0, 4).map((item) => (
                            <span
                              key={item}
                              className="border border-[#102b50]/10 bg-white px-3 py-2 text-[10px] leading-4 text-[#344c6a]"
                            >
                              {item}
                            </span>
                          ))}
                        </div>

                        {doctor.expertise.length > 4 && (
                          <p className="mt-3 text-[10px] text-[#a47d38]">
                            +{doctor.expertise.length - 4} more areas of expertise
                          </p>
                        )}
                      </div>
                    )} */}

                    {/* ACHIEVEMENTS */}
                    {/* {doctor.achievements?.length > 0 && (
                      <div className="mt-7 border-t border-[#102b50]/10 pt-6">
                        <p className="flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.2em] text-[#a47d38]">
                          <Sparkles size={14} />
                          Awards & achievements
                        </p>

                        <ul className="mt-4 space-y-3">
                          {doctor.achievements.slice(0, 3).map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2 text-xs leading-6 text-[#738093]"
                            >
                              <BadgeCheck
                                size={14}
                                className="mt-1 shrink-0 text-[#b38b3d]"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>

                        {doctor.achievements.length > 3 && (
                          <p className="mt-3 text-[10px] text-[#a47d38]">
                            +{doctor.achievements.length - 3} more achievements
                          </p>
                        )}
                      </div>
                    )} */}

                    {/* REGISTRATION */}
                    {/* {doctor.registration && (
                      <div className="mt-6 border-t border-[#102b50]/10 pt-5">
                        <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#102b50]/45">
                          Professional registration
                        </p>
                        <p className="mt-2 text-xs font-medium text-[#344c6a]">
                          {doctor.registration}
                        </p>
                      </div>
                    )} */}

                    {/* PROFILE LINK */}
                    <div className="mt-auto flex items-center justify-between border-t border-[#102b50]/10 pt-6 mt-8">
                      <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#102b50]/45">
                        RD Dental Care
                      </span>

                      <Link
                        href={`/doctors/${doctorSlug}`}
                        aria-label={`View professional profile of ${doctor.name}`}
                        className="group/profile inline-flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.16em] text-[#a47d38] transition-colors hover:text-[#102b50]"
                      >
                        View Profile

                        <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#b38b3d]/40 transition-all duration-300 group-hover/profile:border-[#102b50] group-hover/profile:bg-[#102b50] group-hover/profile:text-white">
                          <ArrowUpRight size={16} />
                        </span>
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {doctors.length === 0 && (
            <div className="border border-[#102b50]/10 bg-[#fbfaf7] px-6 py-16 text-center">
              <p className="text-sm text-[#102b50]/60">
                Clinician information will be updated here.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* CARE PHILOSOPHY */}
      <section className="relative overflow-hidden bg-[#102b50] py-18 text-white">
        <div className="absolute -left-40 -top-40 h-[500px] w-[500px] rounded-full border border-white/[0.06]" />
        <div className="absolute -left-20 -top-20 h-[340px] w-[340px] rounded-full border border-[#d7b56d]/15" />

        <div className="relative mx-auto grid max-w-[1440px] gap-14 px-6 md:px-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-28 lg:px-20">
          <div>
            <span className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.3em] text-[#dfbf79]">
              <span className="h-px w-9 bg-[#d7b56d]" />
              What guides us
            </span>

            <h2 className="mt-7 text-4xl font-medium leading-[1.13] tracking-[-0.05em] md:text-6xl">
              The difference is
              <br />
              <span className="font-light italic text-[#dfbf79]">
                in the way we care.
              </span>
            </h2>
          </div>

          <div className="grid gap-9 sm:grid-cols-2">
            <div className="border-t border-white/20 pt-7">
              <Heart className="text-[#dfbf79]" size={24} />
              <h3 className="mt-6 text-xl font-semibold">Empathy first</h3>
              <p className="mt-4 text-sm leading-7 text-white/55">
                Listening to your concerns and understanding your expectations
                are important parts of the dental care experience.
              </p>
            </div>

            <div className="border-t border-white/20 pt-7">
              <Sparkles className="text-[#dfbf79]" size={24} />
              <h3 className="mt-6 text-xl font-semibold">
                Individual attention
              </h3>
              <p className="mt-4 text-sm leading-7 text-white/55">
                Your dental condition, preferences and treatment requirements
                deserve individual consideration.
              </p>
            </div>

            <div className="border-t border-white/20 pt-7">
              <Stethoscope className="text-[#dfbf79]" size={24} />
              <h3 className="mt-6 text-xl font-semibold">
                Clinical understanding
              </h3>
              <p className="mt-4 text-sm leading-7 text-white/55">
                A clear diagnosis and informed discussion help you understand
                the treatment options available.
              </p>
            </div>

            <div className="border-t border-white/20 pt-7">
              <Award className="text-[#dfbf79]" size={24} />
              <h3 className="mt-6 text-xl font-semibold">
                Responsible care
              </h3>
              <p className="mt-4 text-sm leading-7 text-white/55">
                Treatment recommendations should be based on your clinical
                needs, suitability and oral health.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative overflow-hidden bg-[#f1eee7] px-6 py-18 md:px-12 md:py-32">
        <div className="mx-auto max-w-[1100px] text-center">
          <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#a47d38]">
            Begin your care journey
          </span>

          <h2 className="mx-auto mt-7 max-w-4xl text-4xl font-medium leading-[1.12] tracking-[-0.05em] md:text-6xl">
            The right conversation can be the beginning of a healthier smile.
          </h2>

          <p className="mx-auto mt-7 max-w-2xl text-sm leading-8 text-[#102b50]/60">
            Have a dental concern or looking for a consultation? Connect with
            the RD Dental Care team to discuss your needs and arrange your
            visit.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-5 bg-[#102b50] px-8 py-5 text-[10px] font-bold uppercase tracking-[0.18em] text-white transition hover:bg-[#b38b3d]"
            >
              Book an appointment
              <ArrowUpRight
                size={16}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>

            <Link
              href="/services"
              className="inline-flex items-center gap-4 border border-[#102b50]/20 px-8 py-5 text-[10px] font-bold uppercase tracking-[0.18em] transition hover:border-[#b38b3d] hover:text-[#a47d38]"
            >
              Explore treatments
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      <CTA />
    </main>
  );
}
