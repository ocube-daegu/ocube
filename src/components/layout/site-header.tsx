"use client";

import { useEffect, useRef, useState } from "react";
import Image from "@/components/ui/asset-image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { sitePath } from "@/config/site-path";
import { getDictionary, type Locale } from "@/i18n";
import styles from "./site-header.module.css";

/** Normalizes development and exported URLs to one key for active-menu matching. */
function normalizePagePath(path: string) {
  return path.replace(/^\/(ko|en)/, "").replace(/\.html$/, "") || "/index";
}

export function SiteHeader({
  locale,
  tone = "overlay",
  introBackdrop = false,
}: {
  locale: Locale;
  tone?: "overlay" | "light";
  introBackdrop?: boolean;
}) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<string | null>(null);
  const [hidden, setHidden] = useState(false);
  const megaCloseTimer = useRef(0);
  const localize = (href: string) => sitePath(locale, href);
  const currentPage = normalizePagePath(pathname);
  const localePath = (nextLocale: Locale) => sitePath(nextLocale, `${currentPage}.html`);
  const messages = getDictionary(locale);
  const navigation = messages.navigation;

  // Keep scroll reads inside one animation frame to avoid repeated layout work.
  useEffect(() => {
    let isMounted = true;
    let lastY = window.scrollY;
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        if (!isMounted) return;
        const y = window.scrollY;
        setScrolled(y > 30);
        if (megaOpen || mobileOpen) setHidden(false);
        else if (y > 320 && y > lastY + 6) setHidden(true);
        else if (y < lastY - 4 || y <= 320) setHidden(false);
        lastY = y;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      isMounted = false;
      window.removeEventListener("scroll", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [megaOpen, mobileOpen]);

  useEffect(
    () => () => {
      window.clearTimeout(megaCloseTimer.current);
    },
    [],
  );

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const light = tone === "light";
  const solid = (light || scrolled || megaOpen) && !mobileOpen;
  const headerState = [
    styles.header,
    solid && styles.solid,
    light && styles.light,
    mobileOpen && styles.mobileHeaderOpen,
    hidden && styles.hidden,
  ]
    .filter(Boolean)
    .join(" ");

  const openMegaMenu = (label: string) => {
    window.clearTimeout(megaCloseTimer.current);
    setActiveMenu(label);
    setMegaOpen(true);
    setHidden(false);
  };

  const holdMegaMenu = () => window.clearTimeout(megaCloseTimer.current);

  const closeMegaMenu = () => {
    window.clearTimeout(megaCloseTimer.current);
    megaCloseTimer.current = window.setTimeout(() => {
      setMegaOpen(false);
      setActiveMenu(null);
    }, 140);
  };

  const closeMegaImmediately = () => {
    window.clearTimeout(megaCloseTimer.current);
    setMegaOpen(false);
    setActiveMenu(null);
  };

  const handleMobileLinkClick = () => {
    setMobileOpen(false);
    setMobileSection(null);
  };

  return (
    <>
      <a href="#main-content" className={styles.skipLink}>
        {messages.common.skipToContent}
      </a>
      <header
        key={currentPage}
        className={headerState}
        onMouseEnter={holdMegaMenu}
        onMouseLeave={closeMegaMenu}
      >
        {introBackdrop && (
          <span
            className={styles.introBackdropLayer}
            data-header-intro-backdrop
            aria-hidden="true"
          />
        )}
        <div className={styles.inner}>
          <Link
            href={localize("/index.html")}
            className={styles.logo}
            aria-label={messages.common.homeLabel}
            onClick={closeMegaImmediately}
          >
            <Image src="/assets/ci_01.avif" alt="OCUBE" width={462} height={140} preload />
          </Link>

          <nav
            className={`${styles.desktopNavigation} ${megaOpen ? styles.desktopNavigationExpanded : ""}`}
            aria-label={messages.common.mainNavigation}
          >
            {navigation.map((item) => (
              <button
                key={item.label}
                type="button"
                aria-expanded={megaOpen}
                className={activeMenu === item.label ? styles.activeTrigger : undefined}
                onMouseEnter={() => openMegaMenu(item.label)}
                onFocus={() => openMegaMenu(item.label)}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className={styles.actions}>
            <Link
              href={localePath("ko")}
              aria-current={locale === "ko" ? "page" : undefined}
              className={locale === "ko" ? styles.activeLocale : styles.locale}
            >
              KR
            </Link>
            <Link
              href={localePath("en")}
              aria-current={locale === "en" ? "page" : undefined}
              className={locale === "en" ? styles.activeLocale : styles.locale}
            >
              EN
            </Link>
            <Link
              href={localize("/contact.html")}
              className={styles.contact}
              onClick={closeMegaImmediately}
            >
              {messages.common.contact}
            </Link>
          </div>

          <button
            type="button"
            className={styles.mobileToggle}
            aria-label={mobileOpen ? messages.common.closeMenu : messages.common.openMenu}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMobileOpen((value) => !value)}
          >
            <span
              className={`${styles.menuIcon} ${mobileOpen ? styles.menuIconOpen : ""}`}
              aria-hidden="true"
            >
              <span />
              <span />
              <span />
            </span>
          </button>
        </div>

        <div
          className={`${styles.megaMenu} ${megaOpen ? styles.megaOpen : ""}`}
          onMouseEnter={holdMegaMenu}
        >
          <div className={styles.megaGrid}>
            {navigation.map((item) => (
              <div key={item.label}>
                {item.links.map((link) => {
                  const current = currentPage === normalizePagePath(link.href);

                  return (
                    <Link
                      key={link.href}
                      href={localize(link.href)}
                      aria-current={current ? "page" : undefined}
                      className={current ? styles.activeSubmenu : undefined}
                      onClick={closeMegaImmediately}
                    >
                      {link.label}
                    </Link>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </header>

      <nav
        id="mobile-navigation"
        className={`${styles.mobileNavigation} ${mobileOpen ? styles.mobileOpen : ""}`}
        aria-label={messages.common.mobileNavigation}
      >
        <div className={styles.mobileNavigationInner}>
          <div className={styles.mobileLocales} aria-label="Language">
            <Link href={localePath("ko")} aria-current={locale === "ko" ? "page" : undefined}>
              KR
            </Link>
            <Link href={localePath("en")} aria-current={locale === "en" ? "page" : undefined}>
              EN
            </Link>
          </div>
          <div className={styles.mobileMenuList}>
            {navigation.map((item) => {
              const open = mobileSection === item.label;
              return (
                <div className={styles.mobileGroup} key={item.label}>
                  <button
                    type="button"
                    onClick={() => setMobileSection(open ? null : item.label)}
                    aria-expanded={open}
                  >
                    {item.label}
                    <span className={styles.mobileChevron} aria-hidden="true">
                      <svg viewBox="0 0 20 20">
                        <path d="m5.5 7.5 4.5 4.5 4.5-4.5" />
                      </svg>
                    </span>
                  </button>
                  {open && (
                    <div className={styles.mobileLinks}>
                      {item.links.map((link) => (
                        <Link
                          key={link.href}
                          href={localize(link.href)}
                          onClick={handleMobileLinkClick}
                        >
                          {link.label}
                          <small>{link.description}</small>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
          <Link
            href={localize("/contact.html")}
            className={styles.mobileContact}
            onClick={handleMobileLinkClick}
          >
            {messages.common.contact}
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </nav>
    </>
  );
}
