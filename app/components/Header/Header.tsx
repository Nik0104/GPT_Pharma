// "use client";

// import { useState } from "react";
// import Link from "next/link";
// import Image from "next/image";
// import { usePathname } from "next/navigation";
// import styles from "./Header.module.css";

// const navigation = [
//   { label: "Home", href: "/" },
//   { label: "About Us", href: "/about" },
//   { label: "Products", href: "/products" },
//   { label: "Quality", href: "/quality" },
//   // { label: "Capabilities", href: "/capabilities" },
//   { label: "Contact", href: "/contact" },
// ];

// export default function Header() {
//   const [menuOpen, setMenuOpen] = useState(false);
//   const pathname = usePathname();

//   const closeMenu = () => setMenuOpen(false);

//   return (
//     <header className={styles.header}>

//       {/* TOP INFORMATION BAR */}
//       <div className={styles.topBar}>
//         <div className={styles.topBarInner}>
//           <span> Pharamceutical Formulation Intermediates ( PFIs)</span>
//           <span>Mail : mail@gptpharma.com  | contact : +91 404 525 5519 </span>
//         </div>
//       </div>

//       {/* MAIN HEADER */}
//       <div className={styles.mainHeader}>
//         <div className={styles.container}>

//           {/* BRAND */}
//           <Link
//             href="/"
//             className={styles.brand}
//             onClick={closeMenu}
//           >
//             <Image
//               src="/logo/gpt-pharma-logo.png"
//               alt="GPT Pharmaceitical"
//               width={54}
//               height={54}
//               priority
//               className={styles.logo}
//             />

//             <div className={styles.brandText}>
//               <span className={styles.brandName}>GPT PHARMACEUTICALS</span>
//               <span className={styles.brandTagline}>
//                 A Solution Partner in Health Care
//               </span>
//             </div>
//           </Link>

//           {/* DESKTOP NAVIGATION */}
//           <nav className={styles.desktopNav} aria-label="Main navigation">
//             {navigation.map((item) => (
//               <Link
//                 key={item.href}
//                 href={item.href}
//                 className={
//                   pathname === item.href ? styles.activeLink : ""
//                 }
//                 aria-current={
//                   pathname === item.href ? "page" : undefined
//                 }
//               >
//                 {item.label}
//               </Link>
//             ))}
//           </nav>

//           {/* CONTACT BUTTON */}
//           <Link href="/contact" className={styles.desktopCta}>
//             <span>Let's Connect</span>
//             <span className={styles.ctaArrow}>↗</span>
//           </Link>

          
//             <button
//               type="button"
//               className={`${styles.menuToggle} ${
//                 menuOpen ? styles.menuActive : ""
//               }`}
//               onClick={() => setMenuOpen((previous) => !previous)}
//               aria-label={menuOpen ? "Close menu" : "Open menu"}
//               aria-expanded={menuOpen}
//               aria-controls="mobile-navigation"
//             >
//               <span className={styles.toggleIcon}>
//                 <span />
//                 <span />
//               </span>

//             </button>

//         </div>
//       </div>

//       {/* MOBILE NAVIGATION */}
//       <div
//         id="mobile-navigation"
//         className={`${styles.mobileNav} ${
//           menuOpen ? styles.mobileNavOpen : ""
//         }`}
//         inert={!menuOpen}
//       >
//         <nav aria-label="Mobile navigation">
//           {navigation.map((item, index) => (
//             <Link
//               key={item.href}
//               href={item.href}
//               onClick={closeMenu}
//               className={
//                 pathname === item.href ? styles.mobileActive : ""
//               }
//             >
//               <span className={styles.mobileNumber}>
//                 0{index + 1}
//               </span>

//               <span className={styles.mobileLabel}>
//                 {item.label}
//               </span>

//               <span className={styles.mobileArrow}>↗</span>
//             </Link>
//           ))}

//           <Link
//             href="/contact"
//             className={styles.mobileCta}
//             onClick={closeMenu}
//           >
//             Let's Connect <span>↗</span>
//           </Link>
//         </nav>
//       </div>

//     </header>
//   );
// }



"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import styles from "./Header.module.css";

const navigation = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Quality", href: "/quality" },
  { label: "Contact", href: "/contact" },
];

const productCategories = [
  {
    name: "Anti Ulcer",
    products: [
      { name: "Omeprazole Pellets", slug: "omeprazole-pellets" },
      { name: "Esomeprazole Pellets", slug: "esomeprazole-pellets" },
      { name: "Lansoprazole Pellets", slug: "lansoprazole-pellets" },
      { name: "Pantoprazole Pellets", slug: "pantoprazole-pellets" },
      { name: "Rabeprazole Pellets", slug: "rabeprazole-pellets" },
      { name: "Dexlansoprazole DDR Pellets", slug: "dexlansoprazole-ddr-pellets" },
    ],
  },
  {
    name: "Anti Fungal",
    products: [
      { name: "Itraconazole Pellets", slug: "itraconazole-pellets" },
    ],
  },
  {
    name: "Anti Inflammatory",
    products: [
      { name: "Diclofenac Sodium SR Pellets", slug: "diclofenac-sodium-sr-pellets" },
      { name: "Aspirin Pellets", slug: "aspirin-pellets" },
      { name: "Diclofenac Potassium SR Pellets", slug: "diclofenac-potassium-sr-pellets" },
    ],
  },
  {
    name: "Anti Depressant",
    products: [
      { name: "Venlafaxine HCl SR Pellets", slug: "venlafaxine-hcl-sr-pellets" },
      { name: "Duloxetine Pellets", slug: "duloxetine-pellets" },
    ],
  },
  {
    name: "Anti Spasmodics",
    products: [
      { name: "Mebeverine HCl SR Pellets", slug: "mebeverine-hcl-sr-pellets" },
    ],
  },
  {
    name: "Digestive Enzyme",
    products: [
      { name: "Pancreatin Pellets", slug: "pancreatin-pellets" },
    ],
  },
  {
    name: "Prostatic Hypertrophy",
    products: [
      { name: "Tamsulosin HCl SR Pellets", slug: "tamsulosin-hcl-sr-pellets" },
    ],
  },
  {
    name: "Ulcerative Colitis",
    products: [
      { name: "Mesalamine Retard Granules", slug: "mesalamine-retard-granules" },
    ],
  },
  {
    name: "Minerals & Vitamins",
    products: [
      { name: "Folic Acid Pellets", slug: "folic-acid-pellets" },
      { name: "Dried Ferrous Sulphate Pellets", slug: "dried-ferrous-sulphate-pellets" },
    ],
  },
  {
    name: "Anti Obesity",
    products: [
      { name: "Orlistat Pellets", slug: "orlistat-pellets" },
    ],
  },
  {
    name: "Urinary Analgesic",
    products: [
      { name: "Phenazopyridine HCl DC Granules", slug: "phenazopyridine-hcl-dc-granules" },
    ],
  },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const [mobileCategory, setMobileCategory] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState("Anti Ulcer");

  const pathname = usePathname();
  const productsActive = pathname.startsWith("/products");

  const closeMenu = () => {
    setMenuOpen(false);
    setMobileProductsOpen(false);
    setMobileCategory(null);
  };

  return (
    <header className={styles.header}>
      {/* TOP INFORMATION BAR */}
      <div className={styles.topBar}>
        <div className={styles.topBarInner}>
          <span>Pharmaceutical Formulation Intermediates (PFIs)</span>
          <span>
            Mail : mail@gptpharma.com | Contact : +91 404 525 5519
          </span>
        </div>
      </div>

      {/* MAIN HEADER */}
      <div className={styles.mainHeader}>
        <div className={styles.container}>
          <Link href="/" className={styles.brand} onClick={closeMenu}>
            <Image
              src="/logo/gpt-pharma-logo.png"
              alt="GPT Pharmaceuticals"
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
            {navigation.slice(0, 2).map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={pathname === item.href ? styles.activeLink : ""}
              >
                {item.label}
              </Link>
            ))}

            {/* PRODUCTS MEGA MENU */}
            <div className={styles.dropdown}>
              <Link
                href="/products"
                className={`${styles.dropdownTrigger} ${
                  productsActive ? styles.activeLink : ""
                }`}
                aria-haspopup="true"
              >
                Products
                <span className={styles.dropdownArrow}>⌄</span>
              </Link>

              <div className={styles.dropdownMenu}>
                <div className={styles.dropdownHeader}>
                  <span>OUR PRODUCT PORTFOLIO</span>
                  <h3>Explore our formulations</h3>
                  <p>
                    Browse pharmaceutical products by therapeutic category.
                  </p>
                </div>

                <div className={styles.megaContent}>
                  <div className={styles.categoryPanel}>
                    {productCategories.map((category) => (
                      <button
                        key={category.name}
                        type="button"
                        className={
                          selectedCategory === category.name
                            ? styles.categoryActive
                            : styles.categoryButton
                        }
                        onMouseEnter={() => setSelectedCategory(category.name)}
                        onClick={() => setSelectedCategory(category.name)}
                        aria-pressed={selectedCategory === category.name}
                      >
                        <span>{category.name}</span>
                        <span>›</span>
                      </button>
                    ))}
                  </div>

                  <div className={styles.productPanel}>
                    {productCategories
                      .filter((category) => category.name === selectedCategory)
                      .map((category) => (
                        <div key={category.name}>
                          <span className={styles.productPanelLabel}>
                            {category.name.toUpperCase()}
                          </span>

                          <h3>Explore Products</h3>

                          {category.products.map((product) => (
                            <Link
                              key={product.slug}
                              href={`/products/${product.slug}`}
                              className={styles.megaProductLink}
                            >
                              <span>{product.name}</span>
                              <span>↗</span>
                            </Link>
                          ))}

                          <Link
                            href={`/products?category=${encodeURIComponent(category.name)}`}
                            className={styles.categoryViewAll}
                          >
                            View category in catalogue →
                          </Link>
                        </div>
                      ))}
                  </div>
                </div>

                <Link href="/products" className={styles.viewAllProducts}>
                  View All Products <span>↗</span>
                </Link>
              </div>
            </div>

            {navigation.slice(2).map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={pathname === item.href ? styles.activeLink : ""}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <Link href="/contact" className={styles.desktopCta}>
            <span>Let's Connect</span>
            <span className={styles.ctaArrow}>↗</span>
          </Link>

          {/* MOBILE TOGGLE */}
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
          {navigation.slice(0, 2).map((item, index) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={closeMenu}
              className={pathname === item.href ? styles.mobileActive : ""}
            >
              <span className={styles.mobileNumber}>0{index + 1}</span>
              <span className={styles.mobileLabel}>{item.label}</span>
              <span className={styles.mobileArrow}>↗</span>
            </Link>
          ))}

          {/* MOBILE PRODUCTS */}
          <div className={styles.mobileProductGroup}>
            <button
              type="button"
              className={`${styles.mobileProductToggle} ${
                productsActive ? styles.mobileActive : ""
              }`}
              onClick={() => setMobileProductsOpen((previous) => !previous)}
              aria-expanded={mobileProductsOpen}
            >
              <span className={styles.mobileNumber}>03</span>
              <span className={styles.mobileLabel}>Products</span>
              <span className={styles.mobileArrow}>
                {mobileProductsOpen ? "−" : "+"}
              </span>
            </button>

            {mobileProductsOpen && (
              <div className={styles.mobileProductLinks}>
                <Link href="/products" onClick={closeMenu}>
                  View All Products
                </Link>

                {productCategories.map((category) => (
                  <div key={category.name} className={styles.mobileCategory}>
                    <button
                      type="button"
                      onClick={() =>
                        setMobileCategory(
                          mobileCategory === category.name
                            ? null
                            : category.name
                        )
                      }
                      aria-expanded={mobileCategory === category.name}
                    >
                      <span>{category.name}</span>
                      <span>
                        {mobileCategory === category.name ? "−" : "+"}
                      </span>
                    </button>

                    {mobileCategory === category.name && (
                      <div className={styles.mobileNestedProducts}>
                        {category.products.map((product) => (
                          <Link
                            key={product.slug}
                            href={`/products/${product.slug}`}
                            onClick={closeMenu}
                          >
                            {product.name}
                          </Link>
                        ))}

                        <Link
                          href={`/products?category=${encodeURIComponent(category.name)}`}
                          onClick={closeMenu}
                        >
                          View category →
                        </Link>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          {navigation.slice(2).map((item, index) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={closeMenu}
              className={pathname === item.href ? styles.mobileActive : ""}
            >
              <span className={styles.mobileNumber}>0{index + 4}</span>
              <span className={styles.mobileLabel}>{item.label}</span>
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
