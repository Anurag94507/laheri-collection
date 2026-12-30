// Curated lookbook data for the home page.
//
// Every piece points at a real catalogue id, and each look uses the same piece
// as its cover, so the large look image, the floating cards and the links they
// open all agree. Real photographs are used only where they clearly show the
// named piece; every other piece uses its own catalogue illustration card
// instead of an unrelated stock photo.
const art = (slug) => `/images/products/${slug}.svg`;

const PHOTO_PIECES = {
  'prd_formal-white': {
    image: '/images/photos/cloth-7.jpg',
    alt: 'Crisp white poplin shirt worn with a patterned tie and a navy blazer',
  },
  'prd_formal-blue': {
    image: '/images/photos/cloth-4.jpg',
    alt: 'Sky-blue striped formal shirt worn with a blue tie',
  },
  'prd_formal-check': {
    image: '/images/photos/cloth-5.jpg',
    alt: 'Dark check, ivory and burgundy formal shirts laid out on a wooden table',
  },
};

// Fallback entries keep the stage complete while the catalogue loads or if a
// piece is retired. Their images match the live visuals above.
const PIECES = {
  'prd_formal-white': { name: 'Crisp White Poplin Shirt', category: 'Formal Shirt', image: PHOTO_PIECES['prd_formal-white'].image },
  'prd_formal-blue': { name: 'Sky Blue Cotton Formal Shirt', category: 'Formal Shirt', image: PHOTO_PIECES['prd_formal-blue'].image },
  'prd_formal-check': { name: 'Charcoal Check Formal Shirt', category: 'Formal Shirt', image: PHOTO_PIECES['prd_formal-check'].image },
  'prd_formal-linen': { name: 'Sand Linen Office Shirt', category: 'Formal Shirt', image: art('formal-linen') },
  'prd_sherwani-indigo': { name: 'Indigo Brocade Sherwani', category: 'Sherwani', image: art('sherwani-indigo') },
  'prd_sherwani-ivory': { name: 'Ivory Zari Sherwani Set', category: 'Sherwani', image: art('sherwani-ivory') },
  'prd_sherwani-maroon': { name: 'Maroon Velvet Sherwani', category: 'Sherwani', image: art('sherwani-maroon') },
  'prd_dhoti-cream': { name: 'Cream Handloom Dhoti', category: 'Dhoti', image: art('dhoti-cream') },
  'prd_festive-gold': { name: 'Gold Thread Festive Nehru Jacket', category: 'Festive Special', image: art('festive-gold') },
  'prd_festive-maroon': { name: 'Maroon Silk Blend Festive Kurta', category: 'Festive Special', image: art('festive-maroon') },
  'prd_festive-green': { name: 'Emerald Embroidered Kurta', category: 'Festive Special', image: art('festive-green') },
  'prd_kurta-royal': { name: 'Royal Indigo Cotton Kurta', category: 'Kurta', image: art('kurta-royal') },
  'prd_kurta-ivory': { name: 'Pearl Ivory Chikankari Kurta', category: 'Kurta', image: art('kurta-ivory') },
  'prd_kurta-printed': { name: 'Jaipur Block Print Kurta', category: 'Kurta', image: art('kurta-printed') },
  'prd_casual-hoodie': { name: 'Terracotta Fleece Hoodie', category: 'Casual Wear', image: art('casual-hoodie') },
  'prd_casual-olive': { name: 'Olive Heavy Cotton T-Shirt', category: 'Casual Wear', image: art('casual-olive') },
  'prd_casual-denim': { name: 'Slim Fit Stretch Jeans', category: 'Casual Wear', image: art('casual-denim') },
  'prd_casual-navy': { name: 'Navy Pique Polo T-Shirt', category: 'Casual Wear', image: art('casual-navy') },
};

const LOOKS = [
  {
    id: 'boardroom',
    number: '01',
    title: 'The boardroom',
    hero: PHOTO_PIECES['prd_formal-white'].image,
    alt: PHOTO_PIECES['prd_formal-white'].alt,
    focus: '50% 36%',
    mainProductId: 'prd_formal-white',
    pieceIds: ['prd_formal-white', 'prd_formal-blue', 'prd_formal-check'],
    storyPieceIds: ['prd_formal-white', 'prd_formal-blue', 'prd_formal-check', 'prd_formal-linen'],
    ghost: 'TAILORING',
    note: 'Cut for the Monday meeting.',
    description: 'Poplin, sky blue, charcoal check and sand linen for long days that end in applause.',
  },
  {
    id: 'wedding',
    number: '02',
    title: 'The wedding guest',
    hero: art('sherwani-indigo'),
    alt: 'Indigo brocade sherwani with gold zari trim and buttons, garment illustration',
    focus: '50% 50%',
    mainProductId: 'prd_sherwani-indigo',
    pieceIds: ['prd_sherwani-indigo', 'prd_sherwani-ivory', 'prd_dhoti-cream'],
    storyPieceIds: ['prd_sherwani-indigo', 'prd_sherwani-ivory', 'prd_sherwani-maroon', 'prd_dhoti-cream'],
    ghost: 'SHERWANI',
    note: 'Cut for the mandap.',
    description: 'Brocade, zari, velvet and handloom — the full wedding wardrobe, fitted in the shop.',
  },
  {
    id: 'festive',
    number: '03',
    title: 'The festive kurta',
    hero: art('festive-maroon'),
    alt: 'Maroon silk blend festive kurta with gold trim and buttons, garment illustration',
    focus: '50% 50%',
    mainProductId: 'prd_festive-maroon',
    pieceIds: ['prd_festive-maroon', 'prd_kurta-ivory', 'prd_kurta-printed'],
    storyPieceIds: ['prd_festive-maroon', 'prd_kurta-ivory', 'prd_kurta-printed', 'prd_festive-gold'],
    ghost: 'FESTIVE',
    note: 'Cut for the celebration.',
    description: 'Silk blends, chikankari, block print and gold thread for the pooja, the sangeet and the card party.',
  },
  {
    id: 'offduty',
    number: '04',
    title: 'The off-duty edit',
    hero: art('casual-hoodie'),
    alt: 'Terracotta fleece hoodie, garment illustration',
    focus: '50% 50%',
    mainProductId: 'prd_casual-hoodie',
    pieceIds: ['prd_casual-hoodie', 'prd_casual-denim', 'prd_casual-olive'],
    storyPieceIds: ['prd_casual-hoodie', 'prd_casual-olive', 'prd_casual-denim', 'prd_casual-navy'],
    ghost: 'OFF DUTY',
    note: 'Cut for the weekend.',
    description: 'Fleece, heavy cotton, pique and stretch denim for the days the calendar stays blank.',
  },
];

// The pinned scroll story turns through these three looks in order.
const STORY_ORDER = ['wedding', 'boardroom', 'festive'];

function fallbackPiece(id) {
  const base = PIECES[id];
  if (!base) return null;
  return { id, ...base, href: '/collections' };
}

function liveVisual(id, product) {
  // A photograph uploaded through the admin panel is always the real piece.
  const uploaded = (product.images || []).find(
    (src) => typeof src === 'string' && (/^https?:/i.test(src) || src.includes('/uploads/'))
  );
  if (uploaded) return { image: uploaded, alt: product.name };

  const photo = PHOTO_PIECES[id];
  if (photo) return photo;

  const slug = product.slug || String(product._id || id).replace(/^prd_/, '');
  if (PIECES[id]) return { image: PIECES[id].image, alt: `${product.name}, garment illustration` };
  return { image: art(slug), alt: `${product.name}, garment illustration` };
}

function resolvePieces(ids, byId) {
  return ids
    .map((id) => {
      const live = byId.get(id);
      if (!live) return fallbackPiece(id);
      const visual = liveVisual(id, live);
      return {
        id,
        name: live.name,
        category: live.category,
        image: visual.image,
        href: `/collections/${live._id}`,
      };
    })
    .filter(Boolean);
}

export function buildLookbook(products = []) {
  const byId = new Map(products.map((product) => [product._id, product]));

  const looks = LOOKS.map((look) => {
    const pieces = resolvePieces(look.pieceIds, byId);
    const liveMain = byId.get(look.mainProductId);
    const visual = liveMain ? liveVisual(look.mainProductId, liveMain) : null;
    return {
      ...look,
      hero: visual?.image || look.hero,
      alt: visual?.alt || look.alt,
      pieces,
      href: liveMain ? `/collections/${liveMain._id}` : (pieces[0]?.href || '/collections'),
    };
  });

  const story = STORY_ORDER.map((id, index) => {
    const look = LOOKS.find((entry) => entry.id === id);
    const main = looks.find((entry) => entry.id === id);
    const pieces = resolvePieces(look.storyPieceIds, byId);
    return {
      ...main,
      ghost: look.ghost,
      note: look.note,
      description: look.description,
      caption: `Look 0${index + 1}, ${look.title.replace(/^The /, 'the ')}`,
      pieces,
      href: pieces[0]?.href || main.href,
    };
  });

  return { looks, story };
}
