
import type { Metadata } from "next";
import { MapPin, Phone, Mail } from "lucide-react";
import { clinics } from "@/lib/site";
import SectionTitle from "@/components/SectionTitle";
import ContactForm from "./ContactForm";

export const metadata: Metadata = {
  title: "RD Dental Clinic Locations & Contact Details",
  description:
    "Contact RD Dental to book a dental appointment in Chennai. Visit our clinics in Kodambakkam, Perambur, Rangarajapuram and Guindy for quality dental care.",
  alternates: {
    canonical: "https://www.rddentalcare.com/contact",
  },
};

export default function Contact() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-[#102b50] px-6 py-20 text-white md:py-32">
        <div className="pointer-events-none absolute -right-32 -top-32 h-[450px] w-[450px] rounded-full border border-white/[0.07]" />
        <div className="pointer-events-none absolute -right-20 -top-20 h-[350px] w-[350px] rounded-full border border-[#dfbf79]/10" />

        <div className="relative mx-auto max-w-7xl">
          <div className="text-[10px] font-semibold uppercase tracking-[.25em] text-[#dfbf79]">
            We’re here to help
          </div>

          <h1 className="mt-6 max-w-4xl text-5xl font-light leading-[1.08] tracking-tight md:text-7xl">
            Let’s talk about
            <br />
            <i className="font-normal text-[#dfbf79]">
              your dental care.
            </i>
          </h1>

          <p className="mt-8 max-w-xl text-sm leading-8 text-white/65 md:text-base">
            Whether you are exploring a treatment or planning your next
            appointment, our team is here to help you take the next step
            towards better dental care.
          </p>
        </div>
      </section>

      {/* CONTACT CONTENT */}
      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-20 md:grid-cols-[1.15fr_.85fr] md:gap-16 md:py-28">
        {/* CONTACT FORM */}
        <div>
          <SectionTitle
            eyebrow="Send an enquiry"
            title="How may we assist you?"
            description="Share your details and our team will receive your enquiry directly. We’ll be able to follow up using the contact information you provide."
          />

          <div className="mt-10 border border-[#102b50]/[0.06] bg-[#f2efe8] p-6 md:p-10">
            <ContactForm />
          </div>

          <p className="mt-5 text-[11px] leading-6 text-[#102b50]/50">
            Your information will be used to respond to your enquiry and
            coordinate your appointment.
          </p>
        </div>

        {/* CLINIC DETAILS */}
        <div>
          <div className="relative overflow-hidden bg-[#102b50] p-7 text-white md:p-9">
            <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full border border-white/[0.08]" />

            <div className="relative">
              <div className="text-[10px] font-semibold uppercase tracking-[.2em] text-[#dfbf79]">
                Contact directly
              </div>

              <h2 className="mt-4 text-3xl font-light tracking-tight">
                Choose a clinic.
              </h2>

              <p className="mt-3 text-xs leading-6 text-white/55">
                Find your preferred location and contact the clinic directly.
              </p>

              <div className="mt-9 space-y-7">
                {clinics.map((c) => (
                  <div
                    key={c.branch}
                    className="border-b border-white/15 pb-7 last:border-b-0 last:pb-0"
                  >
                    <h3 className="text-xl font-light tracking-tight">
                      {c.branch}
                    </h3>

                    <p className="mt-4 flex gap-3 text-xs leading-6 text-white/65">
                      <MapPin
                        size={16}
                        className="mt-1 shrink-0 text-[#dfbf79]"
                      />
                      <span>{c.address}</span>
                    </p>

                    <div className="mt-3 flex gap-3 text-xs text-white/75">
                      <Phone
                        size={15}
                        className="mt-0.5 shrink-0 text-[#dfbf79]"
                      />
                      <div className="flex flex-wrap gap-x-2 gap-y-1">
                        {c.phones.map((phone, index) => (
                          <span key={`${phone}-${index}`}>
                            {index > 0 && <span className="mr-2">·</span>}
                            <a
                              href={`tel:${phone.replace(/[^\d+]/g, "")}`}
                              className="transition-colors hover:text-[#dfbf79]"
                            >
                              {phone}
                            </a>
                          </span>
                        ))}
                      </div>
                    </div>

                    <p className="mt-3 flex gap-3 text-xs text-white/75">
                      <Mail
                        size={15}
                        className="mt-0.5 shrink-0 text-[#dfbf79]"
                      />
                      <a
                        href={`mailto:${c.email}`}
                        className="break-all transition-colors hover:text-[#dfbf79]"
                      >
                        {c.email}
                      </a>
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6 border border-[#b38b3d]/25 bg-[#fbfaf7] p-7">
            <div className="text-[10px] font-semibold uppercase tracking-[.2em] text-[#b38b3d]">
              A thoughtful first step
            </div>
            <p className="mt-3 text-sm leading-7 text-[#102b50]/70">
              Have a question about a treatment or appointment? Send us
              an enquiry and let our team guide you through the next step.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
