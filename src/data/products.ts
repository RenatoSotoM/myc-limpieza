import type { Product } from '../types';

export const STORE_CONFIG = {
  name: 'M&C Productos de Limpieza',
  whatsappNumber: '56975101677',
};



export const CATEGORIES: string[] = [
  'Todos',
  'Detergentes',
  'Suavizantes',
  'Lavaloza y Desinfectantes',
  'Aseo Personal',
  'Papelería',
  'Bolsas de Basura',
  'Accesorios',
];




export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'Jabón Líquido Simond’s Dermo Care (Avena / Jalea Real / Almendras)',
    price: 2000,
    category: 'Aseo Personal',
    size: 'Recarga Doypack',
    image: '/productos/jabon_simonds.jpg',
    description:
      'Jabón líquido de glicerina hipoalergénico pH neutro, precio unitario.',
  },
  {
    id: 2,
    name: 'Bolsas de Basura Aileda Alta Resistencia',
    price: 600,
    category: 'Bolsas de Basura',
    size: 'Chica 50x70',
    image: '/productos/bolsas_basura_aileda.jpg', // Cambia este nombre si tu archivo se llama distinto
    description: 'Rollo de 10 + 1 bolsas (11 unidades) de alta resistencia.',
    variants: [
      {
        id: 'chica',
        label: 'Chica 50x70',
        price: 600,
        promoLabel: '2 x $1.000',
        pairPrice: 1000,
      },
      {
        id: 'mediana',
        label: 'Mediana 70x90',
        price: 1200,
      },
      {
        id: 'grande',
        label: 'Grande 80x120',
        price: 1600,
      },
      {
        id: 'extra-grande',
        label: 'Extra grande 90x130',
        price: 2200,
      },
    ],
  },
{
    id: 3,
    name: 'Antigrasa Concentrado Aileda Aroma Limón',
    price: 2200,
    category: 'Lavaloza y Desinfectantes',
    size: 'Recarga 1 Litro',
    image: '/productos/antigrasa_concentrado_aileda.jpg',
    description:
      'Desengrasante concentrado de alto poder con aroma a limón.',
  },
  {
    id: 4,
    name: 'Paño y Esponja Multiuso Aileda',
    price: 1000,
    category: 'Accesorios',
    size: 'Paño 3 un.',
    image: '/productos/pano_esponja_aileda.jpg', // Ajusta al nombre exacto de tu archivo
    description:
      'Paño multiuso ultra absorbente (3 un.) y esponja multiuso antibacterial (2 un.).',
    variants: [
      {
        id: 'pano-amarillo',
        label: 'Paño amarillo (3 un.)',
        price: 1000,
      },
      {
        id: 'esponja',
        label: 'Esponja (2 un.)',
        price: 600,
        promoLabel: '2 x $1.000',
        pairPrice: 1000,
      },
    ],
  },
  {
    id: 5,
    name: 'Papel Higiénico Swan Rendidor Doble Hoja',
    price: 2000,
    category: 'Papelería',
    size: '6 rollos x 20 m',
    image: '/productos/papel_higienico_swan.jpg', // Cambia este nombre si tu archivo se llama distinto
    description:
      'Paquete de 6 rollos de papel higiénico doble hoja de 20 metros cada uno.',
  },
  {
    id: 6,
    name: 'Detergente Líquido Premium Matic (Verde / Azul)',
    price: 3000,
    category: 'Detergentes',
    size: 'Bidón 5 Litros',
    image: '/productos/detergente_premium_matic.jpg', // Ajusta al nombre exacto de tu archivo
    description:
      'Detergente líquido concentrado de excelente rendimiento para lavado automático y a mano.',
    promoLabel: '2 x $5.000',
    pairPrice: 5000,
  },
  {
    id: 7,
    name: 'Pack Limpieza Hogar (Virginia / Igenix / Impeke / Lysoform)',
    price: 1800,
    category: 'Lavaloza y Desinfectantes',
    size: 'Lavaloza Virginia 1L',
    image: '/productos/limpieza_hogar_pack.jpg', // Ajusta al nombre exacto de tu archivo
    description:
      'Productos de limpieza y desinfección para cocina, baño y pisos.',
    variants: [
      {
        id: 'lavaloza-virginia',
        label: 'Lavaloza Virginia 1L',
        price: 1800,
      },
      {
        id: 'cloro-igenix',
        label: 'Cloro Líquido Igenix',
        price: 1200,
      },
      {
        id: 'cloro-gel-impeke',
        label: 'Cloro Gel Impeke 900ml',
        price: 1800,
      },
      {
        id: 'lysoform-900',
        label: 'Limpia Piso Lysoform 900ml',
        price: 1800,
      },
    ],
  },
  {
    id: 8,
    name: 'Virutilla Acero Inoxidable Aileda y Trapero Piso Viking',
    price: 300,
    category: 'Accesorios',
    size: 'Virutilla 1 un.',
    image: '/productos/virutilla_trapero.jpg', // Ajusta al nombre exacto de tu archivo
    description:
      'Virutilla de acero inoxidable y trapero multiuso desechable (12 un., 40x60 cm, aroma lavanda).',
    variants: [
      {
        id: 'virutilla-acero',
        label: 'Virutilla Acero Inoxidable',
        price: 300,
      },
      {
        id: 'trapero-viking',
        label: 'Paño Húmedo Piso Viking (12 un.)',
        price: 1000,
      },
    ],
  },
  {
    id: 9,
    name: 'Suavizante Fuzol 1L y Detergente Bio Frescura 800g',
    price: 2000,
    category: 'Suavizantes',
    size: 'Fuzol Hipoalergénico 1L',
    image: '/productos/fuzol_bio.jpg', // Ajusta al nombre exacto de tu archivo
    description:
      'Suavizantes Fuzol 1L (rinde hasta 12) y detergente en polvo Bio Frescura 800g.',
    variants: [
      {
        id: 'fuzol-hipoalergenico',
        label: 'Suavizante Fuzol Hipoalergénico 1L',
        price: 2000,
      },
      {
        id: 'fuzol-classic',
        label: 'Suavizante Fuzol Classic 1L',
        price: 2000,
      },
      {
        id: 'detergente-bio-800',
        label: 'Detergente Bio Frescura 800g',
        price: 2000,
      },
    ],
  },
  {
    id: 10,
    name: 'Toalla de Papel Abolengo XL 100 Metros',
    price: 2800,
    category: 'Papelería',
    size: 'Rollo 100 metros',
    image: '/productos/nova_abolengo_xl.jpg', // Ajusta al nombre exacto de tu archivo
    description:
      'Toallas de papel doble hoja de 100 metros (440 hojas dobles), máximo rendimiento y absorción.',
  },
  {
    id: 11,
    name: 'Cepillo Dental Niñ@s Aileda y Pasta Aquafresh 126g',
    price: 1100,
    category: 'Aseo Personal',
    size: 'Cepillo Niñ@s',
    image: '/productos/cepillo_pasta_dental.jpg', // Ajusta al nombre exacto de tu archivo
    description:
      'Cepillo dental infantil Aileda Care con estuche protector y crema dental Aquafresh Triple Protection sabor menta (126g).',
    variants: [
      {
        id: 'cepillo-ninos',
        label: 'Cepillo Dental Niñ@s',
        price: 1100,
      },
      {
        id: 'pasta-aquafresh',
        label: 'Pasta Dental Aquafresh 126g',
        price: 1000,
      },
    ],
  },

];
