"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import { logoSrc, navItems, siteName } from "@/data/landing-content";

import styles from "./site-shell.module.css";

export function MobileNavigation() {
  const detailsRef = useRef<HTMLDetailsElement>(null);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        detailsRef.current?.removeAttribute("open");
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  const close = () => {
    detailsRef.current?.removeAttribute("open");
    setIsOpen(false);
  };

  return (
    <div className={styles.mobileNavigation}>
      <Link className={styles.mobileBrand} href="/" aria-label={siteName}>
        <Image
          src={logoSrc}
          alt={siteName}
          width={180}
          height={58}
          className={styles.mobileLogo}
          priority
        />
      </Link>

      <details
        ref={detailsRef}
        className={styles.mobileMenuDetails}
        onToggle={(event) => setIsOpen(event.currentTarget.open)}
      >
        <summary
          className={styles.menuButton}
          aria-label={isOpen ? "Fermer le menu" : "Ouvrir le menu"}
          aria-controls="mobile-navigation-menu"
          aria-expanded={isOpen}
        >
          <span />
          <span />
        </summary>

        <div id="mobile-navigation-menu" className={styles.mobileMenu}>
          <nav className={styles.mobileMenuLinks}>
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} onClick={close}>
                {item.label}
              </Link>
            ))}
          </nav>

          <div className={styles.mobileMenuActions}>
            <Link href="/formations" onClick={close}>
              Explorer les formations
            </Link>
            <Link href="/contact" onClick={close}>
              Candidater
            </Link>
          </div>
        </div>
      </details>
    </div>
  );
}
