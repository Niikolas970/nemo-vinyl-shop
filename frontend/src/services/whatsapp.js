import { formatPrice } from '@/utils/formatPrice';

const WHATSAPP_NUMBER = '573133439887';

export function buildQuoteMessage({ nombre, metros, precioAproximado }) {
  const mensaje = [
    'Hola Nemo Vinyl Art.',
    '',
    'Quiero cotizar:',
    '',
    'Producto:',
    nombre,
    '',
    'Cantidad:',
    `${metros} metros`,
    '',
    'Precio aproximado:',
    formatPrice(precioAproximado),
    '',
    '¿Está disponible?',
  ].join('\n');

  return mensaje;
}

export function getWhatsAppQuoteUrl(product, metros) {
  const precioAproximado = product.precioPorMetro * metros;
  const mensaje = buildQuoteMessage({ nombre: product.nombre, metros, precioAproximado });

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(mensaje)}`;
}
