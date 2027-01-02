
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  MapPin,
  Phone,
  Scan,
  ScanFace,
  Activity,
  Bone,
  Layers3,
  CircleDot,
  ShieldCheck,
  Building2,
  Navigation,
  MoveUpRight,
  Microscope,
  Aperture,
  ScanLine,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Dental Scans & CBCT Imaging in Chennai | Chennai Dental Scans",
  description:
    "Explore dental CBCT scans, OPG, lateral cephalometry, airway analysis and implant planning at Chennai Dental Scans, Kodambakkam, Chennai. View scan services and prices.",
  keywords: [
    "Dental scans Chennai",
    "CBCT scan Chennai",
    "3D dental scan Chennai",
    "OPG scan Chennai",
    "Dental imaging Kodambakkam",
    "Lateral cephalometry Chennai",
    "Dental implant planning scan",
    "Airway analysis dental scan",
    "Chennai Dental Scans",
  ],
  alternates: {
    canonical: "https://www.rddentalcare.com/dental-scans",
  },
  openGraph: {
    title: "Chennai Dental Scans | Advanced Dental Imaging",
    description:
      "Explore dental imaging, CBCT scans, OPG, airway analysis and implant planning services in Kodambakkam, Chennai.",
    url: "https://www.rddentalcare.com/dental-scans",
    siteName: "RD Dental Care",
    type: "website",
  },
};

const services = [
  {
    number: "01",
    title: "Full Face & Both Jaws",
    description:
      "Comprehensive CBCT imaging covering the facial region and both jaws for detailed diagnostic assessment.",
    price: "2,500",
    category: "3D CBCT IMAGING",
    icon: ScanFace,
    featured: true,
  },
  {
    number: "02",
    title: "Single Arch & TMJ",
    description:
      "Focused imaging of an individual dental arch and temporomandibular joint region.",
    price: "1,500",
    category: "3D CBCT IMAGING",
    icon: Layers3,
  },
  {
    number: "03",
    title: "Single Tooth / Quadrant",
    description:
      "Targeted three-dimensional imaging for selected teeth or a specific dental quadrant.",
    price: "800",
    category: "3D CBCT IMAGING",
    icon: CircleDot,
  },
  {
    number: "04",
    title: "OPG / Lateral Ceph / 2D X-Ray",
    description:
      "Two-dimensional dental radiographic imaging for general assessment and orthodontic evaluation.",
    price: "500",
    category: "2D DENTAL IMAGING",
    icon: Scan,
  },
  {
    number: "05",
    title: "Airway Analysis",
    description:
      "Imaging-based airway assessment to support clinical evaluation and treatment planning.",
    price: "2,500",
    category: "ADVANCED ANALYSIS",
    icon: Activity,
  },
  {
    number: "06",
    title: "CBCT Reporting",
    description:
      "CBCT reporting service for clinical review and diagnostic interpretation.",
    price: "500",
    category: "DIAGNOSTIC REPORTING",
    icon: Microscope,
  },
  {
    number: "07",
    title: "Single / Full Arch Implant Planning",
    description:
      "Three-dimensional imaging support for dental implant assessment and treatment planning.",
    price: "1,000",
    category: "IMPLANT PLANNING",
    icon: Bone,
  },
];

const capabilities = [
  {
    number: "01",
    title: "Three-dimensional imaging",
    description:
      "CBCT imaging options for selected teeth, dental arches and facial regions.",
    icon: ScanFace,
  },
  {
    number: "02",
    title: "Radiographic imaging",
    description:
      "OPG, lateral cephalometry and other two-dimensional radiographic views.",
    icon: ScanLine,
  },
  {
    number: "03",
    title: "Airway assessment",
    description:
      "Dedicated imaging-based airway analysis service.",
    icon: Activity,
  },
  {
    number: "04",
    title: "Implant planning",
    description:
      "Imaging support for single and full arch implant planning.",
    icon: Aperture,
  },
];

export default function DentalScansPage() {
  return (
    <main className="overflow-hidden bg-[#fbfaf7] text-[#102b50]">

      {/* HERO */}
      

<section className="relative isolate w-full overflow-hidden bg-[#091d36] text-white">

  {/* Background detailing */}
  <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-20">
    <div className="absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full border border-[#dfbf79]/40 sm:-right-32 sm:-top-32 sm:h-[720px] sm:w-[720px]" />
    <div className="absolute -right-28 -top-28 h-[420px] w-[420px] rounded-full border border-white/20 sm:-right-20 sm:-top-20 sm:h-[580px] sm:w-[580px]" />
    <div className="absolute -right-16 -top-16 h-[320px] w-[320px] rounded-full border border-white/10 sm:-right-8 sm:-top-8 sm:h-[440px] sm:w-[440px]" />
  </div>

  <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_75%_40%,rgba(57,91,121,0.25),transparent_48%)]" />

  <div className="relative mx-auto grid min-h-[auto] w-full max-w-[1400px] items-center gap-12 px-5 py-16 sm:px-8 md:px-12 md:py-20 lg:min-h-[790px] lg:grid-cols-[1.05fr_.95fr] lg:gap-14 lg:px-20">

    {/* HERO CONTENT */}
    <div className="relative z-10 min-w-0 w-full max-w-2xl">

      <div className="flex items-center gap-3 sm:gap-4">
        <span className="h-px w-8 shrink-0 bg-[#d7b56d] sm:w-12" />
        <span className="text-[8px] font-semibold uppercase tracking-[0.25em] text-[#d7b56d] sm:text-[9px] sm:tracking-[0.35em]">
          Dental Scans · Chennai
        </span>
      </div>

      {/* RESPONSIVE HEADING */}
      <h1 className="mt-8 max-w-full text-[clamp(2.35rem,9.5vw,6rem)] font-normal leading-[1.02] tracking-[-0.045em] sm:mt-10 sm:tracking-[-0.055em]">
        <span className="block">A deeper</span>
        <span className="block">understanding</span>
        <span className="block font- italic text-[#d7b56d]">
          of every detail.
        </span>
      </h1>

      <p className="mt-7 max-w-lg text-xs leading-7 text-white/65 sm:mt-9 sm:text-sm sm:leading-8 md:text-base">
        Advanced dental imaging and diagnostic scan services,
        thoughtfully presented. Explore CBCT, OPG, airway analysis
        and implant planning services at Chennai Dental Scans.
      </p>

      {/* CTA */}
      <div className="mt-9 flex flex-col items-start gap-4 sm:mt-11 sm:flex-row sm:flex-wrap sm:items-center sm:gap-5">

        <Link
          href="#scan-services"
          className="group inline-flex min-h-[54px] max-w-full items-center justify-between gap-5 bg-[#d7b56d] px-5 text-[8px] font-bold uppercase tracking-[0.15em] text-[#102b50] transition-all duration-300 hover:bg-[#f0dfb5] sm:min-h-[58px] sm:gap-8 sm:px-7 sm:text-[9px]"
        >
          <span>Discover our services</span>
          <ArrowUpRight
            size={16}
            className="shrink-0 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
          />
        </Link>

        <a
          href="tel:9884820208"
          className="group inline-flex items-center gap-3 py-3 text-[8px] font-semibold uppercase tracking-[0.16em] text-white/75 transition-colors hover:text-[#d7b56d] sm:text-[9px] sm:tracking-[0.18em]"
        >
          <Phone size={15} className="shrink-0 text-[#d7b56d]" />
          Speak to the centre
        </a>
      </div>

      {/* STATISTICS */}
      <div className="mt-12 grid max-w-lg grid-cols-3 border-t border-white/15 pt-6 sm:mt-16 sm:pt-7">

        <div className="min-w-0">
          <p className="font- text-2xl text-[#d7b56d] sm:text-3xl">
            3D
          </p>
          <p className="mt-2 text-[7px] uppercase tracking-[0.12em] text-white/45 sm:text-[8px] sm:tracking-[0.17em]">
            CBCT imaging
          </p>
        </div>

        <div className="min-w-0 border-l border-white/15 pl-3 sm:pl-5">
          <p className="font- text-2xl text-[#d7b56d] sm:text-3xl">
            2D
          </p>
          <p className="mt-2 text-[7px] uppercase tracking-[0.12em] text-white/45 sm:text-[8px] sm:tracking-[0.17em]">
            Radiography
          </p>
        </div>

        <div className="min-w-0 border-l border-white/15 pl-3 sm:pl-5">
          <p className="font- text-2xl text-[#d7b56d] sm:text-3xl">
            07
          </p>
          <p className="mt-2 text-[7px] uppercase tracking-[0.12em] text-white/45 sm:text-[8px] sm:tracking-[0.17em]">
            Listed services
          </p>
        </div>

      </div>
    </div>

    {/* HERO IMAGE */}
    <div className="relative mx-auto mt-4 w-full min-w-0 max-w-[570px] lg:mt-0">

      <div className="pointer-events-none absolute -inset-3 border border-[#d7b56d]/20 sm:-inset-5" />
      <div className="pointer-events-none absolute -inset-6 border border-white/[0.06] sm:-inset-10" />

      <div className="relative border border-white/20 bg-[#102b50] p-2 sm:p-3 shadow-[0_30px_100px_rgba(0,0,0,0.25)]">

        <div
          className="relative aspect-[4/4.2] w-full overflow-hidden bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=1300&q=85')",
          }}
        />

      </div>

      <div className="absolute -bottom-5 left-3 border border-[#d7b56d]/30 bg-[#d7b56d] px-4 py-3 text-[#102b50] shadow-xl sm:-bottom-7 sm:-left-7 sm:px-6 sm:py-4">
        <p className="text-[7px] font-bold uppercase tracking-[0.16em] sm:text-[8px] sm:tracking-[0.2em]">
          Imaging & diagnostics
        </p>
        <p className="mt-1 font- text-lg sm:text-xl">
          Chennai, India
        </p>
      </div>

    </div>

  </div>

  {/* Bottom accent */}
  <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-[#d7b56d]/50 to-transparent" />

</section>


      {/* EDITORIAL INTRO */}
      <section className="relative px-6 py-24 md:py-36">
        <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-[.85fr_1.15fr] lg:items-center">

          <div>
            <p className="text-[9px] font-bold uppercase tracking-[0.32em] text-[#b38b3d]">
              01 / The imaging centre
            </p>

            <h2 className="mt-8 font- text-5xl font-normal leading-[1.1] tracking-tight text-[#102b50] md:text-6xl">
              Detail matters.
              <br />
              <i className="text-[#b38b3d]">Every dimension.</i>
            </h2>

            <div className="mt-9 h-px w-20 bg-[#b38b3d]" />
          </div>

          <div className="max-w-2xl lg:pl-12">
            <p className="text-lg font-light leading-9 text-[#102b50] md:text-xl">
              Diagnostic imaging plays an important role in understanding
              dental structures and supporting informed treatment planning.
            </p>

            <p className="mt-7 text-sm leading-8 text-[#102b50]/60">
              Chennai Dental Scans provides a range of dental imaging
              services, including three-dimensional CBCT scans, OPG,
              lateral cephalometry, other two-dimensional radiographic
              views, airway analysis and implant planning.
            </p>

            <p className="mt-5 text-sm leading-8 text-[#102b50]/60">
              The available scan options accommodate different clinical
              requirements, from an individual tooth or quadrant to
              full-face and both-jaw imaging.
            </p>

            <div className="mt-10 flex items-center gap-4 border-t border-[#102b50]/10 pt-7">
              <span className="font- text-3xl italic text-[#b38b3d]">
                CDS
              </span>
              <span className="h-9 w-px bg-[#b38b3d]/40" />
              <p className="text-[9px] uppercase leading-5 tracking-[0.2em] text-[#102b50]/50">
                Chennai Dental Scans
                <br />
                Kodambakkam, Chennai
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CAPABILITIES */}
      <section className="relative bg-[#eeeae1] px-6 py-24 md:py-32">

        <div className="mx-auto max-w-7xl">

          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-[9px] font-bold uppercase tracking-[0.3em] text-[#a47b36]">
                02 / Imaging capabilities
              </p>

              <h2 className="mt-7 font- text-4xl leading-tight text-[#102b50] md:text-6xl">
                An overview of
                <br />
                <i className="text-[#b38b3d]">our services.</i>
              </h2>
            </div>

            <p className="max-w-sm text-sm leading-8 text-[#102b50]/60">
              A selection of imaging and diagnostic services for
              different dental assessment and planning requirements.
            </p>
          </div>

          <div className="mt-16 grid border-l border-t border-[#cfc6b6] sm:grid-cols-2 lg:grid-cols-4">
            {capabilities.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.number}
                  className="group relative min-h-[270px] border-b border-r border-[#cfc6b6] bg-[#f7f4ed] p-7 transition-all duration-500 hover:bg-[#102b50] md:p-9"
                >
                  <div className="flex items-center justify-between">
                    <span className="font- text-2xl italic text-[#b38b3d] group-hover:text-[#dfbf79]">
                      {item.number}
                    </span>

                    <Icon
                      size={27}
                      strokeWidth={1}
                      className="text-[#b38b3d] transition-transform duration-500 group-hover:rotate-12 group-hover:text-[#dfbf79]"
                    />
                  </div>

                  <div className="mt-14">
                    <h3 className="font- text-2xl text-[#102b50] transition-colors group-hover:text-white">
                      {item.title}
                    </h3>

                    <p className="mt-4 text-xs leading-7 text-[#102b50]/60 transition-colors group-hover:text-white/60">
                      {item.description}
                    </p>
                  </div>

                  <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#d7b56d] transition-all duration-500 group-hover:w-full" />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SERVICES AND PRICING */}
      <section
        id="scan-services"
        className="scroll-mt-24 px-6 py-24 md:py-36"
      >
        <div className="mx-auto max-w-7xl">

          <div className="grid gap-12 lg:grid-cols-[1fr_.65fr] lg:items-end">

            <div>
              <p className="text-[9px] font-bold uppercase tracking-[0.3em] text-[#b38b3d]">
                03 / Investment in diagnostics
              </p>

              <h2 className="mt-7 max-w-2xl font- text-5xl leading-[1.1] text-[#102b50] md:text-7xl">
                Services &
                <br />
                <i className="text-[#b38b3d]">pricing.</i>
              </h2>

              <p className="mt-7 max-w-lg text-sm leading-8 text-[#102b50]/60">
                Explore the published price list for dental imaging
                and diagnostic services at Chennai Dental Scans.
              </p>
            </div>

           
          </div>

          {/* Pricing table */}
          <div className="mt-16 border-y border-[#102b50]/20">

            <div className="hidden grid-cols-[80px_1fr_180px] border-b border-[#102b50]/20 py-5 text-[9px] font-bold uppercase tracking-[0.2em] text-[#102b50]/40 md:grid">
              <span>Ref.</span>
              <span>Imaging procedure</span>
              <span className="text-right">Price (INR)</span>
            </div>

            {services.map((service) => {
              const Icon = service.icon;

              return (
                <div
                  key={service.number}
                  className="group grid gap-5 border-b border-[#102b50]/10 py-8 last:border-b-0 md:grid-cols-[80px_1fr_180px] md:items-center md:py-9"
                >
                  <div className="flex items-center justify-between md:block">
                    <span className="font- text-2xl italic text-[#b38b3d]/70">
                      {service.number}
                    </span>
                    <Icon
                      size={23}
                      strokeWidth={1.1}
                      className="text-[#b38b3d] md:hidden"
                    />
                  </div>

                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="text-[8px] font-bold uppercase tracking-[0.2em] text-[#b38b3d]">
                        {service.category}
                      </span>

                      {service.featured && (
                        <span className="border border-[#b38b3d]/30 px-2 py-1 text-[7px] font-bold uppercase tracking-[0.14em] text-[#b38b3d]">
                          CBCT
                        </span>
                      )}
                    </div>

                    <h3 className="mt-3 font- text-2xl leading-tight text-[#102b50] transition-colors group-hover:text-[#a47b36] md:text-[27px]">
                      {service.title}
                    </h3>

                    <p className="mt-3 max-w-2xl text-xs leading-7 text-[#102b50]/55">
                      {service.description}
                    </p>
                  </div>

                  <div className="flex items-end justify-between border-t border-[#102b50]/10 pt-4 md:block md:border-0 md:pt-0 md:text-right">
                    

                    <span className="font- text-3xl text-[#a47b36]">
                      <span className="mr-1 text-base">₹</span>
                      {service.price}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-8 flex flex-col gap-5 border border-[#b38b3d]/25 bg-[#f2efe8] p-6 md:flex-row md:items-center md:justify-between md:p-8">
            <div>
              <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#b38b3d]">
                Need pricing clarification?
              </p>
              <p className="mt-2 text-sm text-[#102b50]/70">
                Speak directly with Chennai Dental Scans.
              </p>
            </div>

            <a
              href="tel:9884820208"
              className="group inline-flex min-h-[52px] items-center justify-center gap-5 bg-[#102b50] px-7 text-[9px] font-bold uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#b38b3d]"
            >
              Call the scan centre
              <ArrowUpRight
                size={15}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>
          </div>

          {/* <p className="mt-5 text-[10px] leading-6 text-[#102b50]/45">
            Prices are reproduced from the supplied Chennai Dental Scans
            price list. Confirm current pricing, scan protocols, reporting
            charges and any additional charges directly with the centre.
          </p> */}
        </div>
      </section>

      {/* LOCATION */}
      <section className="relative overflow-hidden bg-[#091d36] px-6 py-24 text-white md:py-32">

        <div className="pointer-events-none absolute -right-48 -top-48 h-[700px] w-[700px] rounded-full border border-[#d7b56d]/10" />
        <div className="pointer-events-none absolute -right-28 -top-28 h-[480px] w-[480px] rounded-full border border-white/[0.06]" />

        <div className="relative mx-auto grid max-w-7xl gap-16 lg:grid-cols-[.8fr_1.2fr] lg:items-center">

          <div>
            <p className="text-[9px] font-bold uppercase tracking-[0.3em] text-[#d7b56d]">
              04 / Find the centre
            </p>

            <h2 className="mt-8 font- text-5xl leading-[1.1] md:text-7xl">
              Your next
              <br />
              <i className="text-[#d7b56d]">point of clarity.</i>
            </h2>

            <p className="mt-8 max-w-md text-sm leading-8 text-white/60">
              Visit Chennai Dental Scans in Kodambakkam for enquiries
              about dental imaging, scan appointments and service availability.
            </p>

            <div className="mt-10 flex items-center gap-4">
              <span className="h-px w-12 bg-[#d7b56d]" />
              <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#d7b56d]">
                Kodambakkam, Chennai
              </span>
            </div>
          </div>

          {/* Location card */}
          <div className="relative border border-[#d7b56d]/30 bg-[#102b50] p-7 md:p-12">

            <div className="absolute right-0 top-0 h-20 w-20 border-r border-t border-[#d7b56d]/40" />
            <div className="absolute bottom-0 left-0 h-20 w-20 border-b border-l border-[#d7b56d]/40" />

            <div className="flex items-center gap-5 border-b border-white/15 pb-9">
              <div className="grid h-16 w-16 shrink-0 place-items-center border border-[#d7b56d]/40 text-[#d7b56d]">
                <Building2 size={30} strokeWidth={1} />
              </div>

              <div>
                <p className="text-[8px] font-bold uppercase tracking-[0.25em] text-[#d7b56d]">
                  Service provider
                </p>
                <h3 className="mt-2 font- text-3xl">
                  Chennai Dental Scans
                </h3>
              </div>
            </div>

            <div className="space-y-9 py-9">

              <div className="flex gap-5">
                <MapPin
                  size={20}
                  strokeWidth={1.2}
                  className="mt-1 shrink-0 text-[#d7b56d]"
                />
                <div>
                  <p className="text-[8px] font-bold uppercase tracking-[0.2em] text-white/40">
                    Location
                  </p>
                  <p className="mt-3 text-sm leading-8 text-white/80">
                    #10, Station View Road,
                    <br />
                    Kodambakkam,
                    <br />
                    Chennai, Tamil Nadu – 600024.
                  </p>
                </div>
              </div>

              <div className="flex gap-5">
                <Phone
                  size={19}
                  strokeWidth={1.2}
                  className="mt-1 shrink-0 text-[#d7b56d]"
                />
                <div>
                  <p className="text-[8px] font-bold uppercase tracking-[0.2em] text-white/40">
                    Telephone
                  </p>
                  <a
                    href="tel:9884820208"
                    className="mt-3 inline-block font- text-2xl text-white transition-colors hover:text-[#d7b56d]"
                  >
                    +91 98848 20208
                  </a>
                </div>
              </div>

              <div className="flex gap-5">
                <Scan
                  size={19}
                  strokeWidth={1.2}
                  className="mt-1 shrink-0 text-[#d7b56d]"
                />
                <div>
                  <p className="text-[8px] font-bold uppercase tracking-[0.2em] text-white/40">
                    Appointment information
                  </p>
                  <p className="mt-3 text-xs leading-7 text-white/65">
                    Contact the centre to confirm scan availability
                    and operating hours before visiting.
                  </p>
                </div>
              </div>

            </div>

            <a
              href="https://www.google.com/maps/search/?api=1&query=10+Station+View+Road+Kodambakkam+Chennai+600024"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between border-t border-white/15 pt-7 text-[9px] font-bold uppercase tracking-[0.18em] text-[#d7b56d] transition-colors hover:text-white"
            >
              <span>View directions to the centre</span>
              <Navigation size={17} />
            </a>
          </div>
        </div>
      </section>

      {/* CLOSING CTA */}
      <section className="relative overflow-hidden bg-[#eeeae1] px-6 py-24 md:py-32">

        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#b38b3d]/10" />

        <div className="relative mx-auto max-w-5xl text-center">

          <div className="mx-auto flex items-center justify-center gap-4">
            <span className="h-px w-10 bg-[#b38b3d]" />
            <span className="text-[9px] font-bold uppercase tracking-[0.3em] text-[#a47b36]">
              Chennai Dental Scans
            </span>
            <span className="h-px w-10 bg-[#b38b3d]" />
          </div>

          <h2 className="mt-9 font- text-5xl leading-[1.12] tracking-tight text-[#102b50] md:text-7xl">
            Better understanding
            <br />
            <i className="text-[#b38b3d]">begins with clarity.</i>
          </h2>

          <p className="mx-auto mt-8 max-w-xl text-sm leading-8 text-[#102b50]/60">
            For enquiries about dental scans, diagnostic imaging and
            pricing, connect directly with Chennai Dental Scans.
          </p>

          <div className="mt-11 flex flex-wrap justify-center gap-4">
            <a
              href="tel:9884820208"
              className="group inline-flex min-h-[58px] items-center gap-6 bg-[#102b50] px-8 text-[9px] font-bold uppercase tracking-[0.18em] text-white transition-all hover:bg-[#b38b3d]"
            >
              Enquire about a scan
              <ArrowUpRight
                size={16}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>

            <Link
              href="/contact"
              className="inline-flex min-h-[58px] items-center gap-5 border border-[#102b50]/20 px-8 text-[9px] font-bold uppercase tracking-[0.18em] text-[#102b50] transition-colors hover:border-[#b38b3d] hover:text-[#a47b36]"
            >
              Contact RD Dental Care
              <MoveUpRight size={15} />
            </Link>
          </div>

          <div className="mx-auto mt-16 h-px max-w-2xl bg-gradient-to-r from-transparent via-[#b38b3d]/40 to-transparent" />

          <p className="mt-7 text-[8px] font-semibold uppercase tracking-[0.3em] text-[#102b50]/35">
            Dental imaging · Diagnostic services · Chennai
          </p>
        </div>
      </section>

    </main>
  );
}
