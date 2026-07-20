import { Link } from 'react-router-dom';
import Container from '@/components/common/Container/Container';
import styles from './Footer.module.scss';

function Footer() {
  return (
    <footer className={styles.footer}>
      <Container className={styles.inner}>
        <div>
          <p className={styles.brand}>Nemo Vinyl Art</p>
          <p className={styles.tagline}>Personalización automotriz y decoración de alta gama.</p>
        </div>
        <nav className={styles.links}>
          <Link to="/catalogo">Catálogo</Link>
          <Link to="/servicios">Servicios</Link>
          <Link to="/galeria">Galería</Link>
          <Link to="/contacto">Contacto</Link>
        </nav>
      </Container>
      <p className={styles.copy}>© {new Date().getFullYear()} Nemo Vinyl Art. Todos los derechos reservados.</p>
    </footer>
  );
}

export default Footer;
