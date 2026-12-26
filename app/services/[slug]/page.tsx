import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock3,
  HeartPulse,
  ShieldCheck,
  Sparkles,
  Stethoscope,
} from "lucide-react";
import {
  serviceContent,
  getServiceContent,
  type ServiceContent,
} from "@/lib/service-content";
import CTA from "@/components/CTA";

const siteUrl = "https://www.rddentalcare.com";

export function generateStaticParams() {
  return serviceContent.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceContent(slug);

  if (!service) return {};

  return {
    title: service.seoTitle,
    description: service.seoDescription,
    alternates: {
      canonical: `${siteUrl}/services/${service.slug}/`,
    },
    openGraph: {
      title: service.seoTitle,
      description: service.seoDescription,
      url: `${siteUrl}/services/${service.slug}/`,
      type: "article",
      images: [{ url: service.image, alt: service.name }],
    },
  };
}

export default async function ServiceDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceContent(slug);

  if (!service) notFound();

  const relatedServices: ServiceContent[] = service.related
  .map((slug: string): ServiceContent | undefined =>
    getServiceContent(slug)
  )
  .filter(
    (item: ServiceContent | undefined): item is ServiceContent =>
      item !== undefined
  );

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
   mainEntity: service.faqs.map(
  (faq: ServiceContent["faqs"][number]) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })
),
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "MedicalProcedure",
    name: service.name,
    description: service.seoDescription,
    procedureType: "https://schema.org/NoninvasiveProcedure",
    provider: {
      "@type": "Dentist",
      name: "RD Dental Care",
      url: siteUrl,
    },
    url: `${siteUrl}/services/${service.slug}/`,
  };

  return (
    <main className="overflow-hidden bg-[#fbfaf7] text-[#102b50]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />

      {/* HERO */}
      <section className="relative flex min-h-[660px] items-end overflow-hidden bg-[#071a32] md:min-h-[760px]">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-45"
          style={{ backgroundImage: `url(${service.image})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#06172d] via-[#071a32]/85 to-[#071a32]/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#071a32] via-transparent to-[#071a32]/20" />

        <div className="relative mx-auto w-full max-w-[1440px] px-6 pb-20 pt-40 md:px-12 md:pb-28 lg:px-20">
          <Link
            href="/services"
            className="mb-12 inline-flex items-center gap-2 text-sm text-white/65 transition hover:text-[#dfbf79]"
          >
            <ArrowLeft size={15} /> All treatments
          </Link>

          <div className="max-w-4xl">
            <div className="mb-7 flex items-center gap-3">
              <span className="h-px w-10 bg-[#d7b56d]" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.32em] text-[#dfbf79] md:text-xs">
                {service.eyebrow}
              </span>
            </div>

            <h1 className="max-w-4xl text-5xl font-medium leading-[1.05] tracking-[-0.055em] text-white sm:text-6xl md:text-7xl lg:text-[88px]">
              {service.heroTitle}
            </h1>

            <p className="mt-8 max-w-2xl text-base leading-8 text-white/70 md:text-lg md:leading-9">
              {service.heroDescription}
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-5 bg-[#d7b56d] px-7 py-4 text-xs font-bold uppercase tracking-[0.15em] text-[#102b50] transition hover:bg-white"
              >
                Book a consultation
                <ArrowUpRight size={17} className="transition group-hover:translate-x-1 group-hover:-translate-y-1" />
              </Link>
              <Link
                href="/our-team"
                className="inline-flex items-center gap-3 border border-white/25 px-7 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-white transition hover:border-[#d7b56d] hover:text-[#dfbf79]"
              >
                Meet our dental team
              </Link>
            </div>
          </div>

          <div className="mt-20 grid max-w-3xl grid-cols-2 gap-8 border-t border-white/15 pt-7 md:grid-cols-3">
            {[
              ["01", "Understand your concern"],
              ["02", "Explore suitable options"],
              ["03", "Plan your next step"],
            ].map(([number, label]) => (
              <div key={number}>
                <span className="text-xs tracking-[0.2em] text-[#dfbf79]">{number}</span>
                <p className="mt-2 text-sm text-white/75">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="mx-auto grid max-w-[1440px] gap-14 px-6 py-18 md:px-12 md:py-32 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24 lg:px-20">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#a47d38]">
            An introduction
          </span>
          <h2 className="mt-6 text-4xl font-medium leading-[1.12] tracking-[-0.045em] md:text-5xl">
            {service.introTitle}
          </h2>
          <div className="mt-8 h-px w-20 bg-[#d7b56d]" />
          <p className="mt-8 text-sm leading-8 text-[#102b50]/65">
            {service.intro}
          </p>
          <Link
            href="/contact"
            className="mt-9 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.16em] text-[#102b50] transition hover:text-[#a47d38]"
          >
            Discuss your dental needs <ArrowUpRight size={16} />
          </Link>
        </div>

        <div className="relative min-h-[380px] overflow-hidden bg-[#e9e5dc] md:min-h-[520px]">
          <img
            src={service.image}
            alt={`${service.name} at RD Dental Care in Chennai`}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#071a32]/55 via-transparent to-transparent" />
          <div className="absolute bottom-7 left-7 right-7 flex items-end justify-between text-white md:bottom-10 md:left-10 md:right-10">
            <div>
              <span className="text-[10px] uppercase tracking-[0.25em] text-[#dfbf79]">
                RD Dental Care
              </span>
              <p className="mt-2 text-xl font-medium md:text-2xl">
                Care with clarity.
              </p>
            </div>
            <Sparkles className="text-[#dfbf79]" size={25} />
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="bg-[#f1eee7] py-18 md:py-32">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-20">
          <div className="max-w-2xl">
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#a47d38]">
              What to understand
            </span>
            <h2 className="mt-5 text-4xl font-medium leading-tight tracking-[-0.045em] md:text-5xl">
              The details that make a difference.
            </h2>
            <p className="mt-5 text-sm leading-7 text-[#102b50]/60">
              Every treatment has its own considerations. These are some of the
              factors your dentist may discuss during your consultation.
            </p>
          </div>

          <div className="mt-16 grid gap-px bg-[#102b50]/10 sm:grid-cols-2 lg:grid-cols-4">
            {service.benefits.map((benefit, index) => (
              <article key={benefit.title} className="bg-[#f1eee7] p-7 md:p-9">
                <span className="text-xs tracking-[0.2em] text-[#a47d38]">
                  0{index + 1}
                </span>
                <h3 className="mt-9 text-xl font-semibold tracking-tight">
                  {benefit.title}
                </h3>
                <p className="mt-4 text-sm leading-7 text-[#102b50]/60">
                  {benefit.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SUITABILITY */}
      <section className="mx-auto grid max-w-[1440px] gap-14 px-6 py-18 md:px-12 md:py-32 lg:grid-cols-2 lg:gap-24 lg:px-20">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#a47d38]">
            Is it right for you?
          </span>
          <h2 className="mt-5 text-4xl font-medium leading-tight tracking-[-0.045em] md:text-5xl">
            Your needs come before the treatment.
          </h2>
          <p className="mt-6 text-sm leading-8 text-[#102b50]/60">
            A treatment that works well for one person may not be suitable for
            another. Your dentist will assess your oral health, medical history
            and expectations before recommending a course of care.
          </p>
          <div className="mt-10 flex items-center gap-4 border-t border-[#102b50]/10 pt-7">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#102b50] text-[#dfbf79]">
              <Stethoscope size={21} />
            </div>
            <div>
              <p className="font-semibold">Start with a clinical consultation</p>
              <p className="mt-1 text-xs text-[#102b50]/55">
                Understand the diagnosis before deciding on treatment.
              </p>
            </div>
          </div>
        </div>

        <div className="border border-[#102b50]/10 bg-white p-7 md:p-11">
          <h3 className="text-xl font-semibold">You may benefit from an assessment if:</h3>
          <ul className="mt-8 space-y-5">
            {service.suitableFor.map((item) => (
              <li key={item} className="flex gap-4 text-sm leading-7 text-[#102b50]/70">
                <Check size={17} className="mt-1 shrink-0 text-[#a47d38]" />
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-9 border-t border-[#102b50]/10 pt-6 text-xs leading-6 text-[#102b50]/50">
            This information is general guidance, not a diagnosis. Only a
            qualified dental professional can determine whether a treatment
            is appropriate for you.
          </p>
        </div>
      </section>

      {/* TREATMENT JOURNEY */}
      <section className="bg-[#071a32] py-18 text-white md:py-32">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-20">
          <div className="max-w-2xl">
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#dfbf79]">
              Your treatment journey
            </span>
            <h2 className="mt-5 text-4xl font-medium leading-tight tracking-[-0.045em] md:text-5xl">
              Clear steps. Informed decisions.
            </h2>
            <p className="mt-5 text-sm leading-7 text-white/55">
              The exact process depends on your diagnosis and treatment plan.
              Your dentist will explain each stage before proceeding.
            </p>
          </div>

          <div className="mt-16 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
            {service.journey.map((step, index) => (
              <article key={step.title} className="relative border-t border-white/20 pt-7">
                <span className="text-sm tracking-[0.2em] text-[#dfbf79]">
                  0{index + 1}
                </span>
                <h3 className="mt-7 text-xl font-semibold">{step.title}</h3>
                <p className="mt-4 text-sm leading-7 text-white/55">
                  {step.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* AFTERCARE */}
      <section className="mx-auto grid max-w-[1440px] gap-12 px-6 py-18 md:px-12 md:py-32 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24 lg:px-20">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#a47d38]">
            Beyond the appointment
          </span>
          <h2 className="mt-5 text-4xl font-medium leading-tight tracking-[-0.045em] md:text-5xl">
            Good care continues at home.
          </h2>
          <p className="mt-6 text-sm leading-8 text-[#102b50]/60">
            Your daily habits and follow-up visits play an important role in
            maintaining oral health. Always follow the instructions specific
            to your procedure.
          </p>
        </div>
        <div className="border-t border-[#102b50]/15">
          {service.aftercare.map((item, index) => (
            <div key={item} className="flex gap-5 border-b border-[#102b50]/15 py-6">
              <span className="text-xs tracking-widest text-[#a47d38]">0{index + 1}</span>
              <p className="text-sm leading-7 text-[#102b50]/70">{item}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SERVICE FAQ */}
      <section className="bg-[#f1eee7] py-18 md:py-28">
        <div className="mx-auto max-w-4xl px-6 md:px-12">
          <div className="text-center">
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#a47d38]">
              Questions, answered
            </span>
            <h2 className="mt-5 text-4xl font-medium tracking-[-0.045em] md:text-5xl">
              {service.shortName} FAQs
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#102b50]/60">
              Helpful information to help you prepare for a conversation with
              your dentist.
            </p>
          </div>

          <div className="mt-14 divide-y divide-[#102b50]/15 border-y border-[#102b50]/15">
            {service.faqs.map((faq, index) => (
              <details key={faq.question} className="group py-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-left text-base font-semibold">
                  <span>
                    <span className="mr-4 text-xs font-normal tracking-widest text-[#a47d38]">
                      0{index + 1}
                    </span>
                    {faq.question}
                  </span>
                  <span className="text-2xl font-light text-[#a47d38] transition group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="max-w-3xl pl-10 pr-8 pt-5 text-sm leading-8 text-[#102b50]/65">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>

          <div className="mt-8 text-center">
            <Link
              href="/faq"
              className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.15em] transition hover:text-[#a47d38]"
            >
              Visit our complete FAQ centre <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* RELATED SERVICES */}
      <section className="mx-auto max-w-[1440px] px-6 py-18 md:px-12 md:py-32 lg:px-20">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#a47d38]">
              Explore further
            </span>
            <h2 className="mt-5 text-4xl font-medium tracking-[-0.045em] md:text-5xl">
              Related treatments
            </h2>
          </div>
          <Link href="/services" className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-widest hover:text-[#a47d38]">
            All services <ArrowUpRight size={16} />
          </Link>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {relatedServices.map((item, index) => (
            <Link
              key={item.slug}
              href={`/services/${item.slug}`}
              className="group border border-[#102b50]/10 p-7 transition duration-500 hover:-translate-y-1 hover:border-[#d7b56d] hover:bg-white md:p-9"
            >
              <span className="text-xs tracking-widest text-[#a47d38]">0{index + 1}</span>
              <h3 className="mt-8 text-2xl font-semibold tracking-tight">{item.shortName}</h3>
              <p className="mt-4 text-sm leading-7 text-[#102b50]/60">
                {item.eyebrow}
              </p>
              <span className="mt-9 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-widest">
                Explore treatment
                <ArrowRight size={15} className="transition group-hover:translate-x-2" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative overflow-hidden bg-[#102b50] px-6 py-18 text-center text-white md:px-12 md:py-32">
        <div className="pointer-events-none absolute -right-20 -top-40 h-96 w-96 rounded-full border border-white/10" />
        <div className="pointer-events-none absolute -right-5 -top-24 h-64 w-64 rounded-full border border-[#d7b56d]/20" />
        <div className="relative mx-auto max-w-3xl">
          <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#dfbf79]">
            Your next step
          </span>
          <h2 className="mt-6 text-4xl font-medium leading-tight tracking-[-0.045em] md:text-6xl">
            Let’s talk about what your smile needs.
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-sm leading-8 text-white/60">
            Speak with the RD Dental Care team to arrange an appointment and
            understand the treatment options appropriate for you.
          </p>
          <Link
            href="/contact"
            className="mt-10 inline-flex items-center gap-5 bg-[#d7b56d] px-8 py-5 text-xs font-bold uppercase tracking-[0.15em] text-[#102b50] transition hover:bg-white"
          >
            Arrange a consultation <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>

      {/* <CTA /> */}
    </main>
  );
}