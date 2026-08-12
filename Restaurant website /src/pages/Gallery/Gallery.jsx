import { useState, useEffect } from 'react';
import SectionHeading from '../../components/SectionHeading/SectionHeading';
import GalleryModal from '../../components/GalleryModal/GalleryModal';
import { galleryItems, galleryCategories } from '../../data/galleryData';
import styles from './Gallery.module.css';

const Gallery = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [displayed, setDisplayed] = useState(galleryItems);
  const [animating, setAnimating] = useState(false);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    setAnimating(true);
    const t = setTimeout(() => {
      setDisplayed(
        activeCategory === 'all'
          ? galleryItems
          : galleryItems.filter((i) => i.category === activeCategory)
      );
      setAnimating(false);
    }, 200);
    return () => clearTimeout(t);
  }, [activeCategory]);

  // Scroll reveal
  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    const obs = new IntersectionObserver(
      (e) => e.forEach((x) => x.isIntersecting && x.target.classList.add('visible')),
      { threshold: 0.1 }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <main className={`page-enter ${styles.page}`}>
      {/* ── PAGE HERO ─────────────────────────────────────────── */}
      <section className={styles.hero} aria-label="Gallery page hero">
        <div className={styles.heroBg}>
          <img
            src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1800&q=85"
            alt="Urban Plate restaurant interior"
            className={styles.heroBgImg}
          />
          <div className={styles.heroBgOverlay} />
        </div>
        <div className={`container ${styles.heroContent}`}>
          <span className={styles.heroEyebrow}>Visual Story</span>
          <h1 className={styles.heroTitle}>Our Gallery</h1>
          <div className={styles.heroDivider} />
          <p className={styles.heroSub}>Food. Ambience. Craft. People.</p>
        </div>
      </section>

      {/* ── FILTER ────────────────────────────────────────────── */}
      <section className={styles.filterSection} aria-label="Gallery filter">
        <div className="container">
          <nav className={styles.filterNav} role="tablist" aria-label="Gallery categories">
            {galleryCategories.map(({ id, label }) => (
              <button
                key={id}
                role="tab"
                aria-selected={activeCategory === id}
                className={`${styles.filterBtn} ${activeCategory === id ? styles.filterActive : ''}`}
                onClick={() => setActiveCategory(id)}
              >
                {label}
              </button>
            ))}
          </nav>
        </div>
      </section>

      {/* ── GALLERY GRID ──────────────────────────────────────── */}
      <section className="section-sm">
        <div className="container">
          <div className={`${styles.galleryGrid} ${animating ? styles.fadeOut : styles.fadeIn}`}>
            {displayed.map((item, i) => (
              <button
                key={item.id}
                className={`${styles.galleryItem} reveal reveal-delay-${(i % 4) + 1}`}
                onClick={() => setSelected(item)}
                aria-label={`View ${item.title}`}
              >
                <img
                  src={item.image}
                  alt={item.alt}
                  className={styles.galleryImg}
                  loading="lazy"
                />
                <div className={styles.galleryOverlay}>
                  <span className={styles.galleryTitle}>{item.title}</span>
                  <span className={styles.galleryCat}>{item.category}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── LIGHTBOX ──────────────────────────────────────────── */}
      {selected && (
        <GalleryModal
          item={selected}
          items={displayed}
          onClose={() => setSelected(null)}
          onNavigate={setSelected}
        />
      )}
    </main>
  );
};

export default Gallery;
