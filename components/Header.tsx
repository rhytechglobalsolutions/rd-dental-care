
"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  Menu,
  X,
  ChevronDown,
  ArrowUpRight,
  Phone,
  MapPin,
  Clock3,
} from "lucide-react";

const treatments = [
  { label: "Dental Implants", href: "/services/dental-implants", number: "01" },
  { label: "Cosmetic Dentistry", href: "/services/cosmetic-dentistry", number: "02" },
  { label: "Laser Dentistry", href: "/services/laser-dentistry", number: "03" },
  { label: "Digital Dentistry", href: "/services/digital-dentistry", number: "04" },
  { label: "Clear Aligners", href: "/services/clear-aligners", number: "05" },
  { label: "Root Canal Treatment", href: "/services/root-canal-treatment", number: "06" },
];

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "Our Story" },
  { href: "/services", label: "Treatments", drop: true },
  { href: "/team", label: "Our Team" },
  { href: "/clinics", label: "Our Clinics" },
  { href: "/faq", label: "Faq" },
  { href: "/blogs", label: "Blogs" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [treatmentOpen, setTreatmentOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const closeMenu = () => {
    setOpen(false);
    setTreatmentOpen(false);
  };

  return (
    <>
      {/* Premium utility bar */}
      {/* <div className="relative z-[60] hidden bg-[#0a203c] text-white lg:block">
        <div className="mx-auto flex max-w-[1600px] items-center justify-between px-10 py-[11px] xl:px-16">

          <div className="flex items-center gap-7">
            <div className="flex items-center gap-2.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#d7b56d]" />
              <span className="text-[9px] font-semibold uppercase tracking-[0.25em] text-white/75">
                Dr. Santhosh Dental Organization
              </span>
            </div>

            <span className="h-3 w-px bg-white/20" />

            <div className="flex items-center gap-2 text-[9px] uppercase tracking-[0.18em] text-white/55">
              <MapPin size={12} className="text-[#d7b56d]" />
              Chennai, India
            </div>
          </div>

          <div className="flex items-center gap-7">
            <div className="flex items-center gap-2 text-[9px] uppercase tracking-[0.16em] text-white/55">
              <Clock3 size={12} className="text-[#d7b56d]" />
              Excellence in care since 2008
            </div>

            <span className="h-3 w-px bg-white/20" />

            <a
              href="tel:+919150802343"
              className="group flex items-center gap-2 text-[10px] font-semibold tracking-[0.12em] text-[#e2c581] transition hover:text-white"
            >
              <Phone size={12} />
              +91 91508 02343
              <ArrowUpRight
                size={11}
                className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          </div>
        </div>
      </div> */}

      {/* Main navigation */}
      <header
        className={`sticky top-0 z-50 border-b border-[#e9e1d2] transition-all duration-500 ${
          scrolled
            ? "bg-[#fbfaf7]/95 shadow-[0_12px_40px_rgba(16,43,80,0.08)] backdrop-blur-2xl"
            : "bg-[#fbfaf7]"
        }`}
      >
        <div
          className={`mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 transition-all duration-500 sm:px-0 lg:px-0 xl:px-0 ${
            scrolled ? "py-3" : "py-3"
          }`}
        >
          {/* Logo */}
          <Link
            href="/"
            aria-label="RD Dental Care home"
            onClick={closeMenu}
            className="group relative flex shrink-0 items-center"
          >
            <Image
              src="/images/RD_Dental_Care-Logo.png"
              alt="Dr. Santhosh Dental Organization - RD Dental Care and GV Dental Care"
              width={200}
              height={50}
              priority
              className={`h-auto object-contain transition-all duration-500 ${
                scrolled
                  ? "w-[60px] sm:w-[70px] xl:w-[80px]"
                  : "w-[70px] sm:w-[80px] xl:w-[90px]"
              }`}
            />
          </Link>

          {/* Desktop navigation */}
          <nav className="hidden items-center gap-5 xl:flex 2xl:gap-7">
            {links.map((link) => (
              <div key={link.href} className="group relative">
                <Link
                  href={link.href}
                  className="relative flex items-center gap-1.5 py-5 text-[11px] font-bold uppercase tracking-[0.13em] text-[#173657] transition-colors duration-300 hover:text-[#f4c947]"
                >
                  {link.label}

                  {link.drop && (
                    <ChevronDown
                      size={12}
                      className="transition-transform duration-300 group-hover:rotate-180"
                    />
                  )}

                  <span className="absolute bottom-3 left-0 h-px w-0 bg-[#f4c947] transition-all duration-500 group-hover:w-full" />
                </Link>

                {/* Treatments dropdown */}
                {link.drop && (
                  <div className="invisible absolute left-1/2 top-full w-[620px] -translate-x-1/2 translate-y-4 border border-[#e8dfce] bg-[#fbfaf7] p-7 opacity-0 shadow-[0_25px_80px_rgba(10,32,60,0.15)] transition-all duration-500 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                    <div className="mb-7 flex items-end justify-between border-b border-[#e8dfce] pb-5">
                      <div>
                        <span className="text-[9px] font-bold uppercase tracking-[0.3em] text-[#f4c947]">
                          Our expertise
                        </span>

                        <h3 className="mt-2 text-2xl font-semibold tracking-tight text-[#102b50]">
                          Exceptional dental care.
                        </h3>
                      </div>

                      <Link
                        href="/services"
                        className="group/all flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.15em] text-[#f4c947] hover:text-[#102b50]"
                      >
                        All treatments
                        <ArrowUpRight
                          size={14}
                          className="transition-transform group-hover/all:-translate-y-0.5 group-hover/all:translate-x-0.5"
                        />
                      </Link>
                    </div>

                    <div className="grid grid-cols-2 gap-x-8">
                      {treatments.map((item) => (
                        <Link
                          key={item.number}
                          href={item.href}
                          className="group/item flex items-center gap-4 border-b border-[#eee8dc] py-4 transition-colors hover:bg-[#f5f1e8]"
                        >
                          <span className="text-[10px] font-medium text-[#f4c947]">
                            {item.number}
                          </span>

                          <span className="flex-1 text-[12px] font-semibold text-[#173657] transition-colors group-hover/item:text-[#f4c947]">
                            {item.label}
                          </span>

                          <ArrowUpRight
                            size={13}
                            className="text-[#f4c947] opacity-0 transition-all group-hover/item:translate-x-1 group-hover/item:opacity-100"
                          />
                        </Link>
                      ))}
                    </div>

                    <div className="mt-6 flex items-center justify-between bg-[#102b50] px-5 py-4">
                      <span className="text-[9px] uppercase tracking-[0.18em] text-white/70">
                        Personalised care. Confident smiles.
                      </span>
                      <span className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#f4c947]">
                        RD Dental Care
                      </span>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Desktop appointment button */}
          <div className="hidden shrink-0 items-center xl:flex">
            <Link
              href="/contact"
              className="group relative inline-flex items-center gap-5 overflow-hidden bg-[#f4c947] px-5 py-[17px] text-[9px] font-bold uppercase tracking-[0.16em] text-black transition-all duration-500 hover:bg-[#102b50] 2xl:px-7"
            >
              <span className="relative z-10">
                Book an Appointment
              </span>

              <ArrowUpRight
                size={15}
                className="relative z-10 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
              />

              <span className="absolute inset-0 -translate-x-full bg-[#f4c947] transition-transform duration-500 group-hover:translate-x-0" />
            </Link>
          </div>

          {/* Mobile appointment button + menu toggle */}
          <div className="flex shrink-0 items-center gap-2 xl:hidden">
            <Link
              href="/contact"
              onClick={closeMenu}
              className="inline-flex min-h-11 items-center justify-center gap-2 bg-[#f4c947] px-3.5 text-[9px] font-bold uppercase tracking-[0.08em] text-[#071a32] transition-colors duration-300 hover:bg-[#102b50] hover:text-white sm:px-5 sm:text-[10px] sm:tracking-[0.12em]"
            >
              Book Appointment
              <ArrowUpRight size={14} />
            </Link>

            <button
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-navigation"
              onClick={() => setOpen(!open)}
              className="grid h-11 w-11 shrink-0 place-items-center border border-[#d9cfbc] text-[#102b50] transition-colors hover:border-[#f4c947] hover:bg-[#102b50] hover:text-white"
            >
              {open ? <X size={21} /> : <Menu size={21} />}
            </button>
          </div>
        </div>

        {/* Mobile navigation */}
        <div
          id="mobile-navigation"
          className={`overflow-hidden border-t border-[#e9e1d2] bg-[#fbfaf7] transition-all duration-500 xl:hidden ${
            open
              ? "max-h-[85vh] overflow-y-auto opacity-100"
              : "max-h-0 border-transparent opacity-0"
          }`}
        >
          <nav className="px-6 pb-8 pt-4 sm:px-10">
            <div className="mb-6 flex items-center gap-3">
              <span className="h-px w-8 bg-[#f4c947]" />
              <span className="text-[9px] font-bold uppercase tracking-[0.28em] text-[#f4c947]">
                Explore RD Dental Care
              </span>
            </div>

            {links.map((link, index) => (
              <div key={link.href}>
                {link.drop ? (
                  <div className="border-b border-[#e9e1d2]">
                    <button
                      onClick={() => setTreatmentOpen(!treatmentOpen)}
                      aria-expanded={treatmentOpen}
                      className="flex w-full items-center justify-between py-4 text-left text-[11px] font-bold uppercase tracking-[0.16em] text-[#173657]"
                    >
                      {link.label}
                      <ChevronDown
                        size={16}
                        className={`text-[#f4c947] transition-transform duration-300 ${
                          treatmentOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    <div
                      className={`grid transition-all duration-300 ${
                        treatmentOpen
                          ? "grid-rows-[1fr] pb-4 opacity-100"
                          : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <Link
                          href="/services"
                          onClick={closeMenu}
                          className="block py-3 text-[10px] font-bold uppercase tracking-widest text-[#f4c947]"
                        >
                          All Treatments
                        </Link>

                        {treatments.map((item) => (
                          <Link
                            key={item.number}
                            href={item.href}
                            onClick={closeMenu}
                            className="block py-2.5 text-xs text-[#173657]/75 transition-colors hover:text-[#f4c947]"
                          >
                            {item.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <Link
                    href={link.href}
                    onClick={closeMenu}
                    className="flex items-center justify-between border-b border-[#e9e1d2] py-4 text-[11px] font-bold uppercase tracking-[0.16em] text-[#173657] transition-colors hover:text-[#f4c947]"
                  >
                    {link.label}
                    <span className="text-[9px] font-medium text-[#f4c947]">
                      0{index + 1}
                    </span>
                  </Link>
                )}
              </div>
            ))}

            {/* <Link
              href="/contact"
              onClick={closeMenu}
              className="mt-7 flex items-center justify-between bg-[#f4c947] px-6 py-5 text-[10px] font-bold uppercase tracking-[0.17em] text-white transition-colors hover:bg-[#102b50]"
            >
              Book a Consultation
              <ArrowUpRight size={17} />
            </Link> */}

            <a
              href="tel:+919150802343"
              className="mt-5 flex items-center justify-center gap-3 py-3 text-xs font-semibold tracking-wider text-[#173657]"
            >
              <Phone size={14} className="text-[#f4c947]" />
              +91 91508 02343
            </a>

            <p className="mt-4 text-center text-[8px] font-medium uppercase tracking-[0.25em] text-[#f4c947]">
              Excellence in dentistry since 2008
            </p>
          </nav>
        </div>
      </header>
    </>
  );
}
