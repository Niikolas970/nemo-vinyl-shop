import { useState } from 'react';
import styles from './CategoryChips.module.scss';

/**
 * Selector de chips genérico y reutilizable.
 * items: { value: string, label: string }[]
 */
function CategoryChips({ items, allLabel = 'Todos', onChange }) {
  const [active, setActive] = useState(null);

  const handleSelect = (value) => {
    setActive(value);
    onChange?.(value);
  };

  return (
    <div className={styles.chips}>
      <button
        type="button"
        className={active === null ? `${styles.chip} ${styles.active}` : styles.chip}
        onClick={() => handleSelect(null)}
      >
        {allLabel}
      </button>
      {items.map((item) => (
        <button
          key={item.value}
          type="button"
          className={active === item.value ? `${styles.chip} ${styles.active}` : styles.chip}
          onClick={() => handleSelect(item.value)}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}

export default CategoryChips;
