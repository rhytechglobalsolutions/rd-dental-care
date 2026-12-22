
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

export const metadata: Metadata = {
  metadataBase: new URL("https://www.rddentalcare.com"),

  title: {
    default: "RD Dental Care | Dr. Santhosh Dental Organization",
    template: "%s | RD Dental Care",
  },

  description:
    "RD Dental Care and GV Dental Care offer comprehensive dental care across four clinic locations in Chennai. Established in 2008.",

  verification: {
    google: "U0hRHgLnYVq05Pr6w-VbGZQLsqBTu77n5QZUKdGwaTY",
  },

  openGraph: {
    title: "RD Dental Care | Dr. Santhosh Dental Organization",
    description: "Thoughtful dental care in Chennai since 2008.",
    url: "https://www.rddentalcare.com",
    siteName: "RD Dental Care",
    type: "website",
  },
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
