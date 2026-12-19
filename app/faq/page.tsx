"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Search, Plus, MessageCircle } from "lucide-react";
import { serviceContent } from "@/lib/service-content";

const categories = [
  { label: "All questions", value: "all" },
  { label: "Dental Implants", value: "dental-implants" },
  { label: "Cosmetic Dentistry", value: "cosmetic-dentistry" },
  { label: "Laser Dentistry", value: "laser-dentistry" },
  { label: "Digital Dentistry", value: "digital-dentistry" },
  { label: "Root Canal", value: "root-canal-treatment" },
  { label: "Clear Aligners", value: "clear-aligners" },
  { label: "Veneers", value: "veneers" },
  { label: "Oral Surgery", value: "oral-surgery" },
  { label: "Orthodontics", value: "orthodontics" },
  { label: "Children's Dentistry", value: "pediatric-dentistry" },
  { label: "Gum Treatment", value: "periodontics" },
  { label: "Restorative Dentistry", value: "restorative-dentistry" },
];

export default function FAQPage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [search, setSearch] = useState("");

  const questions = useMemo(() => {
    return serviceContent.flatMap((service) =>
      service.faqs.map((faq) => ({
        ...faq,
        category: service.slug,
        categoryName: service.shortName,
        serviceUrl: `/services/${service.slug}`,
      }))
    );
  }, []);

  const filteredQuestions = questions.filter((faq) => {
    const matchesCategory =
      activeCategory === "all" || faq.category === activeCategory;

    const searchText = `${faq.question} ${faq.answer} ${faq.categoryName}`.toLowerCase();
    const matchesSearch = searchText.includes(search.toLowerCase().trim());

    return matchesCategory && matchesSearch;
  });

  return (
    <main className="overflow-hidden bg-[#fbfaf7] text-[#102b50]">
      {/* HERO */}
      <section className="relative overflow-hidden bg-[#071a32] px-6 pb-24 pt-44 text-white md:px-12 md:pb-32 md:pt-52">
        <div className="pointer-events-none absolute -right-32 -top-36 h-[500px] w-[500px] rounded-full border border-white/10" />
        <div className="pointer-events-none absolute -right-16 -top-20 h-[360px] w-[360px] rounded-full border border-[#d7b56d]/20" />

        <div className="relative mx-auto max-w-7xl">
          <div className="mb-8 flex items-center gap-3">
            <span className="h-px w-10 bg-[#d7b56d]" />
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#dfbf79]">
              RD Dental Care · Patient Information
            </span>
          </div>

          <h1 className="max-w-4xl text-5xl font-medium leading-[1.04] tracking-[-0.055em] md:text-7xl lg:text-[88px]">
            Good decisions begin with{" "}
            <span className="font-light italic text-[#dfbf79]">clarity.</span>
          </h1>

          <p className="mt-8 max-w-2xl text-base leading-8 text-white/65 md:text-lg">
            Find helpful answers about dental treatments, appointments,
            oral health and what to expect during your care journey.
          </p>

          <div className="mt-14 flex flex-wrap gap-8 border-t border-white/15 pt-7">
            <div>
              <p className="text-2xl font-medium text-[#dfbf79]">01</p>
              <p className="mt-2 text-xs text-white/55">Explore your questions</p>
            </div>
            <div>
              <p className="text-2xl font-medium text-[#dfbf79]">02</p>
              <p className="mt-2 text-xs text-white/55">Understand your options</p>
            </div>
            <div>
              <p className="text-2xl font-medium text-[#dfbf79]">03</p>
              <p className="mt-2 text-xs text-white/55">Speak with our team</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ SEARCH */}
      <section className="mx-auto max-w-[1440px] px-6 py-20 md:px-12 md:py-28 lg:px-20">
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#a47d38]">
            How can we help?
          </span>
          <h2 className="mt-5 text-4xl font-medium tracking-[-0.045em] md:text-5xl">
            Find the answer you need.
          </h2>
          <p className="mt-5 text-sm leading-7 text-[#102b50]/60">
            Search by treatment, symptom or question. Select a topic below
            to explore answers from our patient information library.
          </p>

          <div className="relative mt-10">
            <Search
              size={19}
              className="absolute left-5 top-1/2 -translate-y-1/2 text-[#a47d38]"
            />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search your dental question..."
              className="h-16 w-full border border-[#102b50]/15 bg-white pl-14 pr-5 text-sm outline-none transition placeholder:text-[#102b50]/35 focus:border-[#b38b3d]"
              aria-label="Search frequently asked questions"
            />
          </div>
        </div>

        {/* CATEGORY FILTER */}
        <div className="mt-14 flex flex-wrap justify-center gap-2">
          {categories.map((category) => (
            <button
              key={category.value}
              onClick={() => setActiveCategory(category.value)}
              className={`border px-4 py-3 text-[10px] font-bold uppercase tracking-[0.12em] transition ${
                activeCategory === category.value
                  ? "border-[#102b50] bg-[#102b50] text-white"
                  : "border-[#102b50]/15 bg-transparent text-[#102b50]/65 hover:border-[#b38b3d] hover:text-[#102b50]"
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>

        {/* RESULTS */}
        <div className="mx-auto mt-16 max-w-5xl">
          <div className="mb-7 flex items-center justify-between border-b border-[#102b50]/15 pb-5">
            <p className="text-sm text-[#102b50]/60">
              Showing <strong className="text-[#102b50]">{filteredQuestions.length}</strong> questions
            </p>
            <button
              onClick={() => {
                setSearch("");
                setActiveCategory("all");
              }}
              className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#a47d38] hover:text-[#102b50]"
            >
              Reset filters
            </button>
          </div>

          {filteredQuestions.length > 0 ? (
            <div className="divide-y divide-[#102b50]/15 border-y border-[#102b50]/15">
              {filteredQuestions.map((faq, index) => (
                <details key={`${faq.category}-${faq.question}`} className="group py-7">
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-5">
                    <div>
                      <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#a47d38]">
                        {faq.categoryName}
                      </span>
                      <h3 className="mt-3 text-base font-semibold leading-7 md:text-lg">
                        {faq.question}
                      </h3>
                    </div>
                    <span className="mt-2 flex h-8 w-8 shrink-0 items-center justify-center border border-[#102b50]/15 text-[#a47d38] transition group-open:rotate-45 group-open:border-[#b38b3d]">
                      <Plus size={17} />
                    </span>
                  </summary>

                  <div className="max-w-3xl pb-2 pl-0 pt-5 md:pl-1">
                    <p className="text-sm leading-8 text-[#102b50]/65">
                      {faq.answer}
                    </p>
                    <Link
                      href={faq.serviceUrl}
                      className="mt-5 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.15em] text-[#a47d38] transition hover:text-[#102b50]"
                    >
                      Explore {faq.categoryName}
                      <ArrowUpRight size={14} />
                    </Link>
                  </div>
                </details>
              ))}
            </div>
          ) : (
            <div className="py-20 text-center">
              <MessageCircle className="mx-auto text-[#b38b3d]" size={32} />
              <h3 className="mt-6 text-xl font-semibold">No matching questions found.</h3>
              <p className="mt-3 text-sm text-[#102b50]/55">
                Try another search term or choose a different treatment category.
              </p>
              <button
                onClick={() => {
                  setSearch("");
                  setActiveCategory("all");
                }}
                className="mt-7 text-xs font-bold uppercase tracking-widest text-[#a47d38]"
              >
                Clear search
              </button>
            </div>
          )}
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="bg-[#f1eee7] px-6 py-18 md:px-12 md:py-28">
        <div className="mx-auto grid max-w-[1200px] items-center gap-10 md:grid-cols-[1fr_auto]">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#a47d38]">
              Still have a question?
            </span>
            <h2 className="mt-5 max-w-2xl text-4xl font-medium leading-tight tracking-[-0.045em] md:text-5xl">
              Some answers are best discussed with a dentist.
            </h2>
            <p className="mt-5 max-w-xl text-sm leading-8 text-[#102b50]/60">
              Every smile is different. Contact our team to arrange a
              consultation and discuss your individual dental needs.
            </p>
          </div>

          <Link
            href="/contact"
            className="group inline-flex items-center justify-center gap-5 bg-[#102b50] px-8 py-5 text-xs font-bold uppercase tracking-[0.15em] text-white transition hover:bg-[#b38b3d]"
          >
            Contact RD Dental Care
            <ArrowRight size={16} className="transition group-hover:translate-x-1" />
          </Link>
        </div>
      </section>
    </main>
  );
}