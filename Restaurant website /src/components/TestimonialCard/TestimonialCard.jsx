import { Star, Quote } from 'lucide-react';
import styles from './TestimonialCard.module.css';

const TestimonialCard = ({ testimonial }) => {
  const { name, role, rating, review, avatar, date } = testimonial;

  return (
    <article className={styles.card}>
      <div className={styles.quoteIcon}>
        <Quote size={24} />
      </div>
      <p className={styles.review}>{review}</p>
      <div className={styles.stars}>
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            size={14}
            className={i < rating ? styles.starFilled : styles.starEmpty}
            fill={i < rating ? 'currentColor' : 'none'}
          />
        ))}
      </div>
      <div className={styles.author}>
        <img src={avatar} alt={`${name} photo`} className={styles.avatar} loading="lazy" />
        <div className={styles.authorInfo}>
          <span className={styles.name}>{name}</span>
          <span className={styles.role}>{role}</span>
        </div>
        <span className={styles.date}>{date}</span>
      </div>
    </article>
  );
};

export default TestimonialCard;
