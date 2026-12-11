
import type { Metadata } from "next";
import ProductsClient from "./ProductsClient";

export const metadata: Metadata = {
  title: "Pharmaceutical Product Portfolio | GPT Pharmaceuticals",
  description:
    "Explore GPT Pharmaceuticals' portfolio of pharmaceutical pellets and direct-compressible granules, including product strengths, pharmacopoeia standards and documentation status.",

  alternates: {
    canonical: "https://www.gptpharma.com/products",
  },

  openGraph: {
    title: "Pharmaceutical Product Portfolio | GPT Pharmaceuticals",
    description:
      "Discover GPT Pharmaceuticals' specialized pharmaceutical pellets and DC granules for global pharmaceutical businesses.",
    url: "https://www.gptpharma.com/products",
    siteName: "GPT Pharmaceuticals",
    type: "website",
  },
};

export default function ProductsPage() {
  return <ProductsClient />;
}
