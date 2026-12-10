import styles from './ItemCard.module.css';

export default function ItemCard({ name, quantity, purpose }) {
  return (
    <div>
      <h3 className={styles.title}>{name}</h3>
      <p className={styles.detail}>Quantity: {quantity}</p>
      <p className={styles.detail}>Purpose: {purpose}</p>
    </div>
  );
}
