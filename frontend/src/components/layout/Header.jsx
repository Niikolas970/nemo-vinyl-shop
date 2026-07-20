import { Link } from 'react-router-dom';
import Navbar from './Navbar';
import Container from '@/components/common/Container/Container';
import styles from './Header.module.scss';

function Header() {
  return (
    <header className={`glass ${styles.header}`}>
      <Container className={styles.inner}>
        <Link to="/" className={styles.brand}>
          Nemo Vinyl Art
        </Link>
        <Navbar />
      </Container>
    </header>
  );
}

export default Header;
