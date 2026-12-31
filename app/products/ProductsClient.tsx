
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Header from "../components/Header/Header";
import styles from "./Product.module.css";


const products = [
  {
    id: 1,
    name: "Pancreatin Pellets",
    slug: "pancreatin-pellets",
    pharmacopoeia: "USP/EP",
    strength: "Not specified",
    category: "Digestive Enzyme",
    status: "Available",
  },
  {
    id: 2,
    name: "Itraconazole Pellets",
    slug: "itraconazole-pellets",
    pharmacopoeia: "USP/BP/IP",
    strength: "20%, 22%, 40%, 44%",
    category: "Anti Fungal",
    status: "Available",
  },
  {
    id: 3,
    name: "Tamsulosin HCl SR Pellets",
    slug: "tamsulosin-hcl-sr-pellets",
    pharmacopoeia: "USP/IH",
    strength: "0.16%, 0.2%",
    category: "Prostatic Hypertrophy",
    status: "Available",
  },
  {
    id: 4,
    name: "Mesalamine Retard Granules (Pellets)",
    slug: "mesalamine-retard-granules",
    pharmacopoeia: "IH",
    strength: "90%, 95%",
    category: "Ulcerative Colitis",
    status: "Under Compilation",
  },
  {
    id: 5,
    name: "Mebeverine HCl SR Pellets",
    slug: "mebeverine-hcl-sr-pellets",
    pharmacopoeia: "IH",
    strength: "60%, 80%",
    category: "Anti spasmodics",
    status: "Available",
  },
  {
    id: 6,
    name: "Venlafaxine HCl SR Pellets",
    slug: "venlafaxine-hcl-sr-pellets",
    pharmacopoeia: "USP",
    strength: "33%",
    category: "Anti Depressant",
    status: "Under Compilation",
  },
  {
    id: 7,
    name: "Duloxetine Pellets",
    slug: "duloxetine-pellets",
    pharmacopoeia: "USP/IH",
    strength: "17%, 20%",
    category: "Anti Depressant",
    status: "Under Compilation",
  },
  {
    id: 8,
    name: "Omeprazole Pellets",
    slug: "omeprazole-pellets",
    pharmacopoeia: "USP/BP/IP",
    strength: "8.5%, 22.5%",
    category: "Anti Ulcer",
    status: "Available",
  },
  {
    id: 9,
    name: "Esomeprazole Pellets",
    slug: "esomeprazole-pellets",
    pharmacopoeia: "USP/BP/IP",
    strength: "22.5%, 24%",
    category: "Anti Ulcer",
    status: "Available",
  },
  {
    id: 10,
    name: "Lansoprazole Pellets",
    slug: "lansoprazole-pellets",
    pharmacopoeia: "USP/BP/IP",
    strength: "8.5%",
    category: "Anti Ulcer",
    status: "Available",
  },
  {
    id: 11,
    name: "Pantoprazole Pellets",
    slug: "pantoprazole-pellets",
    pharmacopoeia: "USP/BP/IP",
    strength: "15%, 30%",
    category: "Anti Ulcer",
    status: "Available",
  },
  {
    id: 12,
    name: "Rabeprazole Pellets",
    slug: "rabeprazole-pellets",
    pharmacopoeia: "USP/BP/IP",
    strength: "15%",
    category: "Anti Ulcer",
    status: "Under Compilation",
  },
  {
    id: 13,
    name: "Folic Acid Pellets",
    slug: "folic-acid-pellets",
    pharmacopoeia: "IH",
    strength: "0.5%",
    category: "Minerals & Vitamins",
    status: "Available",
  },
  {
    id: 14,
    name: "Dried Ferrous Sulphate Pellets",
    slug: "dried-ferrous-sulphate-pellets",
    pharmacopoeia: "IH",
    strength: "55%",
    category: "Minerals & Vitamins",
    status: "Available",
  },
  {
    id: 15,
    name: "Diclofenac Sodium SR Pellets",
    slug: "diclofenac-sodium-sr-pellets",
    pharmacopoeia: "IH",
    strength: "32%, 33%",
    category: "Anti inflammatory",
    status: "Available",
  },
  {
    id: 16,
    name: "Orlistat Pellets",
    slug: "orlistat-pellets",
    pharmacopoeia: "USP/IH",
    strength: "50%",
    category: "Anti Obesity",
    status: "Available",
  },
  {
    id: 17,
    name: "Aspirin Pellets",
    slug: "aspirin-pellets",
    pharmacopoeia: "IH",
    strength: "45%, 60%",
    category: "Anti inflammatory",
    status: "Under Compilation",
  },
  {
    id: 18,
    name: "Phenazopyridine HCl DC Granules",
    slug: "phenazopyridine-hcl-dc-granules",
    pharmacopoeia: "USP",
    strength: "68%",
    category: "Urinary Analgesic",
    status: "Available (USDMF)",
  },
];

const developmentProducts = [
  {
    id: 1,
    name: "Diclofenac Potassium SR Pellets",
    strength: "30%",
    category: "Anti inflammatory",
  },
  {
    id: 2,
    name: "Dexlansoprazole DDR Pellets",
    strength: "17%, 20%, 22.5%",
    category: "Proton pump inhibitors",
  },
  {
    id: 3,
    name: "Propiverine HCl Pellets",
    strength: "11%",
    category: "Anti Muscarinic",
  },
  {
    id: 4,
    name: "Urapidil HCl Pellets",
    strength: "18%",
    category: "Anti Hypertensives",
  },
  {
    id: 5,
    name: "Diphenhydramine HCl Pellets",
    strength: "18%",
    category: "Anti Histamine",
  },
  {
    id: 6,
    name: "Tacrolimus ER Pellets",
    strength: "0.5%, 1%, 5%",
    category: "Immunosuppressant",
  },
  {
    id: 7,
    name: "Ketoprofen SR Pellets",
    strength: "60%, 70%",
    category: "Anti inflammatory",
  },
  {
    id: 8,
    name: "Acitretin Pellets",
    strength: "10%",
    category: "Psoriasis",
  },
  {
    id: 9,
    name: "Pseudoephedrine HCl SR Pellets",
    strength: "45%, 60%",
    category: "Allergies & decongestant",
  },
  {
    id: 10,
    name: "Ambroxol HCl SR Pellets",
    strength: "30%",
    category: "Expectorant",
  },
  {
    id: 11,
    name: "Budesonide EC Pellets",
    strength: "0.88%, 0.9%, 0.35%, 1%, 2%",
    category: "Anti inflammatory",
  },
  {
    id: 12,
    name: "Trimetazidine Pellets",
    strength: "28.5%, 50%, 55%",
    category: "Anti anginal",
  },
];


const categories = [
  "All Products",
  ...Array.from(new Set(products.map((product) => product.category))),
];

export default function ProductsClient() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All Products");

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch =
        product.name.toLowerCase().includes(search.toLowerCase()) ||
        product.category.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        category === "All Products" || product.category === category;

      return matchesSearch && matchesCategory;
    });
  }, [search, category]);

  return (
    <>
      <Header />

      <main className={styles.productsPage}>
        <section className={styles.hero}>
          <div className={styles.heroGlow} />
          <div className={styles.heroContent}>
            <span className={styles.eyebrow}>
              GPT PHARMACEUTICALS · PRODUCT PORTFOLIO
            </span>

            <h1>
              Specialized pharmaceutical
              <br />
              <span>formulations.</span>
            </h1>

            <p>
              Explore our portfolio of pharmaceutical pellets and
              direct-compressible granules, developed for specialized
              formulation and drug delivery requirements.
            </p>

            <div className={styles.heroMeta}>
              <span>18 PRODUCT LISTINGS</span>
              <span>HYDERABAD, INDIA</span>
            </div>
          </div>
        </section>

        <section className={styles.catalogue}>
          <div className={styles.sectionHeading}>
            <div>
              <span className={styles.sectionLabel}>OUR PORTFOLIO</span>
              <h2>Explore our products</h2>
            </div>
            <p>
              Browse product information by name or therapeutic category.
            </p>
          </div>

          <div className={styles.filters}>
            <div className={styles.searchBox}>
              <span aria-hidden="true">⌕</span>
              <input
                type="search"
                placeholder="Search products..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                aria-label="Search products"
              />
            </div>

            <select
              value={category}
              onChange={(event) => setCategory(event.target.value)}
              aria-label="Filter by therapeutic category"
            >
              {categories.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div className={styles.resultsBar}>
            <span>
              Showing <strong>{filteredProducts.length}</strong> of{" "}
              <strong>{products.length}</strong> products
            </span>
            {category !== "All Products" && (
              <button onClick={() => setCategory("All Products")}>
                Clear category
              </button>
            )}
          </div>

          <div className={styles.productGrid}>
            {filteredProducts.map((product) => (
              <article className={styles.productCard} key={product.id}>
                <div className={styles.cardTop}>
                  <span className={styles.productNumber}>
                    {String(product.id).padStart(2, "0")}
                  </span>
                  <span
                    className={
                      product.status === "Under Compilation"
                        ? styles.pendingStatus
                        : styles.availableStatus
                    }
                  >
                    {product.status}
                  </span>
                </div>

                <div className={styles.productInfo}>
                  <span className={styles.productCategory}>
                    {product.category}
                  </span>
                  <h3>{product.name}</h3>
                </div>

                <div className={styles.productDetails}>
                  <div>
                    <span>STRENGTH</span>
                    <strong>{product.strength}</strong>
                  </div>
                  <div>
                    <span>PHARMACOPOEIA</span>
                    <strong>{product.pharmacopoeia}</strong>
                  </div>
                </div>

                {/* <div className={styles.productActions}>
                  <Link
                    href={`/products/${product.slug}`}
                    className={styles.enquiryLink}
                  >
                    View product details <span>↗</span>
                  </Link>

                  <Link
                    href={`/contact?product=${encodeURIComponent(product.name)}`}
                    className={styles.enquiryLink}
                  >
                    Enquire about product <span>↗</span>
                  </Link>
                </div> */}

                <div className={styles.productActions}>
                  <Link
                    href={`/contact?product=${encodeURIComponent(product.name)}`}
                    className={styles.enquiryLink}
                  >
                    Enquire about product <span>↗</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className={styles.emptyState}>
              <h3>No matching products found</h3>
              <p>Try another product name or therapeutic category.</p>
              <button
                onClick={() => {
                  setSearch("");
                  setCategory("All Products");
                }}
              >
                Reset filters
              </button>
            </div>
          )}
        </section>



            <section className={styles.developmentSection}>
            <div className={styles.sectionHeading}>
                <div>
                <span className={styles.sectionLabel}>
                    PIPELINE PORTFOLIO
                </span>
                <h2>Products Under Development</h2>
                </div>

                <p>
                An overview of additional formulations currently listed
                in our product development portfolio.
                </p>
            </div>

            <div className={styles.developmentGrid}>
                {developmentProducts.map((product) => (
                <article
                    className={styles.productCard}
                    key={product.id}
                >
                    <div className={styles.cardTop}>
                    <span className={styles.productNumber}>
                        {String(product.id).padStart(2, "0")}
                    </span>

                    <span className={styles.pendingStatus}>
                        Under Development
                    </span>
                    </div>

                    <div className={styles.productInfo}>
                    <span className={styles.productCategory}>
                        {product.category}
                    </span>

                    <h3>{product.name}</h3>
                    </div>

                    <div className={styles.productDetails}>
                    <div>
                        <span>STRENGTH</span>
                        <strong>{product.strength}</strong>
                    </div>
                    </div>
                </article>
                ))}
            </div>
            </section>


            <p className={styles.portfolioDisclaimer}>
            Product information is provided for portfolio reference.
            Customers are responsible for checking applicable national
            patent requirements. Supply is subject to applicable
            intellectual property restrictions and confirmation by GPT
            Pharmaceuticals.
            </p>



        <section className={styles.cta}>
          <span>BUSINESS ENQUIRIES</span>
          <h2>
            Looking for a specialized
            <br />
            <strong>pharmaceutical solution?</strong>
          </h2>
          <p>
            Connect with our team for product information and business
            enquiries.
          </p>
          <Link href="/contact" className={styles.ctaButton}>
            Contact GPT Pharmaceutical <span>↗</span>
          </Link>
        </section>
      </main>
    </>
  );
}
