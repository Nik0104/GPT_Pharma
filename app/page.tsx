
import Link from "next/link";
import Header from "./components/Header/Header";
import styles from "./home.module.css";

const HERO_HEADLINE = [
  "Global Pharmaceutical Solutions.",
  "Built on Manufacturing expertise.",
];

const achievements = [
  { value: "17+", label: "Years of Expertise" },
  { value: "15+", label: "Countries Exported To" },
  { value: "4", label: "Production Modules" },
  { value: "650 MT", label: "Annual Production Capacity" },
];

const productCategories = [
  "Anti-Ulcer",
  "Anti-Fungal",
  "Digestive Enzymes",
  "Ulcerative Colitis",
  "Anti-Depressants",
  "Anti-Spasmodics",
  "Prostatic Hypertrophy",
  "Minerals & Vitamins",
  "Anti-Inflammatory",
  "Anti-Obesity",
  "Urinary Analgesics",
];

const specializations = [
  {
    number: "01",
    title: "PELLET TECHNOLOGY",
    short: "Pharmaceutical Pellets",
  },
  {
    number: "02",
    title: "GRANULATION TECHNOLOGY",
    short: "Direct-Compressible (DC) Granules",
  },
  {
    number: "03",
    title: "FORMULATION TECHNOLOGY",
    short: "Taste Masking Technologies",
  },
];

const strengths = [
  {
    number: "01",
    title: "Manufacturing Expertise",
    description:
      "More than 17 years of pharmaceutical industry experience.",
  },
  {
    number: "02",
    title: "Specialized Manufacturing",
    description:
      "Focused capabilities in pellets, granules and formulation intermediates.",
  },
  {
    number: "03",
    title: "Advanced Drug Delivery",
    description:
      "Expertise in modified-release oral dosage forms and formulation development.",
  },
  {
    number: "04",
    title: "Dedicated Infrastructure",
    description:
      "Four production modules supporting specialized manufacturing requirements.",
  },
  {
    number: "05",
    title: "Flexible Production",
    description:
      "Production capabilities designed to address different business requirements.",
  },
  {
    number: "06",
    title: "Global Supply",
    description:
      "Domestic and international pharmaceutical business capabilities.",
  },
];

const qualityItems = [
  {
    title: "WHO-GMP Certification",
    description:
      "Applicable to select pellet formulations.",
  },
  {
    title: "USFDA-Approved Manufacturing Module",
    description:
      "Exclusively for Phenazopyridine HCl DC Granules (68%).",
  },
  {
    title: "Quality & Compliance",
    description:
      "Commitment to cGMP practices and applicable regulatory requirements.",
  },
];

const galleryCategories = [
  "Manufacturing Facility",
  "Pellet Manufacturing",
  "Granulation",
  "Production Machinery",
  "Quality Control Laboratory",
  "Analytical Equipment",
  "Research & Development",
];

export default function Home() {
  return (
    <>
      <Header />

      <main className={styles.home}>

        {/* =================================
            01. CINEMATIC HERO
        ================================= */}

        <section className={styles.hero}>
          <div className={styles.heroBackground}>
            <div className={styles.heroGlow}></div>
            <div className={styles.heroGrid}></div>

            <div className={`${styles.orbit} ${styles.orbitOne}`}></div>
            <div className={`${styles.orbit} ${styles.orbitTwo}`}></div>
            <div className={`${styles.orbit} ${styles.orbitThree}`}></div>

            <div className={styles.heroSphere}>
              <div className={styles.sphereCore}></div>
            </div>

            <div className={`${styles.particle} ${styles.particleOne}`}></div>
            <div className={`${styles.particle} ${styles.particleTwo}`}></div>
            <div className={`${styles.particle} ${styles.particleThree}`}></div>
            <div className={`${styles.particle} ${styles.particleFour}`}></div>
            <div className={`${styles.particle} ${styles.particleFive}`}></div>
            <div className={`${styles.particle} ${styles.particleSix}`}></div>
            <div className={`${styles.particle} ${styles.particleSeven}`}></div>
            <div className={`${styles.particle} ${styles.particleEight}`}></div>

            <div className={styles.heroLightTrail}></div>
          </div>

          <div className={styles.heroContent}>
            <span className={styles.heroEyebrow}>
              GPT PHARMACEUTICALS PVT. LTD.
            </span>

            <h1>
              {HERO_HEADLINE[0]}
              <span>{HERO_HEADLINE[1]}</span>
            </h1>

            <p>
              Your trusted partner for Pharmaceutical formulation, intermediates and customised manufacturing Solutions . 
            </p>

            <div className={styles.heroActions}>
              <Link href="/products" className={styles.primaryButton}>
                Explore Our Products <span>↗</span>
              </Link>

              <Link href="/about" className={styles.secondaryButton}>
                Discover GPT Pharma <span>→</span>
              </Link>
            </div>

            <div className={styles.heroTagline}>
              A SOLUTION PARTNER IN HEALTHCARE.
            </div>
          </div>

          <div className={styles.heroScroll}>
            <span></span>
            SCROLL TO EXPLORE
          </div>

          <div className={styles.heroCoordinates}>
            HYDERABAD · INDIA
          </div>
        </section>

        {/* =================================
            02. COMPANY ACHIEVEMENTS
        ================================= */}

        <section className={styles.achievements}>
          <div className={styles.sectionContainer}>
            <div className={styles.achievementIntro}>
              <span className={styles.eyebrow}>GPT PHARMA IN NUMBERS</span>
              <h2>
                Experience.
                <span> Capability.</span>
                Global Reach.
              </h2>
            </div>

            <div className={styles.statsGrid}>
              {achievements.map((item) => (
                <div className={styles.statCard} key={item.label}>
                  <strong>{item.value}</strong>
                  <span>{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* =================================
            03. ABOUT GPT PHARMA
        ================================= */}

        <section className={styles.aboutSection}>
          <div className={styles.sectionContainer}>
            <div className={styles.aboutVisual}>
              <div className={styles.aboutVisualFrame}>
                <div className={styles.aboutVisualCircle}></div>

                <div className={styles.aboutVisualText}>
                  <span>EST.</span>
                  <strong>2009</strong>
                  <small>GPT PHARMACEUTICALS</small>
                </div>

                <div className={styles.aboutVisualCaption}>
                  PHARMACEUTICAL MANUFACTURING
                </div>
              </div>
            </div>

            <div className={styles.aboutContent}>
              <span className={styles.eyebrow}>01 / ABOUT GPT PHARMA</span>

              <h2>
                Built on expertise.
                <span> Focused on innovation.</span>
              </h2>

              <p>
                Established in 2009 and founded by pharmaceutical industry
                professionals, GPT Pharmaceuticals Pvt. Ltd. specializes in
                formulation development and advanced drug delivery systems.
              </p>

              <p>
                With expertise in Pharmaceutical Formulation Intermediates,
                pharmaceutical pellets and modified-release oral dosage
                forms, the company serves pharmaceutical businesses from
                its manufacturing facility in Hyderabad, Telangana.
              </p>

              <div className={styles.aboutHighlights}>
                <div>
                  <strong>2009</strong>
                  <span>Established</span>
                </div>

                <div>
                  <strong>Hyderabad</strong>
                  <span>Manufacturing Location</span>
                </div>
              </div>

              <Link href="/about" className={styles.textLink}>
                Learn More About Us <span>↗</span>
              </Link>
            </div>
          </div>
        </section>

        {/* =================================
            04. PRODUCT SPECIALIZATIONS
        ================================= */}

        <section className={styles.specializationSection}>
          <div className={styles.sectionContainer}>
            <div className={styles.sectionHeading}>
              <div>
                <span className={styles.eyebrow}>
                  02 / OUR SPECIALIZATIONS
                </span>

                <h2>
                  Specialized pharmaceutical
                  <span> manufacturing & Drug Delivery Solutions.</span>
                </h2>
              </div>

              <p>
                Expertise in pharmaceutical pellets, direct-compressible granules and taste masking technologies, supported by specialized formulation and manufacturing capabilities.
              </p>
            </div>

            
            <div className={styles.specializationGrid}>
              {specializations.map((item) => (
                <article
                  className={styles.specializationCard}
                  key={item.number}
                >
                  <span className={styles.specializationNumber}>
                    {item.number}
                  </span>

                  <h3>{item.title}</h3>
                  <p className={styles.specializationDescription}>
                    {item.short}
                  </p>
                </article>
              ))}
            </div>

          </div>
        </section>

        {/* =================================
            05. PRODUCT CATEGORIES
        ================================= */}

        <section className={styles.categoriesSection}>
          <div className={styles.sectionContainer}>
            <div className={styles.sectionHeading}>
              <div>
                <span className={styles.eyebrow}>
                  03 / THERAPEUTIC CATEGORIES
                </span>

                <h2>
                  Our product
                  <span> categories.</span>
                </h2>
              </div>

              <Link href="/products" className={styles.outlineButton}>
                View Product Portfolio <span>↗</span>
              </Link>
            </div>

            <div className={styles.categoryGrid}>
              {productCategories.map((category, index) => (
                <Link
                  href="/products"
                  className={styles.categoryItem}
                  key={category}
                >
                  <span className={styles.categoryNumber}>
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span className={styles.categoryName}>
                    {category}
                  </span>

                  <span className={styles.categoryArrow}>↗</span>
                </Link>
              ))}
            </div>

            <p className={styles.categoryNote}>
              Refer to the product portfolio for individual product names,
              specifications and availability.
            </p>
          </div>
        </section>

        {/* =================================
            06. WHY GPT PHARMA
        ================================= */}

        <section className={styles.whySection}>
          <div className={styles.sectionContainer}>
            <div className={styles.whyIntro}>
              <span className={styles.eyebrow}>
                04 / WHY GPT PHARMA
              </span>

              <h2>
                Manufacturing
                <span> expertise.</span>
                Built around
                <span> capability.</span>
              </h2>

              <p>
                Specialized infrastructure, formulation expertise and
                manufacturing capabilities form the foundation of GPT Pharma.
              </p>
            </div>

            <div className={styles.strengthGrid}>
              {strengths.map((item) => (
                <article className={styles.strengthCard} key={item.number}>
                  <span className={styles.strengthNumber}>
                    {item.number}
                  </span>

                  <div className={styles.strengthLine}></div>

                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* =================================
            07. QUALITY & CERTIFICATIONS
        ================================= */}

        <section className={styles.qualitySection}>
          <div className={styles.sectionContainer}>
            <div className={styles.qualityHeading}>
              <span className={styles.eyebrow}>
                05 / QUALITY & COMPLIANCE
              </span>

              <h2>
                Quality is integral
                <span> to every process.</span>
              </h2>

              <p>
                A commitment to quality systems, manufacturing standards
                and applicable regulatory requirements.
              </p>
            </div>

            <div className={styles.qualityGrid}>
              {qualityItems.map((item, index) => (
                <article className={styles.qualityCard} key={item.title}>
                  <span className={styles.qualityNumber}>
                    0{index + 1}
                  </span>

                  <div className={styles.qualitySymbol}>+</div>

                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>

            <p className={styles.qualityDisclaimer}>
              Certification and approval statements apply only to the
              specific products and manufacturing modules identified above.
            </p>

            <Link href="/quality" className={styles.textLink}>
              Explore Our Quality Approach <span>↗</span>
            </Link>
          </div>
        </section>

        {/* =================================
            08. MANUFACTURING GALLERY
        ================================= */}

        <section className={styles.gallerySection}>
          <div className={styles.sectionContainer}>
            <div className={styles.sectionHeading}>
              <div>
                <span className={styles.eyebrow}>
                  06 / OUR INFRASTRUCTURE
                </span>

                <h2>
                  Inside our
                  <span> manufacturing capabilities.</span>
                </h2>
              </div>

              <Link href="/capabilities" className={styles.outlineButton}>
                Explore Capabilities <span>↗</span>
              </Link>
            </div>

            <div className={styles.galleryGrid}>
              {galleryCategories.map((category, index) => (
                <Link
                  href="/capabilities"
                  className={styles.galleryCard}
                  key={category}
                >
                  <div className={styles.galleryVisual}>
                    <span className={styles.galleryIndex}>
                      0{index + 1}
                    </span>

                    <span className={styles.galleryPlus}>↗</span>

                    <div className={styles.galleryPlaceholder}>
                      GPT PHARMACEUTICAL
                    </div>
                  </div>

                  <h3>{category}</h3>
                </Link>
              ))}
            </div>

            <p className={styles.galleryNote}>
              Facility photographs and equipment images will be added
              from the official GPT Pharma image collection.
            </p>
          </div>
        </section>

        {/* =================================
            09. GLOBAL PRESENCE
        ================================= */}

        <section className={styles.globalSection}>
          <div className={styles.sectionContainer}>
            <div className={styles.globalContent}>
              <span className={styles.eyebrow}>
                07 / GLOBAL PRESENCE
              </span>

              <h2>
                Connecting pharmaceutical
                <span> markets worldwide.</span>
              </h2>

              <p>
                With exports to more than 15 countries, GPT Pharma is
                focused on serving domestic and international
                pharmaceutical business requirements.
              </p>

              <div className={styles.globalStats}>
                <strong>15+</strong>
                <span>Countries Exported To</span>
              </div>
            </div>

            <div className={styles.globalVisual}>
              <div className={styles.globalGlobe}>
                <div className={styles.globeLongitude}></div>
                <div className={styles.globeLatitude}></div>
                <div className={styles.globeEquator}></div>
                <span className={styles.globePoint}></span>
              </div>

              <div className={styles.globeCaption}>
                INTERNATIONAL PHARMACEUTICAL CONNECTIONS
              </div>
            </div>
          </div>
        </section>

        {/* =================================
            10. NEWS & UPDATES
        ================================= */}

        <section className={styles.newsSection}>
          <div className={styles.sectionContainer}>
            <div className={styles.sectionHeading}>
              <div>
                <span className={styles.eyebrow}>
                  08 / NEWS & UPDATES
                </span>

                <h2>
                  What's happening
                  <span> at GPT Pharma.</span>
                </h2>
              </div>
            </div>

            <div className={styles.newsEmpty}>
              <span>GPT PHARMACEUTICALS / UPDATES</span>
              <p>
                Company announcements, industry exhibitions and
                business updates will be featured here.
              </p>
            </div>
          </div>
        </section>

        {/* =================================
            FOOTER
        ================================= */}

        <footer className={styles.footer}>
          <div className={styles.sectionContainer}>
            <div className={styles.footerTop}>
              <div className={styles.footerBrand}>
                <strong>GPT PHARMACEUTICALS</strong>
                <span>PVT. LTD.</span>
                <p>A Solution Partner in Healthcare.</p>
              </div>

              <div className={styles.footerNavigation}>
                <div>
                  <span>EXPLORE</span>
                  <Link href="/about">About Us</Link>
                  <Link href="/products">Products</Link>
                  <Link href="/quality">Quality</Link>
                  <Link href="/capabilities">Capabilities</Link>
                </div>

                <div>
                  <span>BUSINESS</span>
                  <Link href="/contact">Contact</Link>
                  <Link href="/news">News & Updates</Link>
                </div>
              </div>
            </div>

            <div className={styles.footerDivider}></div>

            <div className={styles.footerBottom}>
              <span>
               © 2026 GPT Pharmaceuticals Pvt. Ltd.                All rights reserved.
              </span>

              <span>
                A Solution Partner in Healthcare.
              </span>
            </div>
          </div>
        </footer>

      </main>
    </>
  );
}
