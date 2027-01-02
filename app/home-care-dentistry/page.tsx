import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  HeartHandshake,
  House,
  CalendarCheck,
} from "lucide-react";
import CTA from "@/components/CTA";
export const metadata: Metadata = {
  title: "Home Care Dentistry",
  description:
    "Explore home care dental services from RD Dental Care in Chennai. Contact the clinic to discuss home visit requirements.",
};
export default function HomeCare() {
  return (
    <>
      <section className="bg-[#102b50] px-6 py-18 text-white md:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="text-[10px] uppercase tracking-[.25em] text-[#dfbf79]">
            Care for your smile
          </div>
          <h1 className="mt-6 max-w-4xl  text-5xl leading-tight md:text-7xl">
            Professional dental care,
            <br />
            <i className="text-[#dfbf79]">closer to home.</i>
          </h1>
          <p className="mt-8 max-w-2xl text-sm leading-7 text-white/65">
            We offer home care dental services designed to bring professional
            dental care directly to you. Contact the clinic to discuss your
            requirements and service availability.
          </p>
          <Link
            href="/contact"
            className="mt-10 inline-flex items-center gap-5 bg-[#bd984f] px-7 py-5 text-[10px] font-bold uppercase tracking-widest"
          >
            Discuss a home visit <ArrowUpRight size={15} />
          </Link>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-6 py-18 md:py-32">
        <div className="grid gap-12 md:grid-cols-2 md:items-center">
          <div
            className="min-h-[450px] bg-cover bg-center"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=1300&q=85')",
            }}
          />
          <div>
            <div className="text-[10px] uppercase tracking-[.2em] text-[#cfa216]">
              Home care dentistry
            </div>
            <h2 className="mt-5  text-4xl leading-tight text-[#102b50]">
              Care designed around access and comfort.
            </h2>
            <p className="mt-6 text-sm leading-7 text-[#68768a]">
              Home care dental services are intended to make professional dental
              care more accessible for patients who may benefit from a home
              visit. Availability, the type of care possible and suitability are
              confirmed by the clinic team.
            </p>
            <div className="mt-9 space-y-5">
              {[
                { i: House, t: "Discuss your location and needs" },
                { i: HeartHandshake, t: "Understand available care options" },
                {
                  i: CalendarCheck,
                  t: "Coordinate a suitable visit, if available",
                },
              ].map(({ i: Icon, t }) => (
                <div
                  key={t}
                  className="flex items-center gap-4 text-sm text-[#344c6a]"
                >
                  <Icon size={20} className="text-[#b38b3d]" />
                  {t}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <CTA />
    </>
  );
}
