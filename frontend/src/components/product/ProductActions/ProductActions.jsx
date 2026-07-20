import { LuMessageCircle, LuShoppingBag } from 'react-icons/lu';
import Button from '@/components/common/Button/Button';
import QuantitySelector from '@/components/common/QuantitySelector/QuantitySelector';
import styles from './ProductActions.module.scss';

const WHATSAPP_QUOTE_URL = 'https://wa.me/573133439887';

function ProductActions({ product }) {
  return (
    <div className={styles.actions}>
      <div className={styles.selectorGroup}>
        <span className={styles.label}>Cantidad</span>
        <QuantitySelector />
      </div>

      <div className={styles.buttons}>
        <Button as="a" href={WHATSAPP_QUOTE_URL} target="_blank" rel="noreferrer" variant="primary">
          <LuMessageCircle /> Cotizar por WhatsApp
        </Button>

        {product.mercadoLibre ? (
          <Button as="a" href={product.mercadoLibre} target="_blank" rel="noreferrer" variant="secondary">
            <LuShoppingBag /> Comprar en MercadoLibre
          </Button>
        ) : (
          <Button variant="secondary" disabled>
            <LuShoppingBag /> Próximamente en MercadoLibre
          </Button>
        )}
      </div>

      <p className={styles.note}>Los precios en MercadoLibre pueden variar debido a las comisiones de la plataforma.</p>
    </div>
  );
}

export default ProductActions;
