import React from "react";
import Link from "next/link";
import styles from "./Footer.module.css";
import { Compass, Layers, Calendar, Bookmark, Sparkles, Heart } from "lucide-react";
import BrandLogo from "./BrandLogo";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.container}`}>
        <div className={styles.mainRow}>
          <div className={styles.brandSide}>
            <Link href="/" className={styles.logo} aria-label="NextGen Anime — Home">
              <BrandLogo size="md" />
            </Link>
            <p className={styles.tagline}>
              Curated anime streaming, intelligent discovery &amp; real-time metadata.
            </p>
          </div>

          <div className={styles.linksRow}>
            <Link href="/discover" className={styles.navLink}>
              <Compass size={14} /> <span>Discover</span>
            </Link>
            <Link href="/seasonal" className={styles.navLink}>
              <Layers size={14} /> <span>Seasonal</span>
            </Link>
            <Link href="/calendar" className={styles.navLink}>
              <Calendar size={14} /> <span>Calendar</span>
            </Link>
            <Link href="/watchlist" className={styles.navLink}>
              <Bookmark size={14} /> <span>Watchlist</span>
            </Link>
            <Link href="/simulators" className={styles.navLink}>
              <Sparkles size={14} /> <span>Simulators</span>
            </Link>
          </div>

          <div className={styles.socialSide}>
            <a
              href="https://instagram.com/itxz_baka"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.instagramBadge}
              title="Follow @itxz_baka on Instagram"
              aria-label="Instagram @itxz_baka"
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className={styles.instagramIcon}
                aria-hidden="true"
              >
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
              <span>@itxz_baka</span>
            </a>
          </div>
        </div>

        <div className={styles.bottomBar}>
          <p className={styles.copyright}>
            &copy; {new Date().getFullYear()} NextGen Anime. All rights belong to respective studios &amp; creators.
          </p>
          <div className={styles.madeWith}>
            <span>Crafted with</span> <Heart size={13} className={styles.heartIcon} /> <span>for anime lovers</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
