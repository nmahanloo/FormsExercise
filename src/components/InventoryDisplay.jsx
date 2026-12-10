import ItemCard from './ItemCard.jsx';
import ItemAction from './ItemAction.jsx';
import styles from './InventoryDisplay.module.css';

export default function InventoryDisplay({ inventory, onDeleteItem }) {
  return (
    <section>
      <h2>Inventory</h2>
      {inventory.map(({ id, name, quantity, purpose }) => (
        <article key={id} className={styles.itemContainer}>
          <ItemCard name={name} quantity={quantity} purpose={purpose} />
          <ItemAction itemId={id} onDeleteItem={onDeleteItem} />
        </article>
      ))}
    </section>
  );
}
