import type { Metadata } from "next";
import Link from "next/link";
import Header from "../components/Header/Header";
import styles from "./About.module.css";


export const metadata: Metadata = {
  title: "About GPT Pharmaceuticals | Manufacturing Expertise",

  description:
    "Established in 2009, GPT Pharmaceuticals specializes in pharmaceutical formulation intermediates, pharmaceutical pellets, modified-release dosage forms and direct-compressible granules.",

  alternates: {
    canonical: "https://www.gptpharma.com/about",
  },

  openGraph: {
    title: "About GPT Pharmaceuticals | Our Expertise",
    description:
      "Discover GPT Pharmaceuticals' manufacturing journey, formulation expertise and specialized pharmaceutical manufacturing capabilities in Hyderabad, India.",
    url: "https://www.gptpharma.com/about",
    siteName: "GPT Pharmaceuticals",
    type: "website",
  },
};

const expertise = [
  {
    number: "01",
    title: "Pharmaceutical Pellets",
    description:
      "Specialized pharmaceutical pellet manufacturing with a focus on formulation expertise and advanced drug delivery systems.",
    image: "/about/pellets.jpg",
  },
  {
    number: "02",
    title: "Modified-Release Dosage Forms",
    description:
      "Expertise in modified-release oral dosage forms designed around specialized pharmaceutical formulation requirements.",
    image: "/about/modified-release.jpg",
  },
  {
    number: "03",
    title: "Direct-Compressible Granules",
    description:
      "Specialized direct-compressible granule manufacturing capabilities for pharmaceutical applications.",
    image: "/about/granules.jpg",
  },
  {
    number: "04",
    title: "Formulation Development",
    description:
      "Formulation development expertise supported by knowledge of pharmaceutical technologies and manufacturing processes.",
    image: "/about/formulation.jpg",
  },
];

const milestones = [
  {
    year: "2009",
    title: "The Beginning",
    description:
      "GPT Pharmaceuticals was established by professionals with experience in the pharmaceutical industry.",
  },
  {
    year: "Expertise",
    title: "Specialized Formulations",
    description:
      "Developing expertise in pharmaceutical formulation intermediates and advanced drug delivery systems.",
  },
  {
    year: "Infrastructure",
    title: "Manufacturing Capabilities",
    description:
      "Building specialized manufacturing capabilities and production infrastructure in Hyderabad.",
  },
  {
    year: "Global Reach",
    title: "International Supply",
    description:
      "Expanding international supply capabilities, with exports to more than 15 countries.",
  },
];

export default function AboutPage() {
  return (
    <>
      <Header />

      <main className={styles.aboutPage}>
        {/* HERO SECTION */}
        <section className={styles.hero}>
          <div className={styles.heroImage}></div>
          <div className={styles.heroOverlay}></div>

          <div className={styles.heroContent}>
            <span className={styles.eyebrow}>
              ABOUT GPT PHARMA
            </span>

            <h1>
              Built on Expertise.
              <br />
              <span>Driven by Innovation.</span>
            </h1>

            <p>
              A pharmaceutical manufacturing partner focused on
              specialized formulations, advanced drug delivery systems
              and quality-driven manufacturing.
            </p>

            <div className={styles.heroActions}>
              <Link href="/products" className={styles.primaryButton}>
                Explore Our Products <span>↗</span>
              </Link>
            </div>
          </div>

          <div className={styles.heroBottom}>
            <span>ESTABLISHED 2009</span>
            <span>HYDERABAD, INDIA</span>
          </div>
        </section>

        {/* WHO WE ARE */}
        <section className={styles.introSection}>
          <div className={styles.sectionLabel}>
            <span></span> WHO WE ARE
          </div>

          <div className={styles.introGrid}>
            <div className={styles.introHeading}>
              <h2>
                A legacy of pharmaceutical expertise.
              </h2>

              <p className={styles.introSubheading}>
                A solution partner in healthcare.
              </p>
            </div>

            <div className={styles.introText}>
              <p>
                GPT Pharmaceuticals Pvt. Ltd. was established in 2009
                by professionals with experience in the pharmaceutical
                industry. Located in Hyderabad, Telangana, the company
                specializes in pharmaceutical formulation intermediates,
                pharmaceutical pellets, modified-release oral dosage
                forms and direct-compressible granules.
              </p>

              <p>
                With expertise in formulation development and advanced
                drug delivery systems, GPT Pharma focuses on specialized
                pharmaceutical manufacturing and reliable supply
                capabilities for domestic and international markets.
              </p>

              <Link href="/capabilities" className={styles.textLink}>
                Discover our capabilities <span>↗</span>
              </Link>
            </div>
          </div>

          <div className={styles.introImage}>
            <div className={styles.introImageOverlay}>
              <span>GPT PHARMACEUTICALS</span>
              <p>Advancing specialized pharmaceutical manufacturing.</p>
            </div>
          </div>
        </section>

        {/* COMPANY JOURNEY */}
        <section className={styles.journeySection}>
          <div className={styles.sectionLabel}>
            <span></span> OUR JOURNEY
          </div>

          <div className={styles.journeyHeader}>
            <h2>
              Experience shaped by
              <br />
              <span>continuous progress.</span>
            </h2>

            <p>
              From our foundation to specialized manufacturing and
              international supply, our journey reflects our commitment
              to pharmaceutical expertise.
            </p>
          </div>

          <div className={styles.timeline}>
            {milestones.map((item, index) => (
              <div className={styles.timelineItem} key={item.year}>
                <div className={styles.timelineMarker}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                </div>

                <div className={styles.timelineContent}>
                  <span className={styles.timelineYear}>
                    {item.year}
                  </span>

                  <h3>{item.title}</h3>

                  <p>{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* EXPERTISE */}
        <section className={styles.expertiseSection}>
          <div className={styles.sectionLabel}>
            <span></span> OUR EXPERTISE
          </div>

          <div className={styles.expertiseHeader}>
            <div>
              <h2>
                Specialized solutions.
                <br />
                <span>Manufacturing expertise.</span>
              </h2>
            </div>

            <p>
              Our capabilities focus on specialized pharmaceutical
              formulations and advanced oral drug delivery technologies.
            </p>
          </div>

          <div className={styles.expertiseGrid}>
            {expertise.map((item) => (
              <article className={styles.expertiseCard} key={item.number}>
                <div className={styles.expertiseImage}>
                  <img src={item.image} alt={item.title} />
                  <span className={styles.expertiseNumber}>
                    {item.number}
                  </span>
                </div>

                <div className={styles.expertiseInfo}>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <span className={styles.cardArrow}>↗</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* MANUFACTURING */}
        <section className={styles.manufacturingSection}>
          <div className={styles.manufacturingImage}>
            <img
              src="/about/manufacturing.jpg"
              alt="GPT Pharma manufacturing infrastructure"
            />
          </div>

          <div className={styles.manufacturingContent}>
            <div className={styles.sectionLabel}>
              <span></span> MANUFACTURING INFRASTRUCTURE
            </div>

            <h2>
              Built for specialized
              <br />
              <span>pharmaceutical manufacturing.</span>
            </h2>

            <p>
              Our manufacturing facility in Hyderabad supports
              specialized pharmaceutical production, formulation
              capabilities and a focus on quality-driven processes.
            </p>

            <div className={styles.manufacturingStats}>
              <div>
                <strong>04</strong>
                <span>Production Modules</span>
              </div>

              <div>
                <strong>650 MT</strong>
                <span>Annual Production Capacity</span>
              </div>
            </div>

            <Link href="/capabilities" className={styles.textLink}>
              Explore our capabilities <span>↗</span>
            </Link>
          </div>
        </section>

        {/* QUALITY */}
        <section className={styles.qualitySection}>
          <div className={styles.qualityContent}>
            <div className={styles.sectionLabel}>
              <span></span> OUR COMMITMENT
            </div>

            <h2>
              Quality is integral
              <br />
              <span>to every process.</span>
            </h2>

            <p>
              We are committed to quality-driven manufacturing,
              cGMP practices and applicable regulatory requirements.
              Our quality approach supports consistency and
              reliability across our specialized pharmaceutical
              manufacturing operations.
            </p>

            <div className={styles.qualityPoints}>
              <div>
                <span className={styles.qualityIcon}>01</span>
                <div>
                  <h3>WHO-GMP Certification</h3>
                  <p>
                    Applicable to select pellet formulations.
                  </p>
                </div>
              </div>

              <div>
                <span className={styles.qualityIcon}>02</span>
                <div>
                  <h3>USFDA-Approved Module</h3>
                  <p>
                    Exclusively for Phenazopyridine HCl DC Granules (68%).
                  </p>
                </div>
              </div>

              <div>
                <span className={styles.qualityIcon}>03</span>
                <div>
                  <h3>Quality-Driven Processes</h3>
                  <p>
                    Commitment to cGMP and regulatory compliance.
                  </p>
                </div>
              </div>
            </div>

            <Link href="/quality" className={styles.textLink}>
              Explore quality standards <span>↗</span>
            </Link>
          </div>

          <div className={styles.qualityImage}>
            <img
              src="/about/quality-lab.jpg"
              alt="Pharmaceutical quality control laboratory"
            />
          </div>
        </section>

        {/* GLOBAL PRESENCE */}
        <section className={styles.globalSection}>
          <div className={styles.globalGlow}></div>

          <div className={styles.globalContent}>
            <div className={styles.sectionLabel}>
              <span></span> GLOBAL PRESENCE
            </div>

            <h2>
              Connecting pharmaceutical
              <br />
              <span>markets worldwide.</span>
            </h2>

            <p>
              With international supply capabilities, GPT Pharma
              serves pharmaceutical business requirements across
              domestic and global markets.
            </p>

            <div className={styles.globalNumber}>
              <strong>15+</strong>
              <span>Countries exported to</span>
            </div>
          </div>

          <div className={styles.globalVisual}>
            <div className={`${styles.globalCircle} ${styles.globalCircleOne}`}></div>
            <div className={`${styles.globalCircle} ${styles.globalCircleTwo}`}></div>
            <div className={`${styles.globalCircle} ${styles.globalCircleThree}`}></div>
            <div className={styles.globalCore}>
              <span>GPT</span>
              <small>PHARMA</small>
            </div>
            <span className={`${styles.globalPoint} ${styles.pointOne}`}></span>
            <span className={`${styles.globalPoint} ${styles.pointTwo}`}></span>
            <span className={`${styles.globalPoint} ${styles.pointThree}`}></span>
            <span className={`${styles.globalPoint} ${styles.pointFour}`}></span>
          </div>
        </section>

        {/* CLOSING */}
        <section className={styles.closingSection}>
          <span>GPT PHARMACEUTICALS PVT. LTD.</span>

          <h2>
            A Solution Partner
            <br />
            <span>in Healthcare.</span>
          </h2>

          <p>
            Specialized pharmaceutical manufacturing.
            Formulation expertise. Global supply capabilities.
          </p>

          <Link href="/products" className={styles.primaryButton}>
            Discover GPT Pharma <span>↗</span>
          </Link>
        </section>
      </main>
    </>
  );
}