
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.gptpharma.com"),

  title: {
    default:
      "GPT Pharmaceuticals | Pharmaceutical Pellets & Formulation Manufacturer",
    template: "%s | GPT Pharmaceuticals",
  },

  description:
    "GPT Pharmaceuticals is an India-based pharmaceutical manufacturer specializing in pharmaceutical pellets, formulation intermediates, direct-compressible granules, taste masking technologies and advanced drug delivery solutions.",

  alternates: {
    canonical: "https://www.gptpharma.com",
  },

  openGraph: {
    title:
      "GPT Pharmaceuticals | Pharmaceutical Manufacturing Solutions",
    description:
      "Explore GPT Pharmaceuticals' expertise in pharmaceutical pellets, formulation intermediates, DC granules and advanced drug delivery systems.",
    url: "https://www.gptpharma.com",
    siteName: "GPT Pharmaceuticals",
    type: "website",
    locale: "en_IN",
  },

  twitter: {
    card: "summary_large_image",
    title: "GPT Pharmaceuticals",
    description:
      "Specialized pharmaceutical manufacturing and drug delivery solutions from India.",
  },

  robots: {
    index: true,
    follow: true,
  },
};


const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "GPT Pharmaceuticals Pvt. Ltd.",
  url: "https://www.gptpharma.com",
  description:
    "India-based pharmaceutical manufacturer specializing in pharmaceutical pellets, formulation intermediates, direct-compressible granules and advanced drug delivery solutions.",
  email: "mail@gptpharma.com",
  telephone: "+91 404 525 5519",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Plot No 6/3, Road No 11, IDA Nacharam",
    addressLocality: "Hyderabad",
    postalCode: "500076",
    addressRegion: "Telangana",
    addressCountry: "IN",
  },
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body><script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationJsonLd),
        }}
      />
      {children}</body>
    </html>
  );
}
