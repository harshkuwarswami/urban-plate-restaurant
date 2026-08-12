import { useEffect, useCallback } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import styles from './GalleryModal.module.css';

const GalleryModal = ({ item, items, onClose, onNavigate }) => {
  const currentIndex = items.findIndex((i) => i.id === item.id);

  const goPrev = useCallback(() => {
    const prev = (currentIndex - 1 + items.length) % items.length;
    onNavigate(items[prev]);
  }, [currentIndex, items, onNavigate]);

  const goNext = useCallback(() => {
    const next = (currentIndex + 1) % items.length;
    onNavigate(items[next]);
  }, [currentIndex, items, onNavigate]);

  // Keyboard navigation
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'ArrowRight') goNext();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [goPrev, goNext, onClose]);

  // Prevent body scroll
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);

  return (
    <div
      className={styles.backdrop}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Image: ${item.title}`}
    >
      <div
        className={styles.modal}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close */}
        <button className={styles.close} onClick={onClose} aria-label="Close image viewer">
          <X size={20} />
        </button>

        {/* Prev */}
        <button className={`${styles.nav} ${styles.navPrev}`} onClick={goPrev} aria-label="Previous image">
          <ChevronLeft size={24} />
        </button>

        {/* Image */}
        <div className={styles.imageWrapper}>
          <img
            key={item.id}
            src={item.image}
            alt={item.alt}
            className={styles.image}
          />
          <div className={styles.caption}>
            <span className={styles.captionTitle}>{item.title}</span>
            <span className={styles.counter}>
              {currentIndex + 1} / {items.length}
            </span>
          </div>
        </div>

        {/* Next */}
        <button className={`${styles.nav} ${styles.navNext}`} onClick={goNext} aria-label="Next image">
          <ChevronRight size={24} />
        </button>
      </div>
    </div>
  );
};

export default GalleryModal;
