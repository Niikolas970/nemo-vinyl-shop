import { useParams } from 'react-router-dom';
import Container from '@/components/common/Container/Container';
import ProductGallery from '@/components/product/ProductGallery/ProductGallery';
import ProductInfo from '@/components/product/ProductInfo/ProductInfo';
import ProductActions from '@/components/product/ProductActions/ProductActions';
import IdealFor from '@/components/product/IdealFor/IdealFor';
import TrustBadges from '@/components/product/TrustBadges/TrustBadges';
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

      <IdealFor aplicaciones={product.aplicaciones} />
      <TrustBadges />
      <RelatedProducts products={relatedProducts} />
    </Container>
  );
}

export default Product;
