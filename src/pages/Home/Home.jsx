import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  Leaf, ShieldCheck, Star, Zap, ArrowRight, UtensilsCrossed,
} from 'lucide-react';
import Button from '../../components/Button/Button';
import SectionHeading from '../../components/SectionHeading/SectionHeading';
import DishCard from '../../components/DishCard/DishCard';
import TestimonialCard from '../../components/TestimonialCard/TestimonialCard';
import { featuredDishes } from '../../data/menuData';
import { testimonials } from '../../data/testimonialsData';
import styles from './Home.module.css';

// Scroll-reveal hook
const useReveal = () => {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.15 }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);
};

const WHY_CARDS = [
  {
    icon: <Leaf size={28} />,
    title: 'Fresh Ingredients',
    desc: 'We source premium, seasonal produce directly from local farms and trusted global suppliers — nothing frozen, nothing processed.',
  },
  {
    icon: <UtensilsCrossed size={28} />,
    title: 'Expert Chefs',
    desc: 'Our culinary team holds international credentials and brings decades of fine-dining experience to every plate they craft.',
  },
  {
    icon: <Star size={28} />,
    title: 'Premium Ambience',
    desc: 'From soft lighting to curated music, every element of our space is designed to make your dining experience truly memorable.',
  },
  {
    icon: <Zap size={28} />,
    title: 'Flawless Service',
    desc: 'Attentive, warm, and never intrusive — our service team anticipates your needs before you even voice them.',
  },
];

const Home = () => {
  useReveal();
  const heroRef = useRef(null);

  return (
    <main>
      {/* ── HERO ─────────────────────────────────────────────── */}
      <section className={styles.hero} ref={heroRef} aria-label="Hero section">
        <div className={styles.heroBg}>
          <img
            src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1800&q=85"
            alt="Urban Plate restaurant ambience"
            className={styles.heroBgImg}
          />
          <div className={styles.heroBgOverlay} />
        </div>

        <div className={`container ${styles.heroContent}`}>
          <span className={styles.heroEyebrow}>Fine Dining Experience</span>
          <h1 className={styles.heroTitle}>
            Urban<br />
            <em>Plate</em>
          </h1>
          <p className={styles.heroTagline}>Taste. Crafted. Remembered.</p>
          <p className={styles.heroDesc}>
            Where culinary artistry meets warm hospitality. Every dish is a journey crafted by world-class chefs using the finest seasonal ingredients.
          </p>
          <div className={styles.heroCtas}>
            <Link to="/menu">
              <Button variant="primary" size="lg">
                View Menu <ArrowRight size={16} />
              </Button>
            </Link>
            <Link to="/contact#booking">
              <Button variant="secondary" size="lg">
                Book a Table
              </Button>
            </Link>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className={styles.scrollIndicator} aria-hidden="true">
          <div className={styles.scrollDot} />
        </div>
      </section>

      {/* ── STATS BAR ────────────────────────────────────────── */}
      <section className={styles.statsBar} aria-label="Restaurant statistics">
        <div className={`container ${styles.statsInner}`}>
          {[
            { value: '10+', label: 'Years of Excellence' },
            { value: '50+', label: 'Signature Dishes'    },
            { value: '10K+', label: 'Happy Guests'       },
            { value: '3',    label: 'Expert Chefs'       },
          ].map(({ value, label }) => (
            <div key={label} className={styles.stat}>
              <span className={styles.statValue}>{value}</span>
              <span className={styles.statLabel}>{label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── FEATURED DISHES ──────────────────────────────────── */}
      <section className="section" aria-labelledby="featured-heading">
        <div className="container">
          <div className="reveal">
            <SectionHeading
              eyebrow="From Our Kitchen"
              title="Featured Dishes"
              subtitle="Handpicked by our Executive Chef — dishes that define the Urban Plate experience."
              id="featured-heading"
            />
          </div>
          <div className={styles.dishGrid}>
            {featuredDishes.map((dish, i) => (
              <div key={dish.id} className={`reveal reveal-delay-${(i % 4) + 1}`}>
                <DishCard dish={dish} />
              </div>
            ))}
          </div>
          <div className={styles.centerBtn}>
            <Link to="/menu">
              <Button variant="ghost">
                Explore Full Menu <ArrowRight size={16} />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* ── ABOUT TEASER ─────────────────────────────────────── */}
      <section className={`section ${styles.aboutSection}`} aria-labelledby="about-heading">
        <div className={`container ${styles.aboutInner}`}>
          <div className={`${styles.aboutImage} reveal`}>
            <img
              src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=700&q=85"
              alt="Chef plating a signature dish at Urban Plate"
              className={styles.aboutImg}
            />
            <div className={styles.aboutImageAccent} />
          </div>

          <div className={`${styles.aboutText} reveal reveal-delay-2`}>
            <SectionHeading
              eyebrow="Our Story"
              title="Crafted with Passion, Served with Love"
              align="left"
            />
            <p className={styles.aboutPara}>
              Urban Plate was born from a single obsession: to create a restaurant where exceptional food and genuine warmth coexist. Founded in 2014, we have grown from a 30-seat neighbourhood bistro into one of the city's most celebrated dining destinations.
            </p>
            <p className={styles.aboutPara}>
              Our team of three exceptional chefs — each with international pedigrees — bring their unique heritage and philosophy to a menu that celebrates both global technique and local ingredients.
            </p>
            <Link to="/about">
              <Button variant="ghost">
                Our Full Story <ArrowRight size={16} />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* ── WHY CHOOSE US ────────────────────────────────────── */}
      <section className={`section ${styles.whySection}`} aria-labelledby="why-heading">
        <div className="container">
          <div className="reveal">
            <SectionHeading
              eyebrow="Why Urban Plate"
              title="The Difference You Feel"
              subtitle="Every detail matters. Here's what makes dining with us unforgettable."
              id="why-heading"
            />
          </div>
          <div className={styles.whyGrid}>
            {WHY_CARDS.map(({ icon, title, desc }, i) => (
              <div key={title} className={`${styles.whyCard} reveal reveal-delay-${i + 1}`}>
                <div className={styles.whyIcon}>{icon}</div>
                <h3 className={styles.whyTitle}>{title}</h3>
                <p className={styles.whyDesc}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ─────────────────────────────────────── */}
      <section className="section" aria-labelledby="testimonials-heading">
        <div className="container">
          <div className="reveal">
            <SectionHeading
              eyebrow="Guest Reviews"
              title="Words That Warm Our Hearts"
              subtitle="Don't take our word for it — hear from those who've dined with us."
              id="testimonials-heading"
            />
          </div>
          <div className={styles.reviewGrid}>
            {testimonials.map((t, i) => (
              <div key={t.id} className={`reveal reveal-delay-${(i % 4) + 1}`}>
                <TestimonialCard testimonial={t} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ───────────────────────────────────────── */}
      <section className={styles.ctaBanner} aria-labelledby="cta-heading">
        <div className={styles.ctaBannerBg}>
          <img
            src="https://images.unsplash.com/photo-1559329007-40df8a9345d8?w=1600&q=80"
            alt="Elegant dining setting at Urban Plate"
            className={styles.ctaBgImg}
          />
          <div className={styles.ctaBgOverlay} />
        </div>
        <div className={`container ${styles.ctaContent}`}>
          <div className="reveal">
            <span className={styles.ctaEyebrow}>Reservations</span>
            <h2 className={styles.ctaTitle} id="cta-heading">
              Your Table is Waiting.
            </h2>
            <p className={styles.ctaSubtitle}>
              Reserve your spot and let us craft an evening you'll remember.
            </p>
            <Link to="/contact#booking">
              <Button variant="primary" size="lg">
                Reserve Now <ArrowRight size={16} />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;
