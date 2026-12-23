"use client";

import { useState } from "react";
import Link from "next/link";
import Header from "../components/Header/Header";
import styles from "./Contact.module.css";

const enquiryTypes = [
  "Product Enquiry",
  "Distribution Partnership",
  "Technical Information",
  "Business Collaboration",
  "General Enquiry",
];

export default function ContactPage() {

    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState<{
      type: "success" | "error";
      message: string;
    } | null>(null);

    async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
      event.preventDefault();

      setLoading(true);
      setStatus(null);

      const form = event.currentTarget;
      const formData = new FormData(form);

      const data = {
        fullName: formData.get("fullName"),
        company: formData.get("company"),
        email: formData.get("email"),
        country: formData.get("country"),
        enquiryType: formData.get("enquiryType"),
        message: formData.get("message"),
      };

      try {
        const response = await fetch("/api/contact", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(data),
        });

        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.message || "Unable to submit enquiry.");
        }

        setStatus({
          type: "success",
          message: result.message,
        });

        form.reset();
      } catch (error) {
        setStatus({
          type: "error",
          message:
            error instanceof Error
              ? error.message
              : "Something went wrong. Please try again.",
        });
      } finally {
        setLoading(false);
      }
    }
  return (
    <>
      <Header />

      <main className={styles.contactPage}>
        {/* HERO */}
        <section className={styles.hero}>

          <div className={styles.heroImage} />
        
          <div className={styles.heroOverlay} />

          {/* <div className={styles.heroContent}>
            <span className={styles.eyebrow}>
              CONNECT WITH GPT PHARMA
            </span>

            <h1>
              Let's Build Better
              <br />
              <span>Healthcare Partnerships.</span>
            </h1>

            <p>
              Have a product requirement or a business opportunity?
              Our team is ready to connect with you.
            </p>

            <a href="#business-enquiry" className={styles.heroButton}>
              Start an Enquiry <span>↗</span>
            </a>
          </div> */}

          <div className={styles.heroBottom}>
            <span>PHARMACEUTICAL EXCELLENCE</span>
            <span>GLOBAL BUSINESS CONNECTIONS</span>
          </div>
        </section>

        {/* INTRO */}
        <section className={styles.intro}>
          <div className={styles.introLabel}>
            <span className={styles.sectionNumber}>01</span>
            <span>LET'S CONNECT</span>
          </div>

          <div className={styles.introContent}>
            <h2>
              Every strong partnership
              <br />
              begins with a <span>conversation.</span>
            </h2>

            <p>
              Whether you are exploring our pharmaceutical
              formulations, seeking technical information or
              interested in a business partnership, we welcome
              the opportunity to understand your requirements.
            </p>
          </div>
        </section>

        {/* ENQUIRY FORM */}
        <section
          className={styles.enquirySection}
          id="business-enquiry"
        >
          <div className={styles.formIntro}>
            <span className={styles.eyebrow}>
              02 / BUSINESS ENQUIRIES
            </span>

            <h2>
              Tell us what
              <br />
              you're looking for.
            </h2>

            <p>
              Share a few details about your requirement.
              Our team can use this information to understand
              your enquiry and respond appropriately.
            </p>

            <div className={styles.formNote}>
              <span className={styles.noteIcon}>✳</span>
              <div>
                <strong>For business and product enquiries</strong>
                <span>
                  Please provide your professional contact
                  information so we can follow up.
                </span>
              </div>
            </div>

            <div className={styles.sideDecoration}>
              GPT <span>PHARMACEUTICALS</span>
            </div>
          </div>

          <div className={styles.formPanel}>
            <div className={styles.formHeading}>
              <span>ENQUIRY FORM</span>
              <span className={styles.requiredText}>
                * Required fields
              </span>
            </div>

              <form className={styles.form} onSubmit={handleSubmit}>   
               <div className={styles.fieldGrid}>
                <div className={styles.field}>
                  <label htmlFor="fullName">
                    Full Name *
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    placeholder="Enter your full name"
                    required
                  />
                </div>

                <div className={styles.field}>
                  <label htmlFor="company">
                    Company Name *
                  </label>
                  <input
                    id="company"
                    name="company"
                    type="text"
                    placeholder="Your organisation"
                    required
                  />
                </div>

                <div className={styles.field}>
                  <label htmlFor="email">
                    Business Email *
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="name@company.com"
                    required
                  />
                </div>

                <div className={styles.field}>
                  <label htmlFor="country">
                    Country *
                  </label>
                  <input
                    id="country"
                    name="country"
                    type="text"
                    placeholder="Your country"
                    required
                  />
                </div>
              </div>

              <div className={styles.field}>
                <label htmlFor="enquiryType">
                  Enquiry Type *
                </label>
                <select
                  id="enquiryType"
                  name="enquiryType"
                  defaultValue=""
                  required
                >
                  <option value="" disabled>
                    Select your enquiry type
                  </option>
                  {enquiryTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <div className={styles.field}>
                <label htmlFor="message">
                  Your Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  placeholder="Tell us about your product requirements or business enquiry..."
                  required
                />
              </div>

              <button
                type="submit"
                className={styles.submitButton}
                disabled={loading}
              >
                {loading ? "Submitting..." : "Submit Enquiry"}
                <span>{loading ? "..." : "↗"}</span>
              </button>

              {status && (
                <div
                  className={
                    status.type === "success"
                      ? styles.successMessage
                      : styles.errorMessage
                  }
                  role="status"
                >
                  {status.message}
                </div>
              )}

              <p className={styles.formDisclaimer}>
                Your information will be used to respond to
                your business enquiry.
              </p>
            </form>
          </div>
        </section>

        {/* CONTACT INFORMATION */}
        <section className={styles.contactInfo}>
          <div className={styles.infoHeading}>
            <span className={styles.eyebrow}>
              03 / CORPORATE CONNECTIONS
            </span>

            <h2>
              Connect with
              <br />
              <span>our team.</span>
            </h2>
          </div>

          
          <div className={styles.infoCards}>
            <article className={styles.infoCard}>
              <span className={styles.infoIndex}>01</span>
              <div className={styles.infoIcon}>⌖</div>
              <h3>Corporate Office</h3>
              <p>
                Plot No 6/3, Road No 11, IDA Nacharam,
                Hyderabad - 500 076, Telangana, India.
              </p>
            </article>

            <article className={styles.infoCard}>
              <span className={styles.infoIndex}>02</span>
              <div className={styles.infoIcon}>☎</div>
              <h3>Telephone</h3>
              <p>
                <a href="tel:+914045255519">
                  +91 404 525 5519
                </a>
              </p>
            </article>

            <article className={styles.infoCard}>
              <span className={styles.infoIndex}>03</span>
              <div className={styles.infoIcon}>✉</div>
              <h3>Email Enquiries</h3>
              <p>
                <a href="mailto:mail@gptpharma.com">
                  mail@gptpharma.com
                </a>
              </p>
              <p>
                <a href="https://www.gptpharma.com">
                  www.gptpharma.com
                </a>
              </p>
            </article>
          </div>

        </section>

        {/* LOCATION */}
        <section className={styles.locationSection}>
          <div className={styles.locationContent}>
            <span className={styles.eyebrow}>
              04 / OUR LOCATION
            </span>

            <h2>
              Built in Hyderabad.
              <br />
              <span>Connected globally.</span>
            </h2>

            <p>
              Our manufacturing operations are based in
              Hyderabad, Telangana, India, supporting our
              pharmaceutical manufacturing capabilities.
            </p>

            <div className={styles.locationTag}>
              <span />
              HYDERABAD · TELANGANA · INDIA
            </div>
          </div>

          
          <div className={styles.locationVisual}>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.5704290863823!2d78.55806767390693!3d17.432391101509893!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb9944b0cb2e37%3A0x264c4c66e3368c28!2sGPT%20Pharmaceuticals%20Pvt.%20Ltd.!5e0!3m2!1sen!2sin!4v1796804890075!5m2!1sen!2sin"
              title="GPT Pharmaceuticals Pvt. Ltd. Location"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>

        </section>

        {/* CLOSING */}
        <section className={styles.closing}>
          <span className={styles.eyebrow}>
            GPT PHARMACEUTICALS PVT. LTD.
          </span>

          <h2>
            A Solution Partner
            <br />
            <span>in Healthcare.</span>
          </h2>

          <p>
            We look forward to building meaningful
            pharmaceutical partnerships.
          </p>

          <Link href="/about" className={styles.closingLink}>
            Discover Our Company <span>↗</span>
          </Link>
        </section>
      </main>
    </>
  );
}
