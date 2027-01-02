"use client";

import Link from "next/link";
import {
  ArrowDown,
  ArrowUpRight,
  Award,
  HeartHandshake,
  Microscope,
  Sparkles,
  MapPin,
  Star,
  Quote,
  ShieldCheck,
  Stethoscope,
} from "lucide-react";
import { motion } from "framer-motion";

import ServiceCard from "@/components/ServiceCard";
import CTA from "@/components/CTA";
import { clinics, services } from "@/lib/site";
import GoogleReviews from "@/components/GoogleReviews";

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: { opacity: 1, y: 0 },
};

const transition = {
  duration: 0.8,
  ease: [0.22, 1, 0.36, 1] as const,
};

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-6 flex items-center gap-3">
      <span className="h-px w-9 bg-[#cfa216]" />
      <span className="text-[9px] font-bold uppercase tracking-[0.28em] text-[#cfa216]">
        {children}
      </span>
    </div>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
  light = false,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  light?: boolean;
}) {
  return (
    <div>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2
        className={`max-w-2xl text-[clamp(2.5rem,4.5vw,4.6rem)] font-light leading-[1.08] tracking-[-0.06em] ${
          light ? "text-white" : "text-[#102b50]"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-7 max-w-xl text-[13px] leading-[2] ${
            light ? "text-white/55" : "text-[#687587]"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}

function StorySection() {
  return (
    <section className="relative overflow-hidden bg-[#fbfaf7] py-18 md:py-36">
      <div className="pointer-events-none absolute -right-40 top-20 h-[500px] w-[500px] rounded-full border border-[#cfa216]/10" />
      <div className="pointer-events-none absolute -right-24 top-36 h-[350px] w-[350px] rounded-full border border-[#cfa216]/10" />

      <div className="relative mx-auto max-w-[1400px] px-6 lg:px-12">
        <div className="mb-16 flex flex-col justify-between gap-6 border-b border-[#102b50]/10 pb-8 md:flex-row md:items-end">
          <div>
            <Eyebrow>Our story · Since 2008</Eyebrow>
            <p className=" text-sm italic text-[#102b50]/55">
              A legacy built on trust, precision and compassionate care.
            </p>
          </div>
          <span className="text-[9px] font-semibold uppercase tracking-[0.24em] text-[#102b50]/35">
            RD Dental Care · Chennai
          </span>
        </div>

        <div className="grid gap-16 lg:grid-cols-[0.95fr_1.05fr] lg:gap-24">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            transition={transition}
            className="flex flex-col justify-between"
          >
            <div>
              <h2 className="max-w-xl text-[clamp(2.8rem,5vw,5.2rem)] font-light leading-[1.08] tracking-[-0.065em] text-[#102b50]">
                Dentistry with a
                <span className="block  italic text-[#cfa216]">
                  deeper sense
                </span>
                of purpose.
              </h2>

              <p className="mt-9 max-w-lg text-[14px] leading-[2.1] text-[#667387]">
                Inaugurated in 2008, RD Dental Care began at Kodambakkam, while
                GV Dental Care at Perambur grew from the same commitment to
                accessible, compassionate oral healthcare.
              </p>

              <p className="mt-4 max-w-lg text-[14px] leading-[2.1] text-[#667387]">
                What began as a commitment to better dental care continues
                through a patient-first approach built on understanding, clarity
                and trust.
              </p>

              <Link
                href="/about"
                className="group mt-10 inline-flex items-center gap-5 border-b border-[#cfa216]/60 pb-4 text-[10px] font-bold uppercase tracking-[0.2em] text-[#cfa216] transition-colors hover:text-[#102b50]"
              >
                Discover our story
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#cfa216]/40 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:bg-[#102b50] group-hover:text-white">
                  <ArrowUpRight size={15} />
                </span>
              </Link>
            </div>

            <div className="mt-20 flex items-center gap-6 border-t border-[#102b50]/10 pt-8">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-[#cfa216]/30">
                <Award size={25} strokeWidth={1.2} className="text-[#cfa216]" />
              </div>
              <div>
                <p className="text-[9px] font-bold uppercase tracking-[0.22em] text-[#cfa216]">
                  Our foundation
                </p>
                <p className="mt-1 text-sm text-[#102b50]">
                  Built on care. Strengthened by trust.
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            transition={{ ...transition, delay: 0.12 }}
            className="relative"
          >
            <div className="grid grid-cols-[1.1fr_0.9fr] items-start gap-4 md:gap-6">
              <div className="group relative h-[390px] overflow-hidden md:h-[510px]">
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-[1200ms] group-hover:scale-105"
                  style={{
                    backgroundImage:
                      "url('https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1200&q=90')",
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#071a32]/60 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 text-white">
                  <p className="text-[9px] font-semibold uppercase tracking-[0.25em] text-white/70">
                    The beginning
                  </p>
                  <p className="mt-2  text-2xl italic">
                    A promise of better care.
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-4 md:gap-6">
                <div className="relative flex min-h-[220px] flex-col justify-between overflow-hidden bg-[#102b50] p-6 text-white md:min-h-[270px] md:p-8">
                  <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full border border-white/10" />
                  <div className="absolute -right-5 -top-5 h-28 w-28 rounded-full border border-[#dfbf79]/20" />

                  <div className="relative flex items-center justify-between">
                    <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-white/55">
                      Established
                    </span>
                    <Sparkles size={18} className="text-[#dfbf79]" />
                  </div>

                  <div className="relative">
                    <p className=" text-5xl tracking-tight text-[#dfbf79] md:text-6xl">
                      2008
                    </p>
                    <p className="mt-3 max-w-[180px] text-[11px] leading-6 text-white/65">
                      The year our journey in patient-centred dental care began.
                    </p>
                  </div>
                </div>

                <div className="group relative h-[210px] overflow-hidden md:h-[240px]">
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-[1200ms] group-hover:scale-105"
                    style={{
                      backgroundImage:
                        "url('https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=1000&q=90')",
                    }}
                  />
                </div>
              </div>
            </div>

            <div className="relative mt-4 flex items-center gap-5 bg-[#f1ede4] px-6 py-7 md:mt-6 md:px-8 md:py-8">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#cfa216]/30">
                <HeartHandshake size={23} className="text-[#cfa216]" />
              </div>
              <div>
                <p className=" text-xl italic text-[#102b50] md:text-2xl">
                  Care that listens.
                </p>
                <p className="mt-2 text-[11px] leading-5 text-[#667387]">
                  Understanding every patient and explaining every step with
                  clarity.
                </p>
              </div>
              <span className="ml-auto hidden  text-5xl text-[#cfa216]/25 md:block">
                “
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function ServicesSection() {
  return (
    <section className="relative overflow-hidden bg-[#f1eee7] px-6 py-18 md:py-36">
      <div className="pointer-events-none absolute -left-48 top-0 h-[500px] w-[500px] rounded-full border border-[#cfa216]/10" />

      <div className="relative mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-8 border-b border-[#102b50]/10 pb-12 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Our expertise"
            title="Thoughtful treatment. Modern dentistry."
            description="Explore our dental services, guided by individual needs and clinical assessment."
          />

          <Link
            href="/services"
            className="group inline-flex shrink-0 items-center gap-4 border-b border-[#cfa216]/60 pb-3 text-[10px] font-bold uppercase tracking-[0.2em] text-[#cfa216] transition-colors hover:text-[#102b50]"
          >
            Explore all treatments
            <ArrowUpRight
              size={16}
              className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Link>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.slice(0, 4).map((service, index) => (
            <motion.div
              key={service.slug}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              transition={{ ...transition, delay: index * 0.08 }}
              className="group"
            >
              <ServiceCard service={service} />
            </motion.div>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-5 border-t border-[#102b50]/10 pt-8 sm:flex-row sm:items-center">
          <p className="max-w-md text-xs leading-6 text-[#687587]">
            The right treatment starts with understanding your individual dental
            needs.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.2em] text-[#102b50] transition-colors hover:text-[#cfa216]"
          >
            Discuss your dental needs <ArrowUpRight size={15} />
          </Link>
        </div>
      </div>
    </section>
  );
}

function WhyChooseUs() {
  const features = [
    {
      icon: Award,
      number: "01",
      title: "Quality healthcare delivery",
      desc: "A commitment to delivering considered dental care.",
    },
    {
      icon: HeartHandshake,
      number: "02",
      title: "Community outreach",
      desc: "Engaging with the community and supporting oral health awareness.",
    },
    {
      icon: Microscope,
      number: "03",
      title: "Research & education",
      desc: "Encouraging continuous learning and innovation.",
    },
    {
      icon: Sparkles,
      number: "04",
      title: "Empowering the future",
      desc: "Nurturing young talent through RD Dental Academy.",
    },
  ];

  return (
    <section className="relative overflow-hidden bg-white py-18 md:py-36">
      <div className="mx-auto grid max-w-[1400px] gap-16 px-6 lg:grid-cols-[1fr_1fr] lg:gap-24 lg:px-12">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          transition={transition}
          className="relative min-h-[500px] overflow-hidden bg-[#102b50] md:min-h-[650px]"
        >
          <div
            className="absolute inset-0 bg-cover bg-center transition-transform duration-[1500ms] hover:scale-105"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=1400&q=90')",
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#071a32]/90 via-[#071a32]/10 to-transparent" />

          <div className="absolute left-7 top-7 border border-white/30 px-4 py-3 backdrop-blur-md">
            <p className="text-[9px] font-bold uppercase tracking-[0.22em] text-white">
              The RD approach
            </p>
          </div>

          <div className="absolute bottom-0 left-0 w-full p-8 md:p-12">
            <div className="mb-5 h-px w-12 bg-[#dfbf79]" />
            <p className=" text-4xl italic leading-tight text-white md:text-5xl">
              Care, elevated.
            </p>
            <p className="mt-4 max-w-sm text-xs leading-7 text-white/65">
              Technology guided by experience. A thoughtful approach to every
              smile.
            </p>
          </div>
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          transition={{ ...transition, delay: 0.12 }}
          className="flex flex-col justify-center"
        >
          <SectionHeading
            eyebrow="Why choose us"
            title="Experience meets thoughtful innovation."
            description="Our clinics bring together clinical experience, a commitment to continuous learning and a patient-first approach to dental healthcare."
          />

          <div className="mt-12">
            {features.map(({ icon: Icon, number, title, desc }, index) => (
              <div
                key={title}
                className="group flex gap-5 border-b border-[#eae4d8] py-6 first:border-t"
              >
                <span className="pt-2 text-[9px] font-semibold tracking-widest text-[#cfa216]">
                  {number}
                </span>

                <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-[#f5f1e9] text-[#cfa216] transition-colors duration-300 group-hover:bg-[#102b50] group-hover:text-[#dfbf79]">
                  <Icon size={21} strokeWidth={1.4} />
                </div>

                <div className="flex-1">
                  <h3 className="text-[17px] font-medium tracking-tight text-[#102b50]">
                    {title}
                  </h3>
                  <p className="mt-2 text-xs leading-6 text-[#778293]">
                    {desc}
                  </p>
                </div>

               
              </div>
            ))}
          </div>

          <Link
            href="/about"
            className="group mt-9 inline-flex items-center gap-4 text-[10px] font-bold uppercase tracking-[0.2em] text-[#cfa216]"
          >
            More about our approach
            <ArrowUpRight
              size={16}
              className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

function ClinicsSection() {
  return (
    <section className="relative overflow-hidden bg-[#0b2341] px-6 py-18 md:py-36">
      <div className="pointer-events-none absolute -right-40 -top-40 h-[600px] w-[600px] rounded-full border border-white/[0.06]" />
      <div className="pointer-events-none absolute -right-20 -top-20 h-[360px] w-[360px] rounded-full border border-[#dfbf79]/10" />

      <div className="relative mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Find your clinic"
            title="Closer to care, across Chennai."
            description="Choose the location that works best for you. Our team can help direct your enquiry to the right branch."
            light
          />

          <div className="hidden items-center gap-3 pb-2 text-[9px] font-semibold uppercase tracking-[0.2em] text-white/40 lg:flex">
            <MapPin size={16} className="text-[#dfbf79]" />
            Multiple locations · Chennai
          </div>
        </div>

        <div className="mt-16 grid gap-px border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {clinics.map((clinic, index) => (
            <motion.div
              key={clinic.branch}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.1 }}
              transition={{ ...transition, delay: index * 0.08 }}
              className="group relative flex min-h-[330px] flex-col justify-between overflow-hidden bg-[#102b50] p-7 transition-colors duration-500 hover:bg-[#16375e] md:p-9"
            >
              <div className="absolute -right-12 -top-12 h-36 w-36 rounded-full border border-white/[0.07] transition-transform duration-700 group-hover:scale-125" />

              <div className="relative flex items-center justify-between">
                <span className="text-[9px] font-bold tracking-[0.22em] text-[#dfbf79]">
                  0{index + 1} / CHENNAI
                </span>
                <ArrowUpRight
                  size={18}
                  className="text-white/35 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#dfbf79]"
                />
              </div>

              <div className="relative">
                <div className="mb-5 h-px w-8 bg-[#dfbf79]/70 transition-all duration-500 group-hover:w-14" />
                <h3 className=" text-2xl text-white md:text-[27px]">
                  {clinic.branch}
                </h3>
                <p className="mt-4 text-[11px] leading-7 text-white/55">
                  {clinic.address}
                </p>
              </div>

              <a
                href={`tel:${clinic.phones[0].replaceAll(" ", "")}`}
                className="relative mt-7 inline-flex items-center gap-3 border-t border-white/10 pt-5 text-[10px] font-semibold tracking-[0.12em] text-[#dfbf79] transition-colors hover:text-white"
              >
                {clinic.phones[0]}
                <ArrowUpRight size={14} />
              </a>
            </motion.div>
          ))}
        </div>

        <div className="mt-9 flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <p className="max-w-md text-[11px] leading-6 text-white/45">
            Find the location that is most convenient for your visit.
          </p>
          <Link
            href="/clinics"
            className="group inline-flex items-center gap-4 text-[10px] font-bold uppercase tracking-[0.2em] text-[#dfbf79]"
          >
            Explore all clinic locations
            <ArrowUpRight
              size={16}
              className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}

function ReviewsSection() {
  const reviews = [
    {
      quote: "A good experienced doctor and a well-equipped clinic.",
      author: "George Felix",
    },
    {
      quote:
        "Very knowledgeable and kind doctors. They explain the current situation and future course of action very patiently.",
      author: "Arunachalam Solayappan",
    },
  ];

  return (
    <section className="relative overflow-hidden bg-[#f1eee7] px-6 py-18 md:py-36">
      <div className="pointer-events-none absolute -left-40 bottom-0 h-[450px] w-[450px] rounded-full border border-[#cfa216]/10" />

      <div className="relative mx-auto grid max-w-7xl gap-16 lg:grid-cols-[0.75fr_1.25fr] lg:gap-24">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeading
            eyebrow="Patient experiences"
            title="Trust is built, one visit at a time."
            description="Feedback shared by patients on Google."
          />

          <div className="mt-12 flex items-center gap-5 border-t border-[#102b50]/10 pt-7">
            <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#cfa216]/30 text-[#cfa216]">
              <HeartHandshake size={25} strokeWidth={1.3} />
            </div>
            <div>
              <p className=" text-xl italic text-[#102b50]">
                Your trust matters.
              </p>
              <p className="mt-1 text-[10px] text-[#778293]">
                Every patient. Every experience.
              </p>
            </div>
          </div>
        </div>

        <div className="min-w-0">
  <GoogleReviews />
</div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <main>
      {/* HERO */}
      <section className="group relative isolate min-h-[760px] overflow-hidden bg-[#081d37] md:min-h-[900px] lg:min-h-[920px]">
        <div
          className="absolute inset-0 -z-30 scale-[1.03] bg-cover bg-[center_45%] transition-transform duration-[15000ms] ease-out group-hover:scale-110"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=2400&q=90')",
          }}
        />

        <div className="absolute inset-0 -z-20 bg-[#071a32]/45" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#06172e] via-[#0a2342]/90 to-[#0a2342]/25" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#071a32] via-transparent to-[#071a32]/30" />

        <div className="pointer-events-none absolute -right-40 top-20 -z-10 h-[500px] w-[500px] rounded-full bg-[#c7a45e]/10 blur-[140px]" />

        <div className="pointer-events-none absolute inset-y-0 left-6 hidden w-px bg-white/10 lg:block" />
        <div className="pointer-events-none absolute inset-y-0 right-6 hidden w-px bg-white/10 lg:block" />

        <div className="relative mx-auto flex min-h-[760px] max-w-[1400px] items-center px-6 pb-18 pt-18 sm:px-10 md:min-h-[900px] md:px-16 lg:min-h-[920px] lg:px-12">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: {
                transition: { staggerChildren: 0.16 },
              },
            }}
            className="w-full max-w-[1000px]"
          >
            <motion.div
              variants={fadeUp}
              transition={transition}
              className="mb-10 flex items-center gap-4"
            >
              <span className="h-px w-12 bg-[#d7b56d]" />
              <span className="text-[9px] font-semibold uppercase tracking-[0.35em] text-[#e2c581] sm:text-[10px]">
                RD Dental Care
              </span>
              <span className="hidden h-px w-12 bg-white/25 sm:block" />
              <span className="hidden text-[9px] uppercase tracking-[0.25em] text-white/45 sm:block">
                Chennai · Est. 2008
              </span>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              transition={transition}
              className="max-w-[1000px] text-[34px] font-light leading-12 lg:leading-28 text-white lg:text-[96px]"
            >
              Exceptional 
             
              <span className="relative italic font-normal text-[#dfbf79] ml-2">
                dental care.
            
              </span>
             
               Trusted dentists.
              <br className="hidden sm:block ml-2" />
               Beautiful smiles.
            </motion.h1>

            <motion.div
              variants={fadeUp}
              transition={transition}
              className="mt-6 max-w-[630px]"
            >
              <p className="text-sm leading-[2] text-white/70 sm:text-base">
                Discover exceptional dental care in Chennai at RD Dental Care
                and GV Dental Care. Our dental team offers a range of dental
                treatments, including dental implants, cosmetic dentistry, root
                canal treatment, laser dentistry and smile enhancement
                solutions, with care focused on your individual needs.
              </p>

              <div className="mt-9 flex w-full flex-col items-stretch gap-4 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center">
  <Link
    href="/contact"
    className="group/btn inline-flex min-h-[50px] w-full items-center justify-center gap-4 bg-[#c5a15c] px-7 py-5 text-[9px] font-bold uppercase tracking-[0.19em] text-[#071a32] transition-all duration-500 hover:bg-[#e5cc91] sm:w-auto"
  >
    Book Your Appointment
    <ArrowUpRight
      size={17}
      className="transition-transform duration-300 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1"
    />
  </Link>

  <Link
    href="/services"
    className="group/link inline-flex min-h-[58px] w-full items-center justify-center gap-4 border border-white/30 px-7 py-5 text-[9px] font-bold uppercase tracking-[0.19em] text-white transition-all duration-500 hover:border-[#dfbf79] hover:bg-white/5 hover:text-[#dfbf79] sm:w-auto"
  >
    Explore our expertise
    <span className="h-px w-6 bg-[#dfbf79] transition-all duration-300 group-hover/link:w-10" />
  </Link>
</div>
            </motion.div>

            <motion.div
              variants={fadeUp}
              transition={transition}
              className="hidden mt-10 md:flex flex-wrap items-center gap-x-10 gap-y-5 border-t border-white/15 pt-7 md:mt-10"
            >
              <div>
                <div className="text-[25px] font-semibold tracking-tight text-[#dfbf79]">
                  15<span className="text-lg">+</span>
                </div>
                <div className="mt-1 text-[8px] font-semibold uppercase tracking-[0.24em] text-white/50">
                  Years of experience
                </div>
              </div>

              <div className="h-10 w-px bg-white/20" />

              <div>
                <div className="text-[22px] font-semibold tracking-tight text-white">
                  Since 2008
                </div>
                <div className="mt-1 text-[8px] font-semibold uppercase tracking-[0.24em] text-white/50">
                  A tradition of trust
                </div>
              </div>

              {/* <div className="ml-auto hidden items-center gap-3 text-[9px] font-semibold uppercase tracking-[0.2em] text-white/45 lg:flex">
                <span className="h-px w-8 bg-[#d7b56d]" />
                Scroll to discover
                <ArrowDown size={14} className="text-[#d7b56d]" />
              </div> */}
            </motion.div>

            <motion.div
  variants={fadeUp}
  transition={transition}
  className="mt-10 flex w-full flex-nowrap items-center gap-4 border-t border-white/15 pt-7 sm:gap-8 md:mt-10 md:gap-10 md:hidden"
>
  <div className="min-w-0 flex-1">
    <div className="text-[22px] font-semibold tracking-tight text-[#dfbf79] sm:text-[25px]">
      15<span className="text-lg">+</span>
    </div>
    <div className="mt-1 text-[7px] font-semibold uppercase tracking-[0.15em] text-white/50 sm:text-[8px] sm:tracking-[0.24em]">
      Years of experience
    </div>
  </div>

  <div className="h-10 w-px shrink-0 bg-white/20" />

  <div className="min-w-0 flex-1">
    <div className="whitespace-nowrap text-[19px] font-semibold tracking-tight text-white sm:text-[22px]">
      Since 2008
    </div>
    <div className="mt-1 text-[7px] font-semibold uppercase tracking-[0.15em] text-white/50 sm:text-[8px] sm:tracking-[0.24em]">
      A tradition of trust
    </div>
  </div>
</motion.div>
          </motion.div>
        </div>

        {/* <div className="absolute bottom-0 right-0 hidden w-[360px] border-l border-t border-white/20 bg-[#0a2342]/75 p-9 backdrop-blur-xl lg:block xl:w-[390px]">
          <div className="mb-6 flex items-center justify-between">
            <span className="text-[9px] font-semibold uppercase tracking-[0.3em] text-[#dfbf79]">
              Our philosophy
            </span>
            <span className="h-2 w-2 rounded-full bg-[#dfbf79]" />
          </div>

          <p className="text-[25px] font-light leading-[1.45] text-white">
            Every smile deserves
            <span className="text-[#dfbf79]"> exceptional </span>
            attention.
          </p>

          <div className="mt-7 flex items-center justify-between border-t border-white/15 pt-5">
            <span className="text-[8px] uppercase tracking-[0.22em] text-white/50">
              RD Dental Care
            </span>
            <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#dfbf79]">
              Est. 2008
            </span>
          </div>
        </div> */}

        <div className="absolute bottom-0 left-0 h-[2px] w-full bg-gradient-to-r from-transparent via-[#c5a15c]/80 to-transparent" />
      </section>

      {/* BRAND STORY */}
      <StorySection />

      {/* TREATMENTS */}
      <ServicesSection />

      {/* WHY CHOOSE US */}
      <WhyChooseUs />

      {/* CLINIC LOCATIONS */}
      <ClinicsSection />

      {/* PATIENT REVIEWS */}
      <ReviewsSection />

      {/* FINAL CALL TO ACTION */}
      <CTA />
    </main>
  );
}
