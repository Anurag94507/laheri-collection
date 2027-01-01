// Curated lookbook data for the home page.
//
// Every piece points at a real catalogue id, and each look uses the same piece
// as its cover, so the large look image, the floating cards and the links they
// open all agree. Images and alt text come from garments.js, the single source
// of product visuals for the whole storefront.
import { garmentAlt, garmentImage } from './garments.js';

// Fallback entries keep the stage complete while the catalogue loads or if a
// piece is retired. Their images come from garments.js, like the live ones.
const PIECES = {
  'prd_formal-white': { name: 'Crisp White Poplin Shirt', category: 'Formal Shirt' },
  'prd_formal-blue': { name: 'Sky Blue Cotton Formal Shirt', category: 'Formal Shirt' },
  'prd_formal-check': { name: 'Charcoal Check Formal Shirt', category: 'Formal Shirt' },
  'prd_formal-linen': { name: 'Sand Linen Office Shirt', category: 'Formal Shirt' },
  'prd_sherwani-indigo': { name: 'Indigo Brocade Sherwani', category: 'Sherwani' },
  'prd_sherwani-ivory': { name: 'Ivory Zari Sherwani Set', category: 'Sherwani' },
  'prd_sherwani-maroon': { name: 'Maroon Velvet Sherwani', category: 'Sherwani' },
  'prd_dhoti-cream': { name: 'Cream Handloom Dhoti', category: 'Dhoti' },
  'prd_festive-gold': { name: 'Gold Thread Festive Nehru Jacket', category: 'Festive Special' },
  'prd_festive-maroon': { name: 'Maroon Silk Blend Festive Kurta', category: 'Festive Special' },
  'prd_festive-green': { name: 'Emerald Embroidered Kurta', category: 'Festive Special' },
  'prd_kurta-royal': { name: 'Royal Indigo Cotton Kurta', category: 'Kurta' },
  'prd_kurta-ivory': { name: 'Pearl Ivory Chikankari Kurta', category: 'Kurta' },
  'prd_kurta-printed': { name: 'Jaipur Block Print Kurta', category: 'Kurta' },
  'prd_casual-hoodie': { name: 'Terracotta Fleece Hoodie', category: 'Casual Wear' },
  'prd_casual-olive': { name: 'Olive Heavy Cotton T-Shirt', category: 'Casual Wear' },
  'prd_casual-denim': { name: 'Slim Fit Stretch Jeans', category: 'Casual Wear' },
  'prd_casual-navy': { name: 'Navy Pique Polo T-Shirt', category: 'Casual Wear' },
};

// Visual for a catalogue piece known only by its id.
function staticVisual(id, name) {
  const stub = { _id: id, name };
  return { image: garmentImage(stub), alt: garmentAlt(stub) };
}

const LOOKS = [
  {
    id: 'boardroom',
    number: '01',
    title: 'The boardroom',
    ...(() => {
      const v = staticVisual('prd_formal-white', 'Crisp White Poplin Shirt');
      return { hero: v.image, alt: v.alt };
    })(),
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
    ...(() => {
      const v = staticVisual('prd_sherwani-indigo', 'Indigo Brocade Sherwani');
      return { hero: v.image, alt: v.alt };
    })(),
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
    ...(() => {
      const v = staticVisual('prd_festive-maroon', 'Maroon Silk Blend Festive Kurta');
      return { hero: v.image, alt: v.alt };
    })(),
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
    ...(() => {
      const v = staticVisual('prd_casual-hoodie', 'Terracotta Fleece Hoodie');
      return { hero: v.image, alt: v.alt };
    })(),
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
  const visual = staticVisual(id, base.name);
  return { id, ...base, image: visual.image, alt: visual.alt, href: '/collections' };
}

// Use the same visual helper as the product cards and detail pages, so a look
// and the piece it links to always show the same image.
function liveVisual(product) {
  return { image: garmentImage(product), alt: garmentAlt(product) };
}

function resolvePieces(ids, byId) {
  return ids
    .map((id) => {
      const live = byId.get(id);
      if (!live) return fallbackPiece(id);
      const visual = liveVisual(live);
      return {
        id,
        name: live.name,
        category: live.category,
        image: visual.image,
        alt: visual.alt,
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
    const visual = liveMain ? liveVisual(liveMain) : null;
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
