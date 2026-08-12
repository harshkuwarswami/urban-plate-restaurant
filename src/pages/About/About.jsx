import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Award, Heart, Globe, ArrowRight } from 'lucide-react';
import SectionHeading from '../../components/SectionHeading/SectionHeading';
import Button from '../../components/Button/Button';
import { chefs } from '../../data/teamData';
import styles from './About.module.css';

const useReveal = () => {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    const obs = new IntersectionObserver(
      (e) => e.forEach((x) => x.isIntersecting && x.target.classList.add('visible')),
      { threshold: 0.12 }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);
};

const VALUES = [
  { icon: <Award size={22} />,  title: 'Excellence',   desc: 'Every dish is held to the same standard: perfection. We never compromise on quality, technique, or presentation.' },
  { icon: <Heart size={22} />,  title: 'Passion',      desc: 'Cooking is not just our profession — it is our calling. That love for food is what you taste in every bite.' },
  { icon: <Globe size={22} />,  title: 'Sustainability', desc: 'We partner with ethical farms and suppliers, minimise food waste, and make choices that honour our planet.' },
];

const STATS = [
  { value: '10+', label: 'Years of Excellence' },
  { value: '50+', label: 'Signature Dishes'    },
  { value: '10K+', label: 'Happy Guests'       },
  { value: '3',   label: 'Award-Winning Chefs' },
];

const About = () => {
  useReveal();

  return (
    <main className={`page-enter ${styles.page}`}>
      {/* ── PAGE HERO ─────────────────────────────────────────── */}
      <section className={styles.hero} aria-label="About page hero">
        <div className={styles.heroBg}>
          <img
            src="https://images.unsplash.com/photo-1559329007-40df8a9345d8?w=1800&q=85"
            alt="Urban Plate elegant dining interior"
            className={styles.heroBgImg}
          />
          <div className={styles.heroBgOverlay} />
        </div>
        <div className={`container ${styles.heroContent}`}>
          <span className={styles.heroEyebrow}>Our Story</span>
          <h1 className={styles.heroTitle}>About Urban Plate</h1>
          <div className={styles.heroDivider} />
          <p className={styles.heroSub}>A decade of passion, craft, and unforgettable dining.</p>
        </div>
      </section>

      {/* ── STORY ─────────────────────────────────────────────── */}
      <section className="section" aria-labelledby="story-heading">
        <div className={`container ${styles.storyGrid}`}>
          <div className="reveal">
            <SectionHeading
              eyebrow="Who We Are"
              title="Born From a Love of Food"
              align="left"
              id="story-heading"
            />
            <p className={styles.para}>
              Urban Plate opened its doors in 2014 with a simple but bold ambition: to create a restaurant that Aligarh would talk about for decades. Founded by restaurateur Arjun Bose, the restaurant started as a 30-seat neighbourhood bistro in the heart of the city and has grown into a landmark fine-dining destination.
            </p>
            <p className={styles.para}>
              We believe that exceptional dining is more than great food. It is the memory of a conversation shared over a perfect plate, the warmth of a room that makes you feel instantly at ease, and the knowledge that every element of your evening has been crafted with care.
            </p>
            <p className={styles.para}>
              Today, Urban Plate is home to a team of over 40 culinary and hospitality professionals who share a single obsession — to make every guest's visit their best dining experience of the year.
            </p>
          </div>
          <div className={`${styles.storyImages} reveal reveal-delay-2`}>
            <img
              src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=700&q=85"
              alt="Urban Plate main dining room"
              className={styles.storyImg1}
            />
            <img
              src="https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=600&q=85"
              alt="Urban Plate bar lounge at evening"
              className={styles.storyImg2}
            />
          </div>
        </div>
      </section>

      {/* ── STATS ─────────────────────────────────────────────── */}
      <section className={styles.statsSection} aria-label="Restaurant statistics">
        <div className={`container ${styles.statsGrid}`}>
          {STATS.map(({ value, label }, i) => (
            <div key={label} className={`${styles.stat} reveal reveal-delay-${i + 1}`}>
              <span className={styles.statValue}>{value}</span>
              <span className={styles.statLabel}>{label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── CHEFS ─────────────────────────────────────────────── */}
      <section className={`section ${styles.chefsSection}`} aria-labelledby="chefs-heading">
        <div className="container">
          <div className="reveal">
            <SectionHeading
              eyebrow="Meet the Team"
              title="The Minds Behind the Plates"
              subtitle="Our chefs bring world-class expertise and genuine passion to every dish they create."
              id="chefs-heading"
            />
          </div>
          <div className={styles.chefGrid}>
            {chefs.map((chef, i) => (
              <article key={chef.id} className={`${styles.chefCard} reveal reveal-delay-${i + 1}`}>
                <div className={styles.chefImageWrapper}>
                  <img src={chef.image} alt={chef.alt} className={styles.chefImage} loading="lazy" />
                  <div className={styles.chefOverlay} />
                  <span className={styles.chefSpeciality}>{chef.speciality}</span>
                </div>
                <div className={styles.chefBody}>
                  <h3 className={styles.chefName}>{chef.name}</h3>
                  <span className={styles.chefTitle}>{chef.title}</span>
                  <p className={styles.chefBio}>{chef.bio}</p>
                  <div className={styles.chefExp}>
                    <span className={styles.chefExpValue}>{chef.years}</span>
                    <span className={styles.chefExpLabel}>Years Experience</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── VALUES ────────────────────────────────────────────── */}
      <section className={`section ${styles.valuesSection}`} aria-labelledby="values-heading">
        <div className="container">
          <div className="reveal">
            <SectionHeading
              eyebrow="What We Stand For"
              title="Our Values"
              subtitle="The principles that guide every decision we make in the kitchen and the dining room."
              id="values-heading"
            />
          </div>
          <div className={styles.valuesGrid}>
            {VALUES.map(({ icon, title, desc }, i) => (
              <div key={title} className={`${styles.valueCard} reveal reveal-delay-${i + 1}`}>
                <div className={styles.valueIcon}>{icon}</div>
                <h3 className={styles.valueTitle}>{title}</h3>
                <p className={styles.valueDesc}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── GALLERY STRIP ─────────────────────────────────────── */}
      <section className={styles.galleryStrip} aria-label="Ambience gallery strip">
        {[
          'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&q=80',
          'https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?w=600&q=80',
          'https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=600&q=80',
          'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=80',
        ].map((src, i) => (
          <div key={i} className={styles.stripItem}>
            <img src={src} alt={`Restaurant ambience ${i + 1}`} className={styles.stripImg} loading="lazy" />
          </div>
        ))}
      </section>

      {/* ── CTA ───────────────────────────────────────────────── */}
      <section className={`section-sm ${styles.ctaSection}`}>
        <div className={`container ${styles.ctaInner}`}>
          <div className="reveal">
            <h2 className={styles.ctaTitle}>Ready to Experience It?</h2>
            <p className={styles.ctaText}>Visit us for lunch or dinner and discover what makes Urban Plate truly special.</p>
            <div className={styles.ctaBtns}>
              <Link to="/menu">
                <Button variant="primary">Explore Menu <ArrowRight size={16} /></Button>
              </Link>
              <Link to="/contact#booking">
                <Button variant="ghost">Book a Table</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default About;
