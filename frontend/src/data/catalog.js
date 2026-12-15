export const INITIAL_PRODUCTS = [
  {
    id: '1',
    name: 'Legitmacy Signature Hoodie',
    price: 125000,
    category: 'Hoodies',
    sizes: ['S', 'M', 'L', 'XL'],
    stock: 14,
    description:
      'Heavyweight brushed cotton fleece hoodie with clean Legitmacy Wear chest embroidery for crisp Kampala and Kabale evenings.',
    image: '/images/1.webp',
    secondaryImage: '/images/2.webp',
    alt: 'Legitmacy Signature Hoodie in heavyweight fleece',
  },
  {
    id: '2',
    name: 'Kampala Street Oversized Tee',
    price: 65000,
    category: 'T-Shirts',
    sizes: ['S', 'M', 'L', 'XL'],
    stock: 22,
    description:
      'Relaxed dropped-shoulder tee cut from breathable combed cotton with reinforced collar stitching.',
    image: '/images/2.webp',
    secondaryImage: '/images/3.webp',
    alt: 'Kampala Street Oversized Tee in breathable combed cotton',
  },
  {
    id: '3',
    name: 'Authenticity Cargo Track Pants',
    price: 110000,
    category: 'Bottoms',
    sizes: ['S', 'M', 'L', 'XL'],
    stock: 9,
    description:
      'Structured utility track pants featuring expandable side pockets and adjustable ankle drawcords.',
    image: '/images/3.webp',
    secondaryImage: '/images/4.webp',
    alt: 'Authenticity Cargo Track Pants with utility side pockets',
  },
  {
    id: '4',
    name: 'Highland Utility Overshirt',
    price: 145000,
    category: 'Outerwear',
    sizes: ['M', 'L', 'XL'],
    stock: 7,
    description:
      'Versatile layered overshirt designed to wear solo or over a tee across changing climates.',
    image: '/images/4.webp',
    secondaryImage: '/images/1.webp',
    alt: 'Highland Utility Overshirt styled as structured streetwear',
  },
];

export const INITIAL_GALLERY = [
  { id: 'g1', title: 'Kampala Drop 01', image: '/images/3.webp' },
  { id: 'g2', title: 'Kabale Editorial 02', image: '/images/4.webp' },
  { id: 'g3', title: 'Signature Fleece 03', image: '/images/1.webp' },
];

export const BRAND_PILLARS = [
  {
    step: '01',
    title: 'Verified Fabric & Cut',
    detail:
      'Every fleece hoodie, combed-cotton tee, and utility layer is checked for weight, seam density, and shape retention before release.',
  },
  {
    step: '02',
    title: 'Transparent UGX Pricing',
    detail:
      'Clear Ugandan shilling pricing with visible delivery fees before confirmation—no hidden markups or surprise add-ons.',
  },
  {
    step: '03',
    title: 'Direct Local Dispatch',
    detail:
      'Coordinated delivery across Kampala, Kabale, and regional hubs with mobile money and WhatsApp order support.',
  },
];

export const SUPPORT_CHANNELS = [
  {
    id: 'whatsapp',
    title: 'WhatsApp Order Desk',
    value: '+256 700 000 000 (Placeholder)',
    hours: 'Mon–Sat, 08:00–20:00 EAT',
    note: 'Fastest option for sizing advice, custom bundle requests, and dispatch updates.',
  },
  {
    id: 'email',
    title: 'Customer Support Email',
    value: 'support@legitmacywear.example',
    hours: 'Response within 24 hours',
    note: 'Use for order references, exchange inquiries, and partnership requests.',
  },
  {
    id: 'hubs',
    title: 'Kampala & Kabale Fulfilment',
    value: 'Kampala • Kabale • Regional Delivery',
    hours: 'Scheduled rider & bus dispatch',
    note: 'Confirm your exact street, stage, or landmark at checkout for accurate routing.',
  },
];
