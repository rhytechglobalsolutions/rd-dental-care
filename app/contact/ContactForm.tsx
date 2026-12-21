
"use client";

import { FormEvent, useState } from "react";
import { ArrowUpRight, CheckCircle2, Loader2 } from "lucide-react";
import { clinics } from "@/lib/site";

type FormData = {
  name: string;
  email: string;
  phone: string;
  branch: string;
  subject: string;
  message: string;
  website: string;
};

const initialForm: FormData = {
  name: "",
  email: "",
  phone: "",
  branch: "",
  subject: "",
  message: "",
  website: "",
};

const inputClass =
  "w-full border-b border-[#102b50]/20 bg-transparent py-4 text-sm text-[#102b50] outline-none transition-colors placeholder:text-[#102b50]/40 focus:border-[#b38b3d]";

export default function ContactForm() {
  const [form, setForm] = useState<FormData>(initialForm);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  const updateField = (field: keyof FormData, value: string) => {
    setForm((previous) => ({ ...previous, [field]: value }));
    setStatus(null);
  };

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setStatus(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Unable to send your enquiry.");
      }

      setStatus({
        type: "success",
        message:
          "Thank you for contacting RD Dental Care. Your enquiry has been received successfully.",
      });

      setForm(initialForm);
    } catch (error) {
      setStatus({
        type: "error",
        message:
          error instanceof Error
            ? error.message
            : "Something went wrong. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-9">
      <div className="grid gap-x-10 gap-y-7 md:grid-cols-2">
        {/* Name */}
        <div>
          <label htmlFor="name" className="text-[10px] font-semibold uppercase tracking-[.18em] text-[#102b50]">
            Your Name *
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            required
            maxLength={100}
            value={form.name}
            onChange={(e) => updateField("name", e.target.value)}
            placeholder="Enter your full name"
            className={inputClass}
          />
        </div>

        {/* Email */}
        <div>
          <label htmlFor="email" className="text-[10px] font-semibold uppercase tracking-[.18em] text-[#102b50]">
            Email Address *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={254}
            value={form.email}
            onChange={(e) => updateField("email", e.target.value)}
            placeholder="Your email address"
            className={inputClass}
          />
        </div>

        {/* Phone */}
        <div>
          <label htmlFor="phone" className="text-[10px] font-semibold uppercase tracking-[.18em] text-[#102b50]">
            Phone Number *
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            required
            maxLength={30}
            value={form.phone}
            onChange={(e) => updateField("phone", e.target.value)}
            placeholder="Your contact number"
            className={inputClass}
          />
        </div>

        {/* Branch selection */}
        <div>
          <label htmlFor="branch" className="text-[10px] font-semibold uppercase tracking-[.18em] text-[#102b50]">
            Preferred Clinic *
          </label>
          <select
            id="branch"
            name="branch"
            required
            value={form.branch}
            onChange={(e) => updateField("branch", e.target.value)}
            className={`${inputClass} cursor-pointer`}
          >
            <option value="">Select your preferred clinic</option>
            {clinics.map((clinic) => (
              <option key={clinic.branch} value={clinic.branch}>
                {clinic.branch}
              </option>
            ))}
          </select>
        </div>

        {/* Subject */}
        <div className="md:col-span-2">
          <label htmlFor="subject" className="text-[10px] font-semibold uppercase tracking-[.18em] text-[#102b50]">
            Treatment / Subject
          </label>
          <select
            id="subject"
            name="subject"
            value={form.subject}
            onChange={(e) => updateField("subject", e.target.value)}
            className={`${inputClass} cursor-pointer`}
          >
            <option value="">Select an enquiry type</option>
            <option value="Dental Implants">Dental Implants</option>
            <option value="Cosmetic Dentistry">Cosmetic Dentistry</option>
            <option value="Clear Aligners">Clear Aligners</option>
            <option value="Root Canal Treatment">Root Canal Treatment</option>
            <option value="Laser Dentistry">Laser Dentistry</option>
            <option value="General Consultation">General Consultation</option>
            <option value="Other">Other</option>
          </select>
        </div>
      </div>

      {/* Message */}
      <div>
        <label htmlFor="message" className="text-[10px] font-semibold uppercase tracking-[.18em] text-[#102b50]">
          Your Message *
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          required
          maxLength={5000}
          value={form.message}
          onChange={(e) => updateField("message", e.target.value)}
          placeholder="Tell us how we can help you..."
          className={`${inputClass} resize-none`}
        />
      </div>

      {/* Honeypot */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="website">Leave this field empty</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={(e) => updateField("website", e.target.value)}
        />
      </div>

      {/* Feedback */}
      {status && (
        <div
          role="status"
          aria-live="polite"
          className={`flex items-start gap-3 border p-4 text-sm ${
            status.type === "success"
              ? "border-green-700/20 bg-green-50 text-green-800"
              : "border-red-700/20 bg-red-50 text-red-700"
          }`}
        >
          {status.type === "success" && (
            <CheckCircle2 size={19} className="mt-0.5 shrink-0" />
          )}
          <p>{status.message}</p>
        </div>
      )}

      {/* Submit */}
      <button
        type="submit"
        disabled={loading}
        className="group inline-flex min-h-[58px] w-full cursor-pointer items-center justify-center gap-5 bg-[#f4c947] px-8 py-5 text-[10px] font-bold uppercase tracking-[.2em] text-[#071a32] transition-all duration-300 hover:bg-[#f4c947] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        {loading ? (
          <>
            <Loader2 size={17} className="animate-spin" />
            Sending Enquiry...
          </>
        ) : (
          <>
            Send Your Enquiry
            <ArrowUpRight
              size={17}
              className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </>
        )}
      </button>
    </form>
  );
}
