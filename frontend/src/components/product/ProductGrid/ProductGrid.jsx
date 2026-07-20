import ProductCard from '@/components/product/ProductCard/ProductCard';
import styles from './ProductGrid.module.scss';

function ProductGrid({ products }) {
  if (!products?.length) {
    return <p className={styles.empty}>No hay productos para mostrar.</p>;
  }

  return (
    <div className={styles.grid}>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}

export default ProductGrid;
