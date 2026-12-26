
"use client";

import { FaWhatsapp } from "react-icons/fa";

export default function WhatsAppButton() {
  // const phoneNumber = "919150802343";

  // const message = encodeURIComponent(
  //   "Hello RD Dental Care, I would like to know more about your dental treatments and book an appointment."
  // );

  return (
    <a
      // href={`https://wa.me/${phoneNumber}?text=${message}`}
      href={`https://rddental.site.whautomate.com/1/home`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with RD Dental Care on WhatsApp"
      className="fixed bottom-6 right-5 z-[9999] flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_8px_30px_rgba(37,211,102,0.35)] transition-all duration-300 hover:scale-110 hover:shadow-[0_12px_35px_rgba(37,211,102,0.5)] sm:bottom-8 sm:right-8 sm:h-16 sm:w-16"
    >
      <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366] opacity-20" />

      <FaWhatsapp className="relative z-10 text-[32px] sm:text-[36px]" />
    </a>
  );
}
