import { useParams } from 'react-router-dom';
import Container from '@/components/common/Container/Container';
import { getProductBySlug } from '@/data/products';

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

  return (
    <Container>
      <h1>{product.nombre}</h1>
    </Container>
  );
}

export default Product;
