import { useState, useEffect, useRef } from 'react';
import { MapPin, Phone, Mail, Clock, MessageCircle, Send, User, CheckCircle } from 'lucide-react';
import SectionHeading from '../../components/SectionHeading/SectionHeading';
import BookingForm from '../../components/BookingForm/BookingForm';
import Button from '../../components/Button/Button';
import styles from './Contact.module.css';
import {
  WHATSAPP_NUMBER,
  WHATSAPP_ENQUIRY,
  PHONE_DISPLAY,
  PHONE_TEL,
  EMAIL,
  ADDRESS_LINES,
  ADDRESS_SHORT,
  MAPS_QUERY,
  HOURS,
} from '../../data/siteConfig';

const INITIAL_CONTACT = { name: '', email: '', phone: '', message: '' };

const useReveal = () => {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    const obs = new IntersectionObserver(
      (e) => e.forEach((x) => x.isIntersecting && x.target.classList.add('visible')),
      { threshold: 0.1 }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);
};

const Contact = () => {
  useReveal();
  const [contactForm, setContactForm] = useState(INITIAL_CONTACT);
  const [contactErrors, setContactErrors] = useState({});
  const [contactSent, setContactSent] = useState(false);
  const [contactLoading, setContactLoading] = useState(false);
  const bookingRef = useRef(null);

  // Scroll to booking if #booking hash
  useEffect(() => {
    if (window.location.hash === '#booking' && bookingRef.current) {
      setTimeout(() => {
        bookingRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 300);
    }
  }, []);

  const validateContact = () => {
    const errs = {};
    if (!contactForm.name.trim()) errs.name = 'Name is required';
    if (!contactForm.email.trim()) errs.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(contactForm.email)) errs.email = 'Enter a valid email';
    if (!contactForm.message.trim()) errs.message = 'Message is required';
    return errs;
  };

  const handleContactChange = (e) => {
    const { name, value } = e.target;
    setContactForm((p) => ({ ...p, [name]: value }));
    if (contactErrors[name]) setContactErrors((p) => ({ ...p, [name]: '' }));
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    const errs = validateContact();
    if (Object.keys(errs).length) { setContactErrors(errs); return; }
    setContactLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    setContactLoading(false);
    setContactSent(true);
  };

  return (
    <main className={`page-enter ${styles.page}`}>
      {/* ── PAGE HERO ─────────────────────────────────────────── */}
      <section className={styles.hero} aria-label="Contact page hero">
        <div className={styles.heroBg}>
          <img
            src="https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?w=1800&q=85"
            alt="Urban Plate terrace at dusk"
            className={styles.heroBgImg}
          />
          <div className={styles.heroBgOverlay} />
        </div>
        <div className={`container ${styles.heroContent}`}>
          <span className={styles.heroEyebrow}>Get in Touch</span>
          <h1 className={styles.heroTitle}>Contact Us</h1>
          <div className={styles.heroDivider} />
          <p className={styles.heroSub}>We'd love to hear from you.</p>
        </div>
      </section>

      {/* ── INFO + CONTACT FORM ───────────────────────────────── */}
      <section className="section" aria-labelledby="contact-heading">
        <div className="container">
          <div className={`${styles.contactGrid} reveal`}>

            {/* Info Column */}
            <div className={styles.infoCol}>
              <SectionHeading
                eyebrow="Find Us"
                title="Restaurant Info"
                align="left"
                id="contact-heading"
              />

              <ul className={styles.infoList}>
                <li className={styles.infoItem}>
                  <div className={styles.infoIconBox}>
                    <MapPin size={20} />
                  </div>
                  <div>
                    <span className={styles.infoLabel}>Address</span>
                    <p className={styles.infoText}>
                      {ADDRESS_LINES.map((line, i) => (
                        <span key={i}>{line}{i < ADDRESS_LINES.length - 1 && <br />}</span>
                      ))}
                    </p>
                  </div>
                </li>
                <li className={styles.infoItem}>
                  <div className={styles.infoIconBox}>
                    <Phone size={20} />
                  </div>
                  <div>
                    <span className={styles.infoLabel}>Phone</span>
                    <a href={`tel:${PHONE_TEL}`} className={styles.infoLink}>{PHONE_DISPLAY}</a>
                  </div>
                </li>
                <li className={styles.infoItem}>
                  <div className={styles.infoIconBox}>
                    <Mail size={20} />
                  </div>
                  <div>
                    <span className={styles.infoLabel}>Email</span>
                    <a href={`mailto:${EMAIL}`} className={styles.infoLink}>{EMAIL}</a>
                  </div>
                </li>
                <li className={styles.infoItem}>
                  <div className={styles.infoIconBox}>
                    <Clock size={20} />
                  </div>
                  <div>
                    <span className={styles.infoLabel}>Opening Hours</span>
                    {HOURS.map(({ days, time }) => (
                      <p key={days} className={styles.infoText}>{days}: {time}</p>
                    ))}
                  </div>
                </li>
              </ul>

              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_ENQUIRY)}`}
                target="_blank"
                rel="noreferrer"
                className={styles.waBtn}
                aria-label="Chat on WhatsApp"
              >
                <MessageCircle size={20} />
                Chat on WhatsApp
              </a>
            </div>

            {/* Contact Form */}
            <div className={styles.formCol}>
              <h2 className={styles.formTitle}>Send Us a Message</h2>
              <div className={styles.formDivider} />

              {contactSent ? (
                <div className={styles.contactSuccess}>
                  <CheckCircle size={48} className={styles.contactSuccessIcon} />
                  <h3>Message Received!</h3>
                  <p>Thank you for reaching out. We'll get back to you within 24 hours.</p>
                  <Button variant="ghost" onClick={() => { setContactSent(false); setContactForm(INITIAL_CONTACT); }}>
                    Send Another Message
                  </Button>
                </div>
              ) : (
                <form className={styles.contactForm} onSubmit={handleContactSubmit} noValidate>
                  <div className={styles.cRow}>
                    <div className={styles.cField}>
                      <label htmlFor="c-name" className={styles.cLabel}>
                        <User size={13} /> Name
                      </label>
                      <input
                        id="c-name"
                        type="text"
                        name="name"
                        value={contactForm.name}
                        onChange={handleContactChange}
                        placeholder="Your name"
                        className={`${styles.cInput} ${contactErrors.name ? styles.cInputErr : ''}`}
                      />
                      {contactErrors.name && <span className={styles.cErr}>{contactErrors.name}</span>}
                    </div>
                    <div className={styles.cField}>
                      <label htmlFor="c-email" className={styles.cLabel}>
                        <Mail size={13} /> Email
                      </label>
                      <input
                        id="c-email"
                        type="email"
                        name="email"
                        value={contactForm.email}
                        onChange={handleContactChange}
                        placeholder="you@example.com"
                        className={`${styles.cInput} ${contactErrors.email ? styles.cInputErr : ''}`}
                      />
                      {contactErrors.email && <span className={styles.cErr}>{contactErrors.email}</span>}
                    </div>
                  </div>
                  <div className={styles.cField}>
                    <label htmlFor="c-phone" className={styles.cLabel}>
                      <Phone size={13} /> Phone <span className={styles.cOptional}>(Optional)</span>
                    </label>
                    <input
                      id="c-phone"
                      type="tel"
                      name="phone"
                      value={contactForm.phone}
                      onChange={handleContactChange}
                      placeholder="+91 98765 43210"
                      className={styles.cInput}
                    />
                  </div>
                  <div className={styles.cField}>
                    <label htmlFor="c-message" className={styles.cLabel}>
                      <Send size={13} /> Message
                    </label>
                    <textarea
                      id="c-message"
                      name="message"
                      rows={5}
                      value={contactForm.message}
                      onChange={handleContactChange}
                      placeholder="How can we help you?"
                      className={`${styles.cInput} ${styles.cTextarea} ${contactErrors.message ? styles.cInputErr : ''}`}
                    />
                    {contactErrors.message && <span className={styles.cErr}>{contactErrors.message}</span>}
                  </div>
                  <Button type="submit" variant="primary" size="lg" fullWidth disabled={contactLoading}>
                    {contactLoading ? 'Sending…' : 'Send Message'}
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── MAP PLACEHOLDER ───────────────────────────────────── */}
      <section className={styles.mapSection} aria-label="Map location">
        <div className={styles.mapPlaceholder}>
          <div className={styles.mapOverlayContent}>
            <MapPin size={32} className={styles.mapIcon} />
            <p className={styles.mapAddress}>{ADDRESS_SHORT}</p>
            <a
              href={MAPS_QUERY}
              target="_blank"
              rel="noreferrer"
              className={styles.mapLink}
            >
              Open in Google Maps →
            </a>
          </div>
          {/* Real map: replace this div with <iframe> from Google Maps */}
          <img
            src="https://images.unsplash.com/photo-1569336415962-a4bd9f69cd83?w=1400&q=70"
            alt="Map placeholder showing restaurant location area"
            className={styles.mapImg}
          />
          <div className={styles.mapImgOverlay} />
        </div>
      </section>

      {/* ── BOOKING SECTION ───────────────────────────────────── */}
      <section
        id="booking"
        className={`section ${styles.bookingSection}`}
        aria-labelledby="booking-heading"
        ref={bookingRef}
      >
        <div className="container">
          <div className="reveal">
            <SectionHeading
              eyebrow="Reservations"
              title="Book Your Table"
              subtitle="Reserve a table online and we'll confirm your booking within 30 minutes."
              id="booking-heading"
            />
          </div>
          <div className={styles.bookingWrapper}>
            <BookingForm />
          </div>
        </div>
      </section>
    </main>
  );
};

export default Contact;
