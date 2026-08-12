import styles from './SectionHeading.module.css';

const SectionHeading = ({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  light = false,
}) => {
  return (
    <div
      className={`${styles.wrapper} ${styles[`align-${align}`]} ${
        light ? styles.light : ''
      }`}
    >
      {eyebrow && <span className={styles.eyebrow}>{eyebrow}</span>}
      <h2 className={styles.title}>{title}</h2>
      <span className={`${styles.divider} ${align === 'left' ? styles.dividerLeft : ''}`} />
      {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
    </div>
  );
};

export default SectionHeading;
