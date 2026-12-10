import { useState } from 'react';
import styles from './ItemForm.module.css';

const INITIAL_DATA = { name: '', quantity: '', purpose: '', agreeToTerms: false };

export default function ItemForm({ onItemSubmit }) {
  const [data, setData] = useState(INITIAL_DATA);
  const [errors, setErrors] = useState({});

  function handleInputChange(event) {
    const { name, type, checked, value } = event.target;
    setData((previous) => ({ ...previous, [name]: type === 'checkbox' ? checked : value }));
  }

  function validateForm() {
    const newFormErrors = {
      name: !data.name.trim(),
      quantity: !data.quantity || !Number.isInteger(Number(data.quantity)) || Number(data.quantity) <= 0,
      purpose: !data.purpose.trim(),
      agreeToTerms: !data.agreeToTerms
    };
    setErrors(newFormErrors);
    return !Object.values(newFormErrors).some(Boolean);
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (!validateForm()) return;

    onItemSubmit({
      ...data,
      name: data.name.trim(),
      purpose: data.purpose.trim(),
      id: crypto.randomUUID()
    });
    setData(INITIAL_DATA);
    setErrors({});
  }

  const fieldClass = (name) => `${styles.element} ${errors[name] ? styles.error : ''}`;

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <h2>Add an Item to the Inventory</h2>
      <div className={fieldClass('name')}>
        <input name="name" type="text" placeholder="Name" aria-label="Name" required aria-invalid={!!errors.name} value={data.name} onChange={handleInputChange} />
      </div>
      <div className={fieldClass('quantity')}>
        <input name="quantity" type="number" min="1" step="1" placeholder="Quantity" aria-label="Quantity" required aria-invalid={!!errors.quantity} value={data.quantity} onChange={handleInputChange} />
      </div>
      <div className={fieldClass('purpose')}>
        <textarea name="purpose" placeholder="Purpose" aria-label="Purpose" required aria-invalid={!!errors.purpose} value={data.purpose} onChange={handleInputChange} />
      </div>
      <div className={`${styles.agreeToTerms} ${errors.agreeToTerms ? styles.error : ''}`}>
        <input id="agreeToTerms" name="agreeToTerms" type="checkbox" required aria-invalid={!!errors.agreeToTerms} checked={data.agreeToTerms} onChange={handleInputChange} />
        <label htmlFor="agreeToTerms">Agree to Terms</label>
      </div>
      <button className={styles.button} type="submit">Add</button>
    </form>
  );
}
