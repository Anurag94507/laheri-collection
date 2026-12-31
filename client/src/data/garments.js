// Product visuals for the storefront.
//
// Every seeded piece has its own product photograph in PHOTO_PIECES. Anything
// the shopkeeper uploads through the admin panel always wins. The lookbook uses
// the same helpers, so a piece clicked in the lookbook opens with the same image.

const PHOTO_PIECES = {
  'formal-white': {
    image: '/images/photos/cloth-7.jpg',
    alt: 'Crisp white poplin shirt worn with a patterned tie and a navy blazer',
  },
  'formal-blue': {
    image: '/images/photos/cloth-4.jpg',
    alt: 'Sky-blue striped formal shirt worn with a blue tie',
  },
  'formal-check': {
    image: '/images/photos/cloth-5.jpg',
    alt: 'Dark check, ivory and burgundy formal shirts laid out on a wooden table',
  },
  'kurta-royal': {
    image: '/images/products/kurta-royal.jpg',
    alt: 'Indigo cotton kurta with a mandarin collar and gold-toned buttons',
  },
  'kurta-ivory': {
    image: '/images/products/kurta-ivory.jpg',
    alt: 'Pearl ivory kurta with white chikankari embroidery on the chest',
  },
  'kurta-printed': {
    image: '/images/products/kurta-printed.jpg',
    alt: 'Sage green kurta with Jaipur floral block print',
  },
  'kurta-black': {
    image: '/images/products/kurta-black.jpg',
    alt: 'Midnight black cotton Pathani kurta with a stand collar',
  },
  'sherwani-ivory': {
    image: '/images/products/sherwani-ivory.jpg',
    alt: 'Ivory zari sherwani with tonal embroidery and covered buttons',
  },
  'sherwani-maroon': {
    image: '/images/products/sherwani-maroon.jpg',
    alt: 'Deep maroon velvet sherwani with gold buttons over a cream churidar',
  },
  'sherwani-indigo': {
    image: '/images/products/sherwani-indigo.jpg',
    alt: 'Indigo brocade sherwani with gold buttons and an ivory churidar',
  },
  'sherwani-sage': {
    image: '/images/products/sherwani-sage.jpg',
    alt: 'Sage silk sherwani with a self-pattern weave and antique brass buttons',
  },
  'formal-linen': {
    image: '/images/products/formal-linen.jpg',
    alt: 'Sand linen office shirt with a soft collar and chest pocket',
  },
  'festive-maroon': {
    image: '/images/products/festive-maroon.jpg',
    alt: 'Maroon silk-blend festive kurta with a gold border and matching stole',
  },
  'kurta-olive': {
    image: '/images/products/kurta-olive.jpg',
    alt: 'Olive green linen kurta with half sleeves and a hidden button placket',
  },
  'festive-gold': {
    image: '/images/products/festive-gold.jpg',
    alt: 'Gold jacquard Nehru jacket with floral weave over a cream kurta',
  },
  'festive-green': {
    image: '/images/products/festive-green.jpg',
    alt: 'Emerald green silk-blend kurta with tonal embroidery at the collar and placket',
  },
  'casual-olive': {
    image: '/images/products/casual-olive.jpg',
    alt: 'Olive green heavyweight cotton T-shirt with a ribbed crew neck',
  },
  'casual-navy': {
    image: '/images/products/casual-navy.jpg',
    alt: 'Navy blue pique cotton polo T-shirt with a two-button placket',
  },
  'casual-denim': {
    image: '/images/products/casual-denim.jpg',
    alt: 'Dark indigo slim fit stretch jeans with a brown leather belt',
  },
  'casual-hoodie': {
    image: '/images/products/casual-hoodie.jpg',
    alt: 'Terracotta brushed fleece hoodie with a double-layer hood and kangaroo pocket',
  },
  'dhoti-cream': {
    image: '/images/products/dhoti-cream.jpg',
    alt: 'Cream handloom cotton dhoti with a woven gold zari border',
  },
  'dhoti-black': {
    image: '/images/products/dhoti-black.jpg',
    alt: 'Black silk dhoti with a gold border and matching angavastram over a cream kurta',
  },
};

const FALLBACK_PHOTO = '/images/photos/cloth-2.jpg';

const isPlaceholder = (src) => !src || /\.svg(\?.*)?$/i.test(src);
const isUpload = (src) => typeof src === 'string' && (/^https?:/i.test(src) || src.includes('/uploads/'));
const isRealPhoto = (src) =>
  typeof src === 'string' && !isPlaceholder(src) && (/^https?:/i.test(src) || /\.(jpe?g|png|webp|avif)(\?.*)?$/i.test(src));

const slugOf = (product) => {
  if (product?.slug) return product.slug;
  return String(product?._id || '').replace(/^prd_/, '');
};

const hashOf = (value) => {
  let hash = 0;
  for (let index = 0; index < value.length; index += 1) {
    hash = (hash * 31 + value.charCodeAt(index)) % 9973;
  }
  return hash;
};

// The storefront image for a piece. Order: admin upload, matched product photo,
// stored photograph, generic fallback.
export function garmentImage(product) {
  if (!product) return FALLBACK_PHOTO;
  const slug = slugOf(product);

  const uploaded = (product.images || []).find(isUpload);
  if (uploaded) return uploaded;

  const photo = PHOTO_PIECES[slug];
  if (photo) return photo.image;

  const stored = (product.images || []).find(isRealPhoto);
  return stored || FALLBACK_PHOTO;
}

// Alt text that matches garmentImage.
export function garmentAlt(product) {
  if (!product) return 'Garment at Laheri Collection';
  const slug = slugOf(product);
  const uploaded = (product.images || []).find(isUpload);
  if (uploaded) return product.name;
  const photo = PHOTO_PIECES[slug];
  if (photo) return photo.alt;
  return product.name;
}

// A genuine second photograph for the hover swap. Fabric-weave swatches and
// catalogue photos are not admin uploads, so they never count as the second look.
export function garmentSecondImage(product) {
  const rest = (product?.images || []).filter(isRealPhoto);
  const primary = garmentImage(product);
  return rest.find((src) => src !== primary && isUpload(src))
    || rest.find((src) => src !== primary && !isUpload(src) && src.includes('/uploads/'))
    || null;
}

// Extra shots for the detail page: the main image plus any other photographs
// the shop has attached to the piece.
export function garmentGallery(product) {
  const primary = garmentImage(product);
  const uploads = (product?.images || []).filter((src) => isUpload(src) && src !== primary);
  return [...new Set([primary, ...uploads])].slice(0, 4);
}

export const GARMENT_CATEGORIES = ['Kurta', 'Sherwani', 'Formal Shirt', 'Casual Wear', 'Festive Special', 'Dhoti'];

// Swatch colours for the three colour ways every piece is cut in.
const COLOUR_HEX = {
  Indigo: '#2F3D63',
  Gold: '#B08D4F',
  Ivory: '#EFE4CF',
  Sage: '#8A9A7B',
  Olive: '#6B6B3A',
  Black: '#1C1A17',
  Maroon: '#6E2230',
  'Sky Blue': '#8FB6D9',
  White: '#F7F4EE',
  Charcoal: '#3B3B3D',
  Sand: '#D9C7A7',
  Navy: '#1E2A44',
  Terracotta: '#B45E3E',
  Cream: '#F1E8D6',
  Emerald: '#2F6B4F',
  Champagne: '#E3CFA8',
  'Powder Blue': '#A9C4D9',
  Marigold: '#E0A526',
  Rust: '#A8552E',
};

export const colourHex = (name) => COLOUR_HEX[name] || '#B9A88F';

// Every piece is offered in three colour ways. Older catalogue rows that still
// carry one or two colours fall back to the first colour way repeated, so the
// storefront can always show a full three-swatch picker.
export function productColours(product) {
  const list = (product?.colors || []).filter(Boolean);
  if (!list.length) return ['As shown'];
  return list.slice(0, 3);
}
