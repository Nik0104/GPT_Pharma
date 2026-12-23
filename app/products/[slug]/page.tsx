
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProductDetailClient from "./ProductDetailClient";

// Product JSON imports
import itraconazole from "@/data/products/itraconazole-pellets.json";
import pancreatin from "@/data/products/pancreatin-pellets.json";
import tamsulosin from "@/data/products/tamsulosin-hcl-sr-pellets.json";
import mesalamine from "@/data/products/mesalamine-retard-granules.json";
import mebeverine from "@/data/products/mebeverine-hcl-sr-pellets.json";
import venlafaxine from "@/data/products/venlafaxine-hcl-sr-pellets.json";
import duloxetine from "@/data/products/duloxetine-pellets.json";
import omeprazole from "@/data/products/omeprazole-pellets.json";
import esomeprazole from "@/data/products/esomeprazole-pellets.json";
import lansoprazole from "@/data/products/lansoprazole-pellets.json";
import pantoprazole from "@/data/products/pantoprazole-pellets.json";
import rabeprazole from "@/data/products/rabeprazole-pellets.json";
import folicAcid from "@/data/products/folic-acid-pellets.json";
import driedFerrousSulphate from "@/data/products/dried-ferrous-sulphate-pellets.json";
import diclofenacSodium from "@/data/products/diclofenac-sodium-sr-pellets.json";
import orlistat from "@/data/products/orlistat-pellets.json";
import aspirin from "@/data/products/aspirin-pellets.json";
import phenazopyridine from "@/data/products/phenazopyridine-hcl-dc-granules.json";
import diclofenacPotassium from "@/data/products/diclofenac-potassium-sr-pellets.json";
import dexlansoprazole from "@/data/products/dexlansoprazole-ddr-pellets.json";
import propiverine from "@/data/products/propiverine-hcl-pellets.json";

// Product registry
const products = {
  "itraconazole-pellets": itraconazole,
  "pancreatin-pellets": pancreatin,
  "tamsulosin-hcl-sr-pellets": tamsulosin,
  "mesalamine-retard-granules": mesalamine,
  "mebeverine-hcl-sr-pellets": mebeverine,
  "venlafaxine-hcl-sr-pellets": venlafaxine,
  "duloxetine-pellets": duloxetine,
  "omeprazole-pellets": omeprazole,
  "esomeprazole-pellets": esomeprazole,
  "lansoprazole-pellets": lansoprazole,
  "pantoprazole-pellets": pantoprazole,
  "rabeprazole-pellets": rabeprazole,
  "folic-acid-pellets": folicAcid,
  "dried-ferrous-sulphate-pellets": driedFerrousSulphate,
  "diclofenac-sodium-sr-pellets": diclofenacSodium,
  "orlistat-pellets": orlistat,
  "aspirin-pellets": aspirin,
  "phenazopyridine-hcl-dc-granules": phenazopyridine,
  "diclofenac-potassium-sr-pellets": diclofenacPotassium,
  "dexlansoprazole-ddr-pellets": dexlansoprazole,
  "propiverine-hcl-pellets": propiverine,
} as const;

type Props = {
  params: Promise<{ slug: string }>;
};

export const instant = false;

export function generateStaticParams() {
  return Object.keys(products).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { slug } = await params;

  const product = products[slug as keyof typeof products];

  if (!product) {
    return {
      title: "Product Not Found | GPT Pharmaceuticals",
    };
  }

  return {
    title: product.seo.title,
    description: product.seo.description,
    alternates: {
      canonical: `https://www.gptpharma.com/products/${slug}`,
    },
    openGraph: {
      title: product.seo.title,
      description: product.seo.description,
      url: `https://www.gptpharma.com/products/${slug}`,
      siteName: "GPT Pharmaceuticals",
      type: "website",
    },
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;

  const product = products[slug as keyof typeof products];

  if (!product) {
    notFound();
  }

  return <ProductDetailClient product={product} />;
}
