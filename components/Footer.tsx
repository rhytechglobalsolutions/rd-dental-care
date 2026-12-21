
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Facebook,
  Instagram,
  Youtube,
  Linkedin,
  MapPin,
  Phone,
  Mail,
} from "lucide-react";

import { clinics, services } from "@/lib/site";

const socialLinks = [
  {
    name: "Instagram",
    href: "https://www.instagram.com/rddentalcare/",
    icon: Instagram,
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/rddentalcare/",
    icon: Facebook,
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/@rddentalcare",
    icon: Youtube,
  },
  // {
  //   name: "LinkedIn",
  //   href: "https://www.linkedin.com/company/YOUR_PAGE/",
  //   icon: Linkedin,
  // },
];

const exploreLinks = [
  ["Our Story", "/about"],
  ["Our Team", "/team"],
  ["Our Clinics", "/clinics"],
  ["RD Dental Academy", "/academy"],
  ["Contact Us", "/contact"],
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#071a32] text-white">

      {/* Decorative Background */}
      <div className="pointer-events-none absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full border border-[#d7b56d]/[0.07]" />
      <div className="pointer-events-none absolute -right-20 -top-20 h-[350px] w-[350px] rounded-full border border-[#d7b56d]/[0.08]" />
      <div className="pointer-events-none absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-[#d7b56d]/40 to-transparent" />

      <div className="relative mx-auto max-w-[1400px] px-6 md:px-10 lg:px-16">

        {/* TOP CTA */}
        {/* <div className="flex flex-col justify-between gap-8 border-b border-white/10 py-14 md:flex-row md:items-center md:py-16">
          <div className="max-w-2xl">
            <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#d7b56d]">
              Your Smile, Our Priority
            </span>

            <h2 className="mt-4 font-serif text-3xl leading-tight tracking-tight text-white md:text-5xl">
              Exceptional care.
              <span className="block italic text-[#d7b56d]">
                Confident smiles.
              </span>
            </h2>

            <p className="mt-4 max-w-lg text-sm leading-7 text-white/55">
              Discover personalised dental care backed by clinical
              experience, modern technology and a compassionate team.
            </p>
          </div>

          <Link
            href="/contact"
            className="group inline-flex min-h-[56px] items-center justify-center gap-5 self-start bg-[#d7b56d] px-7 text-[10px] font-bold uppercase tracking-[0.18em] text-[#071a32] transition-all duration-300 hover:bg-[#f0d99e] md:self-center"
          >
            Book an Appointment
            <ArrowUpRight
              size={17}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Link>
        </div> */}

        {/* MAIN FOOTER */}
        <div className="grid gap-14 py-16 md:grid-cols-2 lg:grid-cols-[1.35fr_.8fr_.9fr_1.15fr] lg:gap-12 lg:py-20">

          {/* BRAND */}
          <div>
            <Link href="/" className="inline-flex bg-white p-3">
              <Image
                src="/images/RD_Dental_Care-Logo.png"
                alt="RD Dental Care"
                width={220}
                height={120}
                className="h-auto w-[105px] object-contain"
              />
            </Link>

            <p className="mt-7 max-w-sm text-[13px] leading-7 text-white/55">
              A legacy of compassionate dental care, clinical
              experience and continuous learning. Delivering
              personalised dental solutions through RD Dental Care
              and GV Dental Care, Chennai.
            </p>

            <div className="mt-7 border-l border-[#d7b56d] pl-4">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#d7b56d]">
                Experience & Excellence
              </p>
              <p className="mt-2 text-sm text-white/75">
                15+ Years of Experience
              </p>
              <p className="mt-1 text-xs text-white/40">
                Established 2008
              </p>
            </div>

            {/* SOCIAL MEDIA */}
            <div className="mt-9">
              <p className="mb-4 text-[9px] font-bold uppercase tracking-[0.25em] text-[#d7b56d]">
                Connect With Us
              </p>

              <div className="flex items-center gap-3">
                {socialLinks.map((social) => {
                  const Icon = social.icon;

                  return (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`RD Dental Care on ${social.name}`}
                      className="flex h-10 w-10 items-center justify-center border border-white/15 text-white/65 transition-all duration-300 hover:border-[#d7b56d] hover:bg-[#d7b56d] hover:text-[#071a32]"
                    >
                      <Icon size={16} strokeWidth={1.7} />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* EXPLORE */}
          <div>
            <h3 className="mb-7 text-[10px] font-bold uppercase tracking-[0.25em] text-[#d7b56d]">
              Explore
            </h3>

            <div className="space-y-5">
              {exploreLinks.map(([label, href]) => (
                <Link
                  key={label}
                  href={href}
                  className="group flex items-center justify-between text-[13px] text-white/60 transition-colors hover:text-white"
                >
                  {label}
                  <ArrowUpRight
                    size={13}
                    className="opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:opacity-100"
                  />
                </Link>
              ))}
            </div>
          </div>

          {/* TREATMENTS */}
          <div>
            <h3 className="mb-7 text-[10px] font-bold uppercase tracking-[0.25em] text-[#d7b56d]">
              Treatments
            </h3>

            <div className="space-y-5">
              {services.slice(0, 7).map((service) => (
                <Link
                  key={service.slug}
                  href={`/services/${service.slug}`}
                  className="block text-[13px] text-white/60 transition-colors hover:text-white"
                >
                  {service.name}
                </Link>
              ))}
            </div>

            <Link
              href="/services"
              className="group mt-8 inline-flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.15em] text-[#d7b56d]"
            >
              All Treatments
              <ArrowRight
                size={14}
                className="transition-transform duration-300 group-hover:translate-x-2"
              />
            </Link>
          </div>

          {/* CLINICS */}
          <div>
            <h3 className="mb-7 text-[10px] font-bold uppercase tracking-[0.25em] text-[#d7b56d]">
              Visit Our Clinics
            </h3>

            <div className="space-y-8">
              {clinics.map((clinic) => (
                <div key={clinic.branch}>
                  <h4 className="text-sm font-semibold tracking-wide text-white">
                    {clinic.branch}
                  </h4>

                  <div className="mt-3 flex gap-3">
                    <MapPin
                      size={15}
                      className="mt-1 shrink-0 text-[#d7b56d]"
                    />
                    <p className="text-xs leading-6 text-white/50">
                      {clinic.address}
                    </p>
                  </div>

                  <a
                    href={`tel:${clinic.phones[0].replace(/\s+/g, "")}`}
                    className="mt-3 inline-flex items-center gap-3 text-xs text-[#d7b56d] transition-colors hover:text-white"
                  >
                    <Phone size={13} />
                    {clinic.phones.join(" · ")}
                  </a>
                </div>
              ))}
            </div>

            <a
              href="mailto:info@rddentalcare.com"
              className="mt-7 inline-flex items-center gap-3 text-xs text-white/55 transition-colors hover:text-[#d7b56d]"
            >
              <Mail size={14} className="text-[#d7b56d]" />
              info@rddentalcare.com
            </a>
          </div>
        </div>

        {/* BOTTOM BAR */}
        <div className="border-t border-white/10 py-7">
          <div className="flex flex-col justify-between gap-5 text-[10px] tracking-[0.08em] text-white/40 md:flex-row md:items-center">

            <p>
              © {new Date().getFullYear()} RD Dental Care.
              All rights reserved.
            </p>

            <div className="flex flex-wrap items-center gap-x-7 gap-y-3">
              <Link
                href="/privacy-policy"
                className="transition-colors hover:text-[#d7b56d]"
              >
                Privacy Policy
              </Link>

              <Link
                href="/terms-and-conditions"
                className="transition-colors hover:text-[#d7b56d]"
              >
                Terms & Conditions
              </Link>

              <Link
                href="/contact"
                className="transition-colors hover:text-[#d7b56d]"
              >
                Contact
              </Link>
            </div>

            <p className="uppercase tracking-[0.16em]">
              RD Dental Care · GV Dental Care · Chennai
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
