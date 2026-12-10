import { useState } from 'react';
import ItemForm from './ItemForm.jsx';
import InventoryDisplay from './InventoryDisplay.jsx';
import styles from './SpacecraftBuilder.module.css';

export default function SpacecraftBuilder() {
  const [inventory, setInventory] = useState([]);

  const addItem = (item) => {
    setInventory((previous) => previous.concat(item));
  };

  const deleteItem = (id) => {
    setInventory((previous) => previous.filter((item) => item.id !== id));
  };

  return (
    <section>
      <h1>Spacecraft Builder</h1>
      <div className={styles.itemForm}>
        <ItemForm onItemSubmit={addItem} />
      </div>
      <InventoryDisplay inventory={inventory} onDeleteItem={deleteItem} />
    </section>
  );
}
