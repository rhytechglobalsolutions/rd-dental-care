import type { Metadata } from "next";
import { MapPin, Phone, Mail } from "lucide-react";
import { clinics } from "@/lib/site";
import SectionTitle from "@/components/SectionTitle";
import ContactForm from "./ContactForm";
export const metadata: Metadata = {
  title: "Contact & Appointments",
  description:
    "Contact RD Dental Care and GV Dental Care in Chennai to enquire about appointments and dental services.",
};
export default function Contact() {
  return (
    <>
      <section className="bg-[#102b50] px-6 py-18 text-white md:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="text-[10px] uppercase tracking-[.25em] text-[#dfbf79]">
            We’re here to help
          </div>
          <h1 className="mt-6 max-w-4xl  text-5xl leading-tight md:text-7xl">
            Let’s talk about
            <br />
            <i className="text-[#dfbf79]">your dental care.</i>
          </h1>
          <p className="mt-8 max-w-xl text-sm leading-7 text-white/65">
            Call your preferred clinic or send an enquiry. Our team will help
            you with the next step.
          </p>
        </div>
      </section>
      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-20 md:grid-cols-[1.15fr_.85fr] md:py-28">
        <div>
          <SectionTitle
            eyebrow="Send an enquiry"
            title="How may we assist you?"
            description="Share a few details and your device’s email application will prepare an enquiry for the clinic."
          />
          <div className="mt-10 bg-[#f2efe8] p-6 md:p-9">
            <ContactForm />
          </div>
        </div>
        <div>
          <div className="bg-[#102b50] p-8 text-white">
            <div className="text-[10px] uppercase tracking-[.2em] text-[#dfbf79]">
              Contact directly
            </div>
            <h2 className="mt-4  text-3xl">Choose a clinic.</h2>
            <div className="mt-8 space-y-7">
              {clinics.map((c) => (
                <div key={c.branch} className="border-b border-white/15 pb-6">
                  <h3 className=" text-xl">{c.branch}</h3>
                  <p className="mt-3 flex gap-3 text-xs leading-6 text-white/60">
                    <MapPin
                      size={16}
                      className="mt-1 shrink-0 text-[#dfbf79]"
                    />
                    {c.address}
                  </p>
                  <p className="mt-3 flex gap-3 text-xs text-white/75">
                    <Phone size={15} className="shrink-0 text-[#dfbf79]" />
                    {c.phones.join(" · ")}
                  </p>
                  <p className="mt-2 flex gap-3 text-xs text-white/75">
                    <Mail size={15} className="shrink-0 text-[#dfbf79]" />
                    {c.email}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
