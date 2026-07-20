import Container from '@/components/common/Container/Container';
import Button from '@/components/common/Button/Button';
import styles from './CtaSection.module.scss';

const WHATSAPP_QUOTE_URL = 'https://wa.me/573133439887';

function CtaSection() {
  return (
    <section className="section section--dark">
      <Container className={styles.inner}>
        <h2 className={styles.title}>¿Listo para transformar tu proyecto?</h2>
        <p className={styles.subtitle}>Solicita una cotización sin compromiso. Te asesoramos para elegir el mejor material.</p>
        <Button as="a" href={WHATSAPP_QUOTE_URL} target="_blank" rel="noreferrer" variant="primary">
          Cotizar por WhatsApp
        </Button>
      </Container>
    </section>
  );
}

export default CtaSection;
