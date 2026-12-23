
import type { Metadata } from "next";
import Link from "next/link";
import Header from "../components/Header/Header";
import styles from "./Quality.module.css";

export const metadata: Metadata = {
  title: "Quality & Compliance | GPT Pharmaceuticals",
  description:
    "Discover GPT Pharmaceuticals' commitment to pharmaceutical quality, manufacturing controls, analytical capabilities and applicable regulatory standards.",
};

const qualityPrinciples = [
  {
    number: "01",
    title: "Process Consistency",
    description:
      "Attention to manufacturing processes and operating practices to support consistency across pharmaceutical production.",
  },
  {
    number: "02",
    title: "Documentation",
    description:
      "A structured approach to quality documentation, records and process-related information.",
  },
  {
    number: "03",
    title: "Quality Monitoring",
    description:
      "Quality-focused monitoring and control considerations throughout applicable manufacturing activities.",
  },
  {
    number: "04",
    title: "Regulatory Alignment",
    description:
      "Commitment to applicable GMP principles and relevant regulatory requirements.",
  },
];

const certifications = [
  {
    number: "01",
    name: "USFDA",
    title: "USFDA-Approved Manufacturing Module",
    description:
      "The USFDA-approved manufacturing module is exclusively associated with Phenazopyridine HCl DC Granules (68%).",
    scope: "Phenazopyridine HCl DC Granules (68%)",
  },
  {
    number: "02",
    name: "GMP",
    title: "GMP Certification",
    description:
      "Manufacturing quality standards supported by the applicable GMP certification and quality practices.",
    scope: "Applicable certified facility scope",
  },
  {
    number: "03",
    name: "WHO-GMP",
    title: "WHO-GMP Certification",
    description:
      "WHO-GMP certification applicable to select pharmaceutical pellet formulations.",
    scope: "Select pellet formulations",
  },
];

export default function QualityPage() {
  return (
    <>
      <Header />

      <main className={styles.qualityPage}>
        {/* 01. HERO */}
        <section className={styles.hero}>
          <div className={styles.heroImage} />
          <div className={styles.heroOverlay} />

          <div className={styles.heroContent}>
            <span className={styles.heroEyebrow}>
              GPT PHARMACEUTICALS / QUALITY & COMPLIANCE
            </span>

            <h1>
              Quality.
              <span> Precision.</span>
              <br />
              Confidence.
            </h1>

            <p>
              A quality-focused approach to pharmaceutical manufacturing,
              supported by process discipline, documentation and applicable
              regulatory standards.
            </p>

            <Link href="#quality-approach" className={styles.heroButton}>
              Explore Our Quality Approach <span>↗</span>
            </Link>
          </div>

          <div className={styles.heroBottom}>
            <span>QUALITY & COMPLIANCE</span>
            <span>HYDERABAD · INDIA</span>
          </div>
        </section>

        {/* 02. INTRODUCTION */}
        <section className={styles.intro} id="quality-approach">
          <div className={styles.introLabel}>
            <span>01</span>
            <span>OUR QUALITY APPROACH</span>
          </div>

          <div className={styles.introContent}>
            <h2>
              Quality is central to
              <br />
              <span>pharmaceutical manufacturing.</span>
            </h2>

            <p>
              At GPT Pharmaceuticals, quality is approached through
              manufacturing discipline, process monitoring, documentation
              and attention to applicable regulatory requirements.
              Our focus is to support reliable pharmaceutical manufacturing
              and meet the requirements relevant to our products and
              manufacturing activities.
            </p>
          </div>
        </section>

        {/* 03. QUALITY PRINCIPLES */}
        <section className={styles.principlesSection}>
          <div className={styles.sectionContainer}>
            <div className={styles.sectionHeading}>
              <div>
                <span className={styles.eyebrow}>
                  02 / QUALITY PRINCIPLES
                </span>
                <h2>
                  A considered approach
                  <span> to quality.</span>
                </h2>
              </div>

              <p>
                Quality practices are supported by defined principles
                that guide applicable manufacturing and operational
                activities.
              </p>
            </div>

            <div className={styles.principlesList}>
              {qualityPrinciples.map((item) => (
                <article className={styles.principleRow} key={item.number}>
                  <span className={styles.principleNumber}>
                    {item.number}
                  </span>

                  <div className={styles.principleContent}>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>

                  <span className={styles.principleArrow}>↗</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 04. QUALITY ASSURANCE */}
        <section className={styles.assuranceSection}>
          <div className={styles.assuranceVisual}>
            <div className={styles.assuranceImage} />
            <span className={styles.imageCaption}>
              QUALITY-FOCUSED MANUFACTURING
            </span>
          </div>

          <div className={styles.assuranceContent}>
            <span className={styles.eyebrow}>
              03 / QUALITY ASSURANCE
            </span>

            <h2>
              Quality across
              <span> manufacturing processes.</span>
            </h2>

            <p>
              Quality assurance forms an important part of pharmaceutical
              manufacturing. It encompasses applicable procedures,
              documentation, process oversight and adherence to established
              quality requirements.
            </p>

            <p>
              GPT Pharma's approach emphasises process discipline and
              attention to manufacturing practices relevant to its
              pharmaceutical formulation intermediates and dosage forms.
            </p>

            <div className={styles.assuranceStatement}>
              <span>OUR APPROACH</span>
              <strong>
                Process discipline. Documentation. Quality awareness.
              </strong>
            </div>
          </div>
        </section>

        {/* 05. QUALITY CONTROL */}
        <section className={styles.controlSection}>
          <div className={styles.controlContent}>
            <span className={styles.eyebrow}>
              04 / QUALITY CONTROL
            </span>

            <h2>
              Analytical focus.
              <span> Quality assurance.</span>
            </h2>

            <p>
              Analytical testing and quality control play an important
              role in evaluating pharmaceutical materials and products
              against applicable specifications.
            </p>

            <p>
              Our quality-focused operations support attention to
              material characteristics, product requirements and
              relevant analytical considerations.
            </p>

            <Link href="/contact" className={styles.textLink}>
              Discuss Your Requirements <span>↗</span>
            </Link>
          </div>

          <div className={styles.controlVisual}>
            <div className={styles.controlImage} />
            <span className={styles.imageCaption}>
              ANALYTICAL & QUALITY CONTROL ENVIRONMENT
            </span>
          </div>
        </section>

        {/* 06. CERTIFICATIONS */}
        <section className={styles.certificationSection}>
          <div className={styles.sectionContainer}>
            <div className={styles.certificationHeading}>
              <span className={styles.eyebrow}>
                05 / CERTIFICATIONS & COMPLIANCE
              </span>

              <h2>
                Regulatory standards.
                <span> Defined applicability.</span>
              </h2>

              <p>
                Our certifications and regulatory-related statements
                are presented with reference to their respective
                applicable products and manufacturing scopes.
              </p>
            </div>

            <div className={styles.certificationList}>
              {certifications.map((item) => (
                <article
                  className={styles.certificationRow}
                  key={item.number}
                >
                  <span className={styles.certificationNumber}>
                    {item.number}
                  </span>

                  <div className={styles.certificationIdentity}>
                    <span>{item.name}</span>
                  </div>

                  <div className={styles.certificationInfo}>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                    <small>APPLICABILITY: {item.scope}</small>
                  </div>

                  <span className={styles.certificationArrow}>↗</span>
                </article>
              ))}
            </div>

            <p className={styles.certificationDisclaimer}>
              Certification and approval statements are limited to the
              specific products, formulations and manufacturing modules
              identified. They should not be interpreted as applying
              universally to all GPT Pharma products or facilities.
            </p>
          </div>
        </section>

        {/* 07. CLOSING */}
        <section className={styles.closing}>
          <span className={styles.eyebrow}>
            GPT PHARMACEUTICALS PVT. LTD.
          </span>

          <h2>
            Quality at every stage.
            <br />
            <span>Confidence in every partnership.</span>
          </h2>

          <p>
            Connect with our team to discuss your pharmaceutical
            manufacturing and product requirements.
          </p>

          <Link href="/contact" className={styles.closingButton}>
            Connect With Our Team <span>↗</span>
          </Link>
        </section>
      </main>
    </>
  );
}
