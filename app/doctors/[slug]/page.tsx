
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  Award,
  CalendarDays,
  CheckCircle2,
  GraduationCap,
  Stethoscope,
  BadgeCheck,
  Sparkles,
} from "lucide-react";

import { doctors } from "@/lib/site";

const SITE_URL = "https://www.rddentalcare.com";

function createSlug(name: string) {
  return name
    .toLowerCase()
    .replace(/^dr\.?\s*/, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function getDoctor(slug: string) {
  return doctors.find((doctor) => createSlug(doctor.name) === slug);
}

function getInitials(name: string) {
  return name
    .replace(/^Dr\.?\s*/i, "")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

export function generateStaticParams() {
  return doctors.map((doctor) => ({
    slug: createSlug(doctor.name),
  }));
}

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const doctor = getDoctor(slug);

  if (!doctor) {
    return {
      title: "Doctor Not Found | RD Dental Care",
    };
  }

  const title = `${doctor.name} | ${doctor.role} | RD Dental Care`;
  const description = `${doctor.name} — ${doctor.credentials}. ${doctor.role} at RD Dental Care, Chennai. Explore professional qualifications, clinical expertise and achievements.`;

  return {
    title,
    description,
    alternates: {
      canonical: `${SITE_URL}/doctors/${slug}`,
    },
    openGraph: {
      title,
      description,
      url: `${SITE_URL}/doctors/${slug}`,
      siteName: "RD Dental Care",
      type: "profile",
      ...(doctor.image
        ? {
            images: [
              {
                url: `${SITE_URL}${doctor.image}`,
                alt: `${doctor.name} - RD Dental Care`,
              },
            ],
          }
        : {}),
    },
  };
}

export default async function DoctorProfilePage({
  params,
}: PageProps) {
  const { slug } = await params;
  const doctor = getDoctor(slug);

  if (!doctor) notFound();

  const profileUrl = `${SITE_URL}/doctors/${slug}`;
  const initials = getInitials(doctor.name);

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    name: `${doctor.name} - RD Dental Care`,
    url: profileUrl,
    mainEntity: {
      "@type": "Person",
      name: doctor.name,
      jobTitle: doctor.role,
      description: doctor.bio,
      hasCredential: doctor.credentials,
      ...(doctor.image
        ? { image: `${SITE_URL}${doctor.image}` }
        : {}),
      ...(doctor.expertise?.length
        ? { knowsAbout: doctor.expertise }
        : {}),
      ...(doctor.achievements?.length
        ? { award: doctor.achievements }
        : {}),
      ...(doctor.registration
        ? { identifier: doctor.registration }
        : {}),
      worksFor: {
        "@type": "Dentist",
        name: "RD Dental Care",
        url: SITE_URL,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Chennai",
          addressRegion: "Tamil Nadu",
          addressCountry: "IN",
        },
      },
    },
  };

  return (
    <main className="overflow-hidden bg-[#FBFAF7] text-[#102B50]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />

      {/* HERO */}
      <section className="relative isolate overflow-hidden bg-[#071A32] text-white">
        <div className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full border border-[#D7B56D]/15" />
        <div className="pointer-events-none absolute -right-20 -top-20 h-[360px] w-[360px] rounded-full border border-[#D7B56D]/10" />
        <div className="pointer-events-none absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-[#D7B56D]/50 to-transparent" />

        <div className="relative mx-auto max-w-7xl px-5 pb-20 pt-10 md:px-10 md:pb-28 md:pt-14 lg:px-0">
          <Link
            href="/team"
            className="inline-flex items-center gap-2 text-sm text-white/65 transition hover:text-[#D7B56D]"
          >
            <span aria-hidden="true">←</span>
            Back to Our Team
          </Link>

          <div className="mt-12 grid items-center gap-12 md:mt-20 md:grid-cols-[1fr_0.75fr] md:gap-20">
            <div className="max-w-3xl">
              <div className="mb-7 flex items-center gap-3">
                <span className="h-px w-10 bg-[#D7B56D]" />
                <span className="text-[10px] font-semibold uppercase tracking-[0.32em] text-[#D7B56D]">
                  Meet Our Dental Professionals
                </span>
              </div>

              <h1 className="font-[var(--font-manrope)] text-4xl font-semibold leading-[1.12] tracking-[-0.045em] md:text-6xl lg:text-7xl">
                {doctor.name}
              </h1>

              <p className="mt-6 text-lg font-medium text-[#D7B56D] md:text-xl">
                {doctor.role}
              </p>

              <p className="mt-5 max-w-2xl text-sm leading-8 text-white/65 md:text-base">
                Explore the professional qualifications, clinical expertise
                and background of {doctor.name} at RD Dental Care.
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-3 bg-[#D7B56D] px-7 py-4 text-xs font-bold uppercase tracking-[0.16em] text-[#071A32] transition hover:bg-white"
                >
                  Book an Appointment
                  <ArrowRight size={16} />
                </Link>

                <Link
                  href="/team"
                  className="inline-flex items-center gap-2 border border-white/20 px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-white transition hover:border-[#D7B56D] hover:text-[#D7B56D]"
                >
                  Explore Our Team
                </Link>
              </div>
            </div>

            {/* DOCTOR PHOTOGRAPH */}
            <div className="mx-auto w-full max-w-sm">
              <div className="relative aspect-[4/5] overflow-hidden border border-[#D7B56D]/30 bg-gradient-to-br from-[#18395F] via-[#102B50] to-[#071A32]">
                <div className="pointer-events-none absolute inset-5 z-10 border border-[#D7B56D]/30" />

                {doctor.image ? (
                  <Image
                    src={doctor.image}
                    alt={`${doctor.name} - ${doctor.role} at RD Dental Care`}
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, 400px"
                    className="object-cover object-top"
                  />
                ) : (
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-8xl font-light text-[#D7B56D] md:text-9xl">
                      {initials}
                    </span>
                    <span className="mt-5 text-[9px] uppercase tracking-[0.35em] text-white/45">
                      RD Dental Care
                    </span>
                  </div>
                )}

                <div className="absolute bottom-0 left-0 right-0 z-20 h-1 bg-gradient-to-r from-transparent via-[#D7B56D] to-transparent" />
              </div>

              <p className="mt-4 text-center text-[10px] uppercase tracking-[0.22em] text-white/45">
                Professional Profile
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PROFESSIONAL OVERVIEW */}
      <section className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-28 lg:px-0">
        <div className="grid gap-16 lg:grid-cols-[0.75fr_1.25fr] lg:gap-24">
          <aside>
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#B38B3D]">
              Professional Overview
            </span>

            <h2 className="mt-5 text-4xl font-normal leading-tight tracking-tight md:text-5xl">
              Expertise built on knowledge.
            </h2>

            <p className="mt-6 text-sm leading-8 text-[#102B50]/65">
              Learn more about the professional background and qualifications
              published by RD Dental Care.
            </p>

            <div className="mt-10 border-t border-[#102B50]/10">
              <div className="flex gap-4 border-b border-[#102B50]/10 py-6">
                <GraduationCap
                  className="mt-1 shrink-0 text-[#B38B3D]"
                  size={21}
                />
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#102B50]/45">
                    Qualifications
                  </p>
                  <p className="mt-2 text-sm font-semibold leading-7">
                    {doctor.credentials}
                  </p>
                </div>
              </div>

              <div className="flex gap-4 border-b border-[#102B50]/10 py-6">
                <Stethoscope
                  className="mt-1 shrink-0 text-[#B38B3D]"
                  size={21}
                />
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#102B50]/45">
                    Professional Role
                  </p>
                  <p className="mt-2 text-sm font-semibold leading-7">
                    {doctor.role}
                  </p>
                </div>
              </div>

              {doctor.registration && (
                <div className="flex gap-4 border-b border-[#102B50]/10 py-6">
                  <BadgeCheck
                    className="mt-1 shrink-0 text-[#B38B3D]"
                    size={21}
                  />
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#102B50]/45">
                      Professional Registration
                    </p>
                    <p className="mt-2 text-sm font-semibold leading-7">
                      {doctor.registration}
                    </p>
                  </div>
                </div>
              )}

              <div className="flex gap-4 py-6">
                <Award
                  className="mt-1 shrink-0 text-[#B38B3D]"
                  size={21}
                />
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#102B50]/45">
                    Organisation
                  </p>
                  <p className="mt-2 text-sm font-semibold">
                    RD Dental Care, Chennai
                  </p>
                </div>
              </div>
            </div>
          </aside>

          {/* BIOGRAPHY */}
          <article>
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#B38B3D]">
              About the Doctor
            </span>

            <h2 className="mt-5 text-4xl font-normal leading-tight tracking-tight md:text-5xl">
              Professional Background
            </h2>

            <div className="mt-8 h-px w-20 bg-[#B38B3D]" />

            <p className="mt-8 whitespace-pre-line text-base leading-9 text-[#102B50]/75">
              {doctor.bio}
            </p>

            {/* CLINICAL EXPERTISE */}
            {doctor.expertise?.length > 0 && (
              <section className="mt-16">
                <div className="flex items-center gap-3">
                  <Sparkles size={19} className="text-[#B38B3D]" />
                  <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#B38B3D]">
                    Areas of Clinical Expertise
                  </span>
                </div>

                <h3 className="mt-4 text-2xl font-semibold tracking-tight md:text-3xl">
                  Clinical Expertise
                </h3>

                <p className="mt-3 text-sm leading-7 text-[#102B50]/60">
                  Areas of practice and clinical interests listed in the
                  professional profile.
                </p>

                <div className="mt-7 grid gap-3 sm:grid-cols-2">
                  {doctor.expertise.map((item, index) => (
                    <div
                      key={`${item}-${index}`}
                      className="flex items-start gap-3 border border-[#102B50]/10 bg-white p-5 transition hover:border-[#B38B3D]/50"
                    >
                      <CheckCircle2
                        size={17}
                        className="mt-0.5 shrink-0 text-[#B38B3D]"
                      />
                      <span className="text-sm font-medium leading-6 text-[#102B50]/80">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* AWARDS AND ACHIEVEMENTS */}
            {doctor.achievements?.length > 0 && (
              <section className="mt-16">
                <div className="flex items-center gap-3">
                  <Award size={19} className="text-[#B38B3D]" />
                  <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#B38B3D]">
                    Recognition
                  </span>
                </div>

                <h3 className="mt-4 text-2xl font-semibold tracking-tight md:text-3xl">
                  Awards & Achievements
                </h3>

                <div className="mt-7 space-y-4">
                  {doctor.achievements.map((achievement, index) => (
                    <div
                      key={`${achievement}-${index}`}
                      className="flex gap-4 border-b border-[#102B50]/10 pb-5"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#B38B3D]/30 bg-[#B38B3D]/5">
                        <Award size={18} className="text-[#B38B3D]" />
                      </div>
                      <p className="pt-2 text-sm leading-7 text-[#102B50]/75">
                        {achievement}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* CONTACT CARD */}
            <div className="mt-16 border border-[#102B50]/10 bg-white p-7 md:p-9">
              <div className="flex items-start gap-4">
                <CheckCircle2
                  className="mt-1 shrink-0 text-[#B38B3D]"
                  size={22}
                />

                <div>
                  <h3 className="text-lg font-semibold">
                    Connect with RD Dental Care
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-[#102B50]/65">
                    Contact our team to enquire about appointments and
                    available dental care services.
                  </p>

                  <Link
                    href="/contact"
                    className="mt-6 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.16em] text-[#9B742F] transition hover:gap-5"
                  >
                    Enquire About an Appointment
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-[#102B50] px-5 py-20 text-center text-white md:py-24">
        <div className="mx-auto max-w-3xl">
          <CalendarDays className="mx-auto text-[#D7B56D]" size={30} />

          <p className="mt-6 text-[10px] font-bold uppercase tracking-[0.3em] text-[#D7B56D]">
            Your Dental Care Journey
          </p>

          <h2 className="mt-5 text-4xl font-normal leading-tight md:text-5xl">
            Take the next step towards better dental care.
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-8 text-white/65">
            Get in touch with RD Dental Care to enquire about an appointment
            at one of our Chennai clinics.
          </p>

          <Link
            href="/contact"
            className="mt-9 inline-flex items-center gap-3 bg-[#D7B56D] px-8 py-4 text-xs font-bold uppercase tracking-[0.16em] text-[#071A32] transition hover:bg-white"
          >
            Contact RD Dental Care
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </main>
  );
}
