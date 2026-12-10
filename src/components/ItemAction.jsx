import styles from './ItemAction.module.css';

export default function ItemAction({ itemId, onDeleteItem }) {
  function handleDelete() {
    onDeleteItem(itemId);
  }
  return <button type="button" className={styles.button} onClick={handleDelete}>Delete</button>;
}
