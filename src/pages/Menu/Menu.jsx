import { useState, useEffect } from 'react';
import SectionHeading from '../../components/SectionHeading/SectionHeading';
import MenuCard from '../../components/MenuCard/MenuCard';
import { menuItems, menuCategories } from '../../data/menuData';
import styles from './Menu.module.css';

const Menu = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [displayed, setDisplayed] = useState(menuItems);
  const [animating, setAnimating] = useState(false);

  useEffect(() => {
    setAnimating(true);
    const t = setTimeout(() => {
      setDisplayed(
        activeCategory === 'all'
          ? menuItems
          : menuItems.filter((i) => i.category === activeCategory)
      );
      setAnimating(false);
    }, 200);
    return () => clearTimeout(t);
  }, [activeCategory]);

  return (
    <main className={`page-enter ${styles.page}`}>
      {/* ── PAGE HERO ─────────────────────────────────────────── */}
      <section className={styles.hero} aria-label="Menu page hero">
        <div className={styles.heroBg}>
          <img
            src="https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=1800&q=85"
            alt="Food spread at Urban Plate"
            className={styles.heroBgImg}
          />
          <div className={styles.heroBgOverlay} />
        </div>
        <div className={`container ${styles.heroContent}`}>
          <span className={styles.heroEyebrow}>Crafted Daily</span>
          <h1 className={styles.heroTitle}>Our Menu</h1>
          <div className={styles.heroDivider} />
          <p className={styles.heroSub}>Seasonal ingredients. Expert technique. Honest flavours.</p>
        </div>
      </section>

      {/* ── FILTER TABS ───────────────────────────────────────── */}
      <section className={styles.filterSection} aria-label="Category filter">
        <div className="container">
          <nav className={styles.filterNav} role="tablist" aria-label="Menu categories">
            {menuCategories.map(({ id, label }) => (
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

      {/* ── MENU GRID ─────────────────────────────────────────── */}
      <section className="section-sm" aria-live="polite">
        <div className="container">
          {activeCategory !== 'all' ? (
            // Category view: single grid
            <div className={`${styles.menuGrid} ${animating ? styles.fadeOut : styles.fadeIn}`}>
              {displayed.map((item) => (
                <MenuCard key={item.id} item={item} />
              ))}
            </div>
          ) : (
            // All view: grouped by category
            menuCategories
              .filter((c) => c.id !== 'all')
              .map(({ id, label }) => {
                const items = menuItems.filter((i) => i.category === id);
                return (
                  <div key={id} className={styles.categorySection} id={`cat-${id}`}>
                    <h2 className={styles.categoryTitle}>{label}</h2>
                    <div className={styles.heroCatDivider} />
                    <div className={styles.menuGrid}>
                      {items.map((item) => (
                        <MenuCard key={item.id} item={item} />
                      ))}
                    </div>
                  </div>
                );
              })
          )}
        </div>
      </section>

      {/* ── FOOTER NOTE ───────────────────────────────────────── */}
      <div className={styles.menuNote}>
        <div className="container">
          <p className={styles.noteText}>
            🌿 <strong>Veg</strong> options are clearly marked. Menu changes seasonally. Please inform us of any allergies or dietary requirements when booking.
          </p>
        </div>
      </div>
    </main>
  );
};

export default Menu;
