"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import styles from "./Header.module.css";

const navigation = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Products", href: "/products" },
  // { label: "Quality", href: "/quality" },
  // { label: "Capabilities", href: "/capabilities" },
  { label: "Contact", href: "/contact" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={styles.header}>

      {/* TOP INFORMATION BAR */}
      <div className={styles.topBar}>
        <div className={styles.topBarInner}>
          <span> Pharamceutical Formulation Intermediates ( PFIs)</span>
          <span>Mail : mail@gptpharma.com  | contact : +91 404 525 5519 </span>
        </div>
      </div>

      {/* MAIN HEADER */}
      <div className={styles.mainHeader}>
        <div className={styles.container}>

          {/* BRAND */}
          <Link
            href="/"
            className={styles.brand}
            onClick={closeMenu}
          >
            <Image
              src="/logo/gpt-pharma-logo.png"
              alt="GPT Pharmaceitical"
              width={54}
              height={54}
              priority
              className={styles.logo}
            />

            <div className={styles.brandText}>
              <span className={styles.brandName}>GPT PHARMACEUTICALS</span>
              <span className={styles.brandTagline}>
                A Solution Partner in Health Care
              </span>
            </div>
          </Link>

          {/* DESKTOP NAVIGATION */}
          <nav className={styles.desktopNav} aria-label="Main navigation">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={
                  pathname === item.href ? styles.activeLink : ""
                }
                aria-current={
                  pathname === item.href ? "page" : undefined
                }
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* CONTACT BUTTON */}
          <Link href="/contact" className={styles.desktopCta}>
            <span>Let's Connect</span>
            <span className={styles.ctaArrow}>↗</span>
          </Link>

          
            <button
              type="button"
              className={`${styles.menuToggle} ${
                menuOpen ? styles.menuActive : ""
              }`}
              onClick={() => setMenuOpen((previous) => !previous)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
            >
              <span className={styles.toggleIcon}>
                <span />
                <span />
              </span>

            </button>

        </div>
      </div>

      {/* MOBILE NAVIGATION */}
      <div
        id="mobile-navigation"
        className={`${styles.mobileNav} ${
          menuOpen ? styles.mobileNavOpen : ""
        }`}
        inert={!menuOpen}
      >
        <nav aria-label="Mobile navigation">
          {navigation.map((item, index) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={closeMenu}
              className={
                pathname === item.href ? styles.mobileActive : ""
              }
            >
              <span className={styles.mobileNumber}>
                0{index + 1}
              </span>

              <span className={styles.mobileLabel}>
                {item.label}
              </span>

              <span className={styles.mobileArrow}>↗</span>
            </Link>
          ))}

          <Link
            href="/contact"
            className={styles.mobileCta}
            onClick={closeMenu}
          >
            Let's Connect <span>↗</span>
          </Link>
        </nav>
      </div>

    </header>
  );
}
