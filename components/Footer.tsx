import Image from "next/image";
import Link from "next/link";
import { clinics, services } from "@/lib/site";
export default function Footer() {
  return (
    <footer className="bg-[#0c2342] text-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-[1.25fr_.8fr_.8fr_1.2fr]">
        <div>
          <div className="inline-block bg-white p-2">
            <Image
              src="/images/RD_Dental_Care-Logo.png"
              alt="RD Dental Care"
              width={200}
              height={100}
              className="h-auto w-20"
            />
          </div>
          <p className="mt-6 max-w-sm text-sm leading-7 text-white/65">
            A legacy of compassionate dental care, clinical experience and
            continuous learning. RD Dental Care and GV Dental Care, Chennai.
          </p>
          <div className="mt-6 text-[10px] uppercase tracking-[.2em] text-[#d7b56d]">
            15+ Years of Experience · Established 2008
          </div>
        </div>
        <div>
          <h3 className="mb-5 text-xs font-bold uppercase tracking-[.2em] text-[#d7b56d]">
            Explore
          </h3>
          {[
            ["Our Story", "/about"],
            ["Our Team", "/team"],
            ["Our Clinics", "/clinics"],
            ["RD Dental Academy", "/academy"],
            ["Contact", "/contact"],
          ].map((x) => (
            <Link
              key={x[0]}
              href={x[1]}
              className="mb-3 block text-sm text-white/70 transition hover:text-white"
            >
              {x[0]}
            </Link>
          ))}
        </div>
        <div>
          <h3 className="mb-5 text-xs font-bold uppercase tracking-[.2em] text-[#d7b56d]">
            Treatments
          </h3>
          {services.slice(0, 7).map((s) => (
            <Link
              key={s.slug}
              href={`/services/${s.slug}`}
              className="mb-3 block text-sm text-white/70 transition hover:text-white"
            >
              {s.name}
            </Link>
          ))}
          <Link
            href="/services"
            className="mt-2 block text-xs font-bold uppercase tracking-widest text-[#d7b56d]"
          >
            View all treatments →
          </Link>
        </div>
        <div>
          <h3 className="mb-5 text-xs font-bold uppercase tracking-[.2em] text-[#d7b56d]">
            Visit us
          </h3>
          {clinics.map((c) => (
            <div key={c.branch} className="mb-4">
              <p className="text-sm font-semibold">{c.branch}</p>
              <p className="mt-1 text-xs leading-5 text-white/55">
                {c.address}
              </p>
              <a
                href={`tel:${c.phones[0].replaceAll(" ", "")}`}
                className="mt-1 block text-xs text-[#d7b56d]"
              >
                {c.phones.join(" · ")}
              </a>
            </div>
          ))}
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 px-6 py-5 text-[10px] tracking-wider text-white/45 md:flex-row">
          <span>
            © {new Date().getFullYear()} RD Dental Care. All
            rights reserved.
          </span>
          <span>RD Dental Care · GV Dental Care · Chennai</span>
        </div>
      </div>
    </footer>
  );
}
