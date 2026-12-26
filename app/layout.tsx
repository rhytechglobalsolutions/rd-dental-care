
import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import { Manrope } from "next/font/google";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const siteUrl = "https://www.rddentalcare.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default:
      "RD Dental Care Chennai | Expert Dentists & Complete Dental Care",
    template: "%s | RD Dental Care Chennai",
  },

  description:
    "Discover trusted dental care in Chennai at RD Dental Care and GV Dental Care. Explore dental implants, orthodontics, clear aligners, root canal treatment, cosmetic dentistry and family dental care across four clinic locations. Established in 2008.",

  applicationName: "RD Dental Care",

  keywords: [
    "RD Dental Care",
    "best dental clinic in Chennai",
    "dentist in Chennai",
    "dental clinic Chennai",
    "experienced dentists in Chennai",
    "dental implants Chennai",
    "root canal treatment Chennai",
    "orthodontist Chennai",
    "clear aligners Chennai",
    "braces treatment Chennai",
    "cosmetic dentistry Chennai",
    "teeth whitening Chennai",
    "smile makeover Chennai",
    "family dental care Chennai",
    "GV Dental Care",
    "Dr Santhosh Kumar dentist",
    "Dr Nandhini dentist",
  ],

  authors: [{ name: "RD Dental Care" }],
  creator: "RD Dental Care",
  publisher: "RD Dental Care",

  alternates: {
    canonical: "/",
  },

  verification: {
    google: "U0hRHgLnYVq05Pr6w-VbGZQLsqBTu77n5QZUKdGwaTY",
  },

  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: "RD Dental Care",
    title:
      "RD Dental Care Chennai | Expert Dentists & Complete Dental Care",
    description:
      "Your trusted destination for comprehensive dental care in Chennai since 2008. Discover expert dental implants, orthodontics, cosmetic dentistry and personalized smile care at RD Dental Care.",
    // Add after creating public/og-image.jpg
    // images: [
    //   {
    //     url: "/og-image.jpg",
    //     width: 1200,
    //     height: 630,
    //     alt: "RD Dental Care - Expert Dental Care in Chennai",
    //   },
    // ],
  },

  twitter: {
    card: "summary_large_image",
    title: "RD Dental Care Chennai | Expert Dental Care",
    description:
      "Comprehensive dental care in Chennai since 2008. Explore dental implants, orthodontics, smile makeovers and more.",
    // images: ["/og-image.jpg"],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  category: "healthcare",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        {/* Google Tag Manager */}
        <Script
          id="google-tag-manager"
          strategy="afterInteractive"
        >
          {`
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','GTM-TKMDXMJL');
          `}
        </Script>
      </head>

      <body className={`${manrope.variable} font-sans`}>
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-TKMDXMJL"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
            title="Google Tag Manager"
          />
        </noscript>

        <Header />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
