import type { Metadata } from "next";
import { Fraunces, Source_Sans_3 } from "next/font/google";
import Script from "next/script";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { MobileBar } from "@/components/MobileBar";
import { TrackingBoot } from "@/components/TrackingBoot";
import { site } from "@/config/site";
import { localBusinessJsonLd, webSiteJsonLd } from "@/lib/jsonld";
import "./globals.css";

const gaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim() ?? "";
const gaEnabled = /^G-[A-Z0-9]+$/.test(gaId);

const sourceSans = Source_Sans_3({
  variable: "--font-source-sans",
  subsets: ["latin"],
  display: "swap",
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Crawl Space Encapsulation in Fort Mill, SC",
    template: "%s",
  },
  description:
    "Crawl space encapsulation and repair for Fort Mill, Rock Hill, and nearby towns. Book a free moisture inspection with humidity and wood-moisture notes.",
  alternates: { canonical: site.url },
  openGraph: {
    title: "Crawl Space Encapsulation in Fort Mill, SC",
    description:
      "Crawl space encapsulation and repair for Fort Mill, Rock Hill, and nearby towns. Book a free moisture inspection with humidity and wood-moisture notes.",
    url: site.url,
    siteName: site.name,
    locale: "en_US",
    type: "website",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Fort Mill Crawl Space" }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/og.jpg"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${sourceSans.variable} ${fraunces.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <JsonLd data={localBusinessJsonLd()} />
        <JsonLd data={webSiteJsonLd()} />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <MobileBar />
        <TrackingBoot />
        {gaEnabled ? (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
            <Script id="ga4" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${gaId}');`}
            </Script>
          </>
        ) : null}
      </body>
    </html>
  );
}
