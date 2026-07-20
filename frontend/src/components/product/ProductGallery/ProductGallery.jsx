import { useState } from 'react';
import { LuImage } from 'react-icons/lu';
import styles from './ProductGallery.module.scss';

function ProductGallery({ images = [], alt }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeImage = images[activeIndex];

  return (
    <div className={styles.gallery}>
      <div className={styles.mainImage}>
        {activeImage ? <img src={activeImage} alt={alt} /> : <LuImage size={48} className={styles.placeholderIcon} />}
      </div>

      {images.length > 1 && (
        <div className={styles.thumbnails}>
          {images.map((image, index) => (
            <button
              key={image}
              type="button"
              className={index === activeIndex ? `${styles.thumbnail} ${styles.active}` : styles.thumbnail}
              onClick={() => setActiveIndex(index)}
            >
              <img src={image} alt={`${alt} ${index + 1}`} />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default ProductGallery;
