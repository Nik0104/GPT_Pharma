
"use client";

import Link from "next/link";
import Header from "../../components/Header/Header";
import styles from "./ProductDetail.module.css";

type Product = {
  name: string;
  category: string;

  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
  };

  overview: {
    heading: string;
    description: string;
  };

  therapeuticApplication: {
    heading: string;
    description: string;
  };

  formulation: {
    heading: string;
    description: string;
  };

  strengths: string[];
  pharmacopoeia: string[];

  technicalInformation: {
    label: string;
    value: string;
  }[];

  formulationConsiderations: {
    title: string;
    description: string;
  }[];

  relatedProducts: string[];
};

export default function ProductDetailClient({
  product,
}: {
  product: Product;
}) {
  return (
    <>
      <Header />
    <main className={styles.productPage}>

      {/* HERO */}
      <section className={styles.hero}>
        <div className={styles.heroGlow} />

        <div className={styles.heroContent}>
          <span className={styles.eyebrow}>
            {product.hero.eyebrow}
          </span>

          <h1>{product.hero.title}</h1>

          <p>{product.hero.subtitle}</p>

          <div className={styles.heroMeta}>
            <span>{product.category}</span>
            <span>GPT PHARMACEUTICALS</span>
          </div>
        </div>
      </section>

      {/* PRODUCT OVERVIEW */}
      <section className={styles.overview}>
        <div className={styles.sectionIntro}>
          <span className={styles.sectionLabel}>
            PRODUCT INFORMATION
          </span>

          <h2>{product.overview.heading}</h2>

          <p>{product.overview.description}</p>
        </div>

        <div className={styles.profileGrid}>
          <article className={styles.profileCard}>
            <span>01 / THERAPEUTIC APPLICATION</span>

            <h3>
              {product.therapeuticApplication.heading}
            </h3>

            <p>
              {product.therapeuticApplication.description}
            </p>
          </article>

          <article className={styles.profileCard}>
            <span>02 / FORMULATION</span>

            <h3>{product.formulation.heading}</h3>

            <p>{product.formulation.description}</p>
          </article>
        </div>
      </section>

      {/* FORMULATION CONSIDERATIONS */}
      <section className={styles.considerations}>
        <div className={styles.considerationsHeading}>
          <span className={styles.sectionLabel}>
            FORMULATION INSIGHTS
          </span>

          <h2>
            Key Formulation
            <br />
            Considerations
          </h2>

          <p>
            Important pharmaceutical factors considered during
            the development of itraconazole-based oral formulations.
          </p>
        </div>

        <div className={styles.considerationsGrid}>
          {product.formulationConsiderations.map(
            (item, index) => (
              <article
                className={styles.considerationCard}
                key={item.title}
              >
                <span className={styles.considerationNumber}>
                  0{index + 1}
                </span>

                <h3>{item.title}</h3>

                <p>{item.description}</p>
              </article>
            )
          )}
        </div>
      </section>

      {/* PRODUCT SPECIFICATIONS */}
      <section className={styles.specifications}>
        <div className={styles.specHeading}>
          <span className={styles.sectionLabel}>
            PRODUCT SPECIFICATIONS
          </span>

          <h2>Product at a glance</h2>
        </div>

        <div className={styles.specGrid}>
          <article className={styles.specCard}>
            <span>AVAILABLE STRENGTHS</span>

            <div className={styles.strengthList}>
              {product.strengths.map((strength) => (
                <strong key={strength}>{strength}</strong>
              ))}
            </div>
          </article>

          <article className={styles.specCard}>
            <span>PHARMACOPOEIAL STANDARDS</span>

            <div className={styles.standardList}>
              {product.pharmacopoeia.map((standard) => (
                <strong key={standard}>{standard}</strong>
              ))}
            </div>
          </article>
        </div>

        <div className={styles.technicalTable}>
          <h3>Technical Information</h3>

          {product.technicalInformation.map((item) => (
            <div
              className={styles.technicalRow}
              key={item.label}
            >
              <span>{item.label}</span>
              <strong>{item.value}</strong>
            </div>
          ))}
        </div>
      </section>


      {/* RELATED PRODUCTS */}
      <section className={styles.relatedSection}>
        <div className={styles.relatedHeading}>
          <span className={styles.sectionLabel}>
            EXPLORE OUR PORTFOLIO
          </span>
          <h2>Related Products</h2>
          <p>
            Explore other pharmaceutical formulations from
            GPT Pharmaceuticals.
          </p>
        </div>

        <div className={styles.relatedGrid}>
          {product.relatedProducts.map((slug) => (
            <Link
              key={slug}
              href={`/products/${slug}`}
              className={styles.relatedCard}
            >
              <span>PHARMACEUTICAL PORTFOLIO</span>
              <h3>
                {slug
                  .split("-")
                  .map((word) =>
                    word.charAt(0).toUpperCase() + word.slice(1)
                  )
                  .join(" ")}
              </h3>
              <strong>Explore Product ↗</strong>
            </Link>
          ))}
        </div>
      </section>


      {/* PRODUCT ENQUIRY */}
      <section className={styles.enquirySection}>
        <span>PRODUCT ENQUIRIES</span>

        <h2>
          Interested in
          <br />
          <strong>{product.name}?</strong>
        </h2>

        <p>
          Connect with GPT Pharmaceuticals for product
          information and business enquiries.
        </p>

        <Link
          href={`/contact?product=${encodeURIComponent(product.name)}`}
          className={styles.enquiryButton}
        >
          Enquire About This Product <span>↗</span>
        </Link>
      </section>

      <div className={styles.backLink}>
        <Link href="/products">
          ← Back to Product Portfolio
        </Link>
      </div>

    </main>

    </>
  );
}
