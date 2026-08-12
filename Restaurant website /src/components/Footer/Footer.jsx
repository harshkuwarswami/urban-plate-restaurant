import { Link } from 'react-router-dom';
import { UtensilsCrossed, MapPin, Phone, Mail, Clock } from 'lucide-react';
import styles from './Footer.module.css';
import {
  ADDRESS_LINES,
  PHONE_DISPLAY,
  PHONE_TEL,
  EMAIL,
  HOURS,
  SOCIAL_LINKS,
} from '../../data/siteConfig';

// Inline social SVGs (platform icons not in lucide-react)
const SocialIcons = {
  Instagram: () => (
    <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18" aria-hidden="true">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
    </svg>
  ),
  Facebook: () => (
    <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18" aria-hidden="true">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
    </svg>
  ),
  Twitter: () => (
    <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
    </svg>
  ),
  Youtube: () => (
    <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18" aria-hidden="true">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
    </svg>
  ),
};

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer} role="contentinfo">
      <div className={`container ${styles.grid}`}>
        {/* Brand */}
        <div className={styles.brand}>
          <Link to="/" className={styles.logo}>
            <UtensilsCrossed size={20} className={styles.logoIcon} />
            <span>Urban Plate</span>
          </Link>
          <p className={styles.tagline}>Taste. Crafted. Remembered.</p>
          <p className={styles.bio}>
            A premium dining destination where every plate tells a story of passion, craft, and the finest ingredients from around the world.
          </p>
          <div className={styles.socials}>
            {[
              { href: SOCIAL_LINKS.instagram, label: 'Instagram', Icon: SocialIcons.Instagram },
              { href: SOCIAL_LINKS.facebook,  label: 'Facebook',  Icon: SocialIcons.Facebook  },
              { href: SOCIAL_LINKS.twitter,   label: 'Twitter/X', Icon: SocialIcons.Twitter   },
              { href: SOCIAL_LINKS.youtube,   label: 'YouTube',   Icon: SocialIcons.Youtube   },
            ].map(({ href, label, Icon }) => (
              <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} className={styles.social}>
                <Icon />
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div className={styles.column}>
          <h3 className={styles.colTitle}>Quick Links</h3>
          <ul className={styles.linkList}>
            {[
              { to: '/',        label: 'Home'    },
              { to: '/about',   label: 'About Us' },
              { to: '/menu',    label: 'Our Menu' },
              { to: '/gallery', label: 'Gallery'  },
              { to: '/contact', label: 'Contact'  },
            ].map(({ to, label }) => (
              <li key={to}>
                <Link to={to} className={styles.link}>{label}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Opening Hours */}
        <div className={styles.column}>
          <h3 className={styles.colTitle}>Opening Hours</h3>
          <ul className={styles.hoursList}>
            {HOURS.map(({ days, time }) => (
              <li key={days} className={styles.hoursItem}>
                <Clock size={14} className={styles.hoursIcon} />
                <div>
                  <span className={styles.day}>{days}</span>
                  <span className={styles.time}>{time}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div className={styles.column}>
          <h3 className={styles.colTitle}>Contact Us</h3>
          <ul className={styles.contactList}>
            <li className={styles.contactItem}>
              <MapPin size={16} className={styles.contactIcon} />
              <span>
                {ADDRESS_LINES.map((line, i) => (
                  <span key={i}>{line}{i < ADDRESS_LINES.length - 1 && <br />}</span>
                ))}
              </span>
            </li>
            <li className={styles.contactItem}>
              <Phone size={16} className={styles.contactIcon} />
              <a href={`tel:${PHONE_TEL}`} className={styles.contactLink}>{PHONE_DISPLAY}</a>
            </li>
            <li className={styles.contactItem}>
              <Mail size={16} className={styles.contactIcon} />
              <a href={`mailto:${EMAIL}`} className={styles.contactLink}>{EMAIL}</a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className={styles.bottomBar}>
        <div className="container">
          <p className={styles.copyright}>
            © {year} Urban Plate. All rights reserved. Crafted with passion.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
