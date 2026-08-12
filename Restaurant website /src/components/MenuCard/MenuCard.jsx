import { Leaf, Beef } from 'lucide-react';
import styles from './MenuCard.module.css';

const MenuCard = ({ item }) => {
  const { name, description, price, isVeg, image, badge } = item;

  return (
    <article className={styles.card}>
      <div className={styles.imageWrapper}>
        <img src={image} alt={name} className={styles.image} loading="lazy" />
        {badge && <span className={styles.badge}>{badge}</span>}
      </div>
      <div className={styles.body}>
        <div className={styles.header}>
          <h3 className={styles.name}>{name}</h3>
          <span
            className={`${styles.dietDot} ${isVeg ? styles.vegDot : styles.nonVegDot}`}
            title={isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
            aria-label={isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
          >
            {isVeg ? <Leaf size={10} /> : <Beef size={10} />}
          </span>
        </div>
        <p className={styles.description}>{description}</p>
        <span className={styles.price}>{price}</span>
      </div>
    </article>
  );
};

export default MenuCard;
