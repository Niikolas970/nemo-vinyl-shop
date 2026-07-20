/**
 * Modelo de producto:
 * {
 *   id: string
 *   slug: string
 *   nombre: string
 *   categoria: string
 *   descripcion: string
 *   precioPorMetro: number
 *   imagenes: string[]
 *   mercadoLibre: string | null
 *   material: string
 *   disponibilidad: 'disponible' | 'agotado' | 'bajo-pedido'
 *   especificaciones: { label: string, value: string }[]
 * }
 *
 * Para agregar un producto nuevo solo se debe añadir un objeto a este arreglo.
 */
export const products = [
  {
    id: '1',
    slug: 'vinilo-tornasol',
    nombre: 'Vinilo Tornasol',
    categoria: 'vinilo-automotriz',
    descripcion:
      'Vinilo de cambio de color con efecto tornasol, ideal para personalización de motos y carros con acabado premium.',
    precioPorMetro: 28000,
    imagenes: [],
    mercadoLibre: null,
    material: 'PVC calandrado con capa tornasol',
    disponibilidad: 'disponible',
    especificaciones: [
      { label: 'Ancho', value: '1.52 m' },
      { label: 'Garantía', value: '3 años' },
      { label: 'Instalación', value: 'Recomendada por profesional' },
    ],
  },
];

export const categories = [
  { slug: 'vinilo-automotriz', nombre: 'Vinilo Automotriz' },
  { slug: 'vinilo-reflectivo', nombre: 'Vinilo Reflectivo' },
  { slug: 'vinilo-fotocromatico', nombre: 'Vinilo Fotocromático' },
  { slug: 'ppf', nombre: 'PPF' },
  { slug: 'decoracion', nombre: 'Decoración de Espacios' },
  { slug: 'branding', nombre: 'Branding Empresarial' },
];

export function getProductBySlug(slug) {
  return products.find((product) => product.slug === slug);
}

export function getRelatedProducts(product, limit = 4) {
  return products
    .filter((item) => item.categoria === product.categoria && item.id !== product.id)
    .slice(0, limit);
}
