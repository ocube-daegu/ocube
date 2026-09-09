import Image from "@/components/ui/asset-image";
import Link from "next/link";
import { sitePath } from "@/config/site-path";
import { getDictionary, type FooterCalloutKey, type Locale } from "@/i18n";
import styles from "./site-footer.module.css";

export function SiteFooter({
  locale,
  calloutKey,
}: {
  locale: Locale;
  calloutKey?: FooterCalloutKey;
}) {
  const localize = (href: string) => sitePath(locale, href);
  const messages = getDictionary(locale);
  const footer = messages.footer;
  const callout = calloutKey ? footer.callouts[calloutKey] : footer;

  return (
    <footer id="contact" className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.callout}>
          <div>
            <h2>{callout.title}</h2>
            <p>{callout.description}</p>
          </div>
          <Link
            href={localize("/contact.html")}
            className={styles.contact}
            aria-label={messages.common.contact}
          >
            <Image
              src="/assets/footer/contact-arrow-right.svg"
              alt=""
              width={48}
              height={48}
              aria-hidden="true"
            />
          </Link>
        </div>

        <div className={styles.information}>
          <div>
            <div className={styles.identity}>
              <Image src="/assets/ci_01.avif" alt="OCUBE" width={132} height={40} />
              <span>OCUBE CO.,LTD.</span>
            </div>
            <dl className={styles.offices}>
              {footer.offices.map(([code, address]) => (
                <div key={code}>
                  <dt>{code}</dt>
                  <dd>{address}</dd>
                </div>
              ))}
            </dl>
          </div>

          <nav className={styles.navigation} aria-label="Footer navigation">
            {footer.navigation.map((column, index) => (
              <div key={`${column.label}-${index}`}>
                {column.label ? <p>{column.label}</p> : <span aria-hidden="true" />}
                {column.links.map((link) => (
                  <Link key={link.href} href={localize(link.href)}>
                    {link.label}
                  </Link>
                ))}
              </div>
            ))}
          </nav>
        </div>

        <div className={styles.legal}>
          <span className={styles.desktopCopyright}>{footer.copyright}</span>
          <span className={styles.mobileCopyright}>Copyright © OCUBE Co., Ltd.</span>
          <Link className={styles.privacyLink} href={localize("/privacy.html")}>
            {footer.privacyPolicy}
          </Link>
        </div>
      </div>
    </footer>
  );
}
