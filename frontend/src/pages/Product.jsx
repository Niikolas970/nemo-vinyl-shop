import { useParams } from 'react-router-dom';
import Container from '@/components/common/Container/Container';
import ProductGallery from '@/components/product/ProductGallery/ProductGallery';
import ProductInfo from '@/components/product/ProductInfo/ProductInfo';
import ProductActions from '@/components/product/ProductActions/ProductActions';
import RelatedProducts from '@/components/product/RelatedProducts/RelatedProducts';
import { getProductBySlug, getRelatedProducts } from '@/data/products';
import styles from './Product.module.scss';

function Product() {
  const { slug } = useParams();
  const product = getProductBySlug(slug);

  if (!product) {
    return (
      <Container>
        <h1>Producto no encontrado</h1>
      </Container>
    );
  }

  const relatedProducts = getRelatedProducts(product);

  return (
    <Container>
      <div className={styles.layout}>
        <ProductGallery images={product.imagenes} alt={product.nombre} />
        <div>
          <ProductInfo product={product} />
          <ProductActions product={product} />
        </div>
      </div>

      <RelatedProducts products={relatedProducts} />
    </Container>
  );
}

export default Product;
