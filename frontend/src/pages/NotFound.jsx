import { Link } from 'react-router-dom';
import Container from '@/components/common/Container/Container';

function NotFound() {
  return (
    <Container>
      <h1>404</h1>
      <p>La página que buscas no existe.</p>
      <Link to="/">Volver al inicio</Link>
    </Container>
  );
}

export default NotFound;
