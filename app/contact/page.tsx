
import type { Metadata } from "next";
import ContactClient from "./ContactClient";

export const metadata: Metadata = {
  title: "Contact GPT Pharmaceuticals | Business & Product Enquiries",
  description:
    "Contact GPT Pharmaceuticals Pvt. Ltd. in Hyderabad, India, for pharmaceutical pellets, formulation intermediates, DC granules and international business enquiries.",

  alternates: {
    canonical: "https://www.gptpharma.com/contact",
  },

  openGraph: {
    title: "Contact GPT Pharmaceuticals",
    description:
      "Connect with GPT Pharmaceuticals for pharmaceutical product enquiries and global business partnerships.",
    url: "https://www.gptpharma.com/contact",
    siteName: "GPT Pharmaceuticals",
    type: "website",
  },
};

export default function ContactPage() {
  return <ContactClient />;
}

