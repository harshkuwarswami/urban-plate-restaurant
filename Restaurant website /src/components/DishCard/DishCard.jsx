import { Leaf, Beef } from 'lucide-react';
import styles from './DishCard.module.css';

const DishCard = ({ dish }) => {
  const { name, description, price, category, isVeg, image, badge } = dish;

  return (
    <article className={styles.card}>
      <div className={styles.imageWrapper}>
        <img src={image} alt={name} className={styles.image} loading="lazy" />
        <div className={styles.overlay} />
        {badge && <span className={styles.badge}>{badge}</span>}
        <span
          className={`${styles.dietBadge} ${
            isVeg ? styles.veg : styles.nonVeg
          }`}
          title={isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
        >
          {isVeg ? <Leaf size={10} /> : <Beef size={10} />}
          {isVeg ? 'Veg' : 'Non-Veg'}
        </span>
      </div>
      <div className={styles.body}>
        <span className={styles.category}>{category}</span>
        <h3 className={styles.name}>{name}</h3>
        <p className={styles.description}>{description}</p>
        <div className={styles.footer}>
          <span className={styles.price}>{price}</span>
        </div>
      </div>
    </article>
  );
};

export default DishCard;
