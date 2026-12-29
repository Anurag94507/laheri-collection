import { garmentImage } from './garments.js';

// Curated lookbook data for the home page.
//
// Every piece points at a real catalogue id. When the live catalogue has the
// piece, its current name, photograph and link are used; the entries below only
// keep the stage complete while the catalogue loads or if a piece is retired.
const PIECES = {
  'prd_formal-white': { name: 'Crisp White Poplin Shirt', category: 'Formal Shirt', image: '/images/photos/cloth-7.jpg' },
  'prd_formal-blue': { name: 'Sky Blue Cotton Formal Shirt', category: 'Formal Shirt', image: '/images/photos/cloth-4.jpg' },
  'prd_formal-check': { name: 'Charcoal Check Formal Shirt', category: 'Formal Shirt', image: '/images/photos/cloth-5.jpg' },
  'prd_formal-linen': { name: 'Sand Linen Office Shirt', category: 'Formal Shirt', image: '/images/shop/tee-studio.jpg' },
  'prd_sherwani-indigo': { name: 'Indigo Brocade Sherwani', category: 'Sherwani', image: '/images/photos/cloth-4.jpg' },
  'prd_sherwani-ivory': { name: 'Ivory Zari Sherwani Set', category: 'Sherwani', image: '/images/photos/cloth-1.jpg' },
  'prd_dhoti-cream': { name: 'Cream Handloom Dhoti', category: 'Dhoti', image: '/images/photos/cloth-5.jpg' },
  'prd_festive-gold': { name: 'Gold Thread Festive Nehru Jacket', category: 'Festive Special', image: '/images/photos/cloth-1.jpg' },
  'prd_festive-maroon': { name: 'Maroon Silk Blend Festive Kurta', category: 'Festive Special', image: '/images/photos/cloth-3.jpg' },
  'prd_festive-green': { name: 'Emerald Embroidered Kurta', category: 'Festive Special', image: '/images/photos/cloth-12.jpg' },
  'prd_kurta-royal': { name: 'Royal Indigo Cotton Kurta', category: 'Kurta', image: '/images/photos/cloth-2.jpg' },
  'prd_kurta-ivory': { name: 'Pearl Ivory Chikankari Kurta', category: 'Kurta', image: '/images/photos/cloth-5.jpg' },
  'prd_kurta-printed': { name: 'Jaipur Block Print Kurta', category: 'Kurta', image: '/images/photos/cloth-5.jpg' },
  'prd_casual-hoodie': { name: 'Terracotta Fleece Hoodie', category: 'Casual Wear', image: '/images/shop/tee-studio.jpg' },
  'prd_casual-olive': { name: 'Olive Heavy Cotton T-Shirt', category: 'Casual Wear', image: '/images/photos/cloth-9.jpg' },
  'prd_casual-denim': { name: 'Slim Fit Stretch Jeans', category: 'Casual Wear', image: '/images/photos/cloth-12.jpg' },
  'prd_casual-navy': { name: 'Navy Pique Polo T-Shirt', category: 'Casual Wear', image: '/images/photos/cloth-11.jpg' },
};

const LOOKS = [
  {
    id: 'boardroom',
    number: '01',
    title: 'The boardroom',
    hero: '/images/photos/cloth-3.jpg',
    alt: 'Man in a navy tailored three-piece suit and white shirt, photographed on location',
    focus: '50% 16%',
    mainProductId: 'prd_formal-white',
    pieceIds: ['prd_formal-white', 'prd_formal-blue', 'prd_formal-check'],
    storyPieceIds: ['prd_formal-blue', 'prd_formal-white', 'prd_formal-check', 'prd_formal-linen'],
    ghost: 'TAILORING',
    note: 'Cut for the Monday meeting.',
    description: 'Poplin, sky blue and charcoal checks for long days that end in applause.',
  },
  {
    id: 'wedding',
    number: '02',
    title: 'The wedding guest',
    hero: '/images/photos/cloth-1.jpg',
    alt: 'Blue windowpane three-piece suit worn with a tie and pocket square',
    focus: '50% 22%',
    mainProductId: 'prd_sherwani-indigo',
    pieceIds: ['prd_sherwani-indigo', 'prd_dhoti-cream', 'prd_festive-maroon'],
    storyPieceIds: ['prd_sherwani-indigo', 'prd_dhoti-cream', 'prd_kurta-royal', 'prd_festive-maroon'],
    ghost: 'SHERWANI',
    note: 'Cut for the mandap.',
    description: 'Brocade, zari and handloom — the full wedding wardrobe, fitted in the shop.',
  },
  {
    id: 'festive',
    number: '03',
    title: 'The festive kurta',
    hero: '/images/photos/cloth-4.jpg',
    alt: 'Man in a sky-blue shirt and patterned tie, dressed for an occasion',
    focus: '50% 14%',
    mainProductId: 'prd_festive-maroon',
    pieceIds: ['prd_festive-maroon', 'prd_kurta-royal', 'prd_kurta-ivory'],
    storyPieceIds: ['prd_festive-maroon', 'prd_kurta-ivory', 'prd_kurta-royal', 'prd_festive-green'],
    ghost: 'FESTIVE',
    note: 'Cut for the celebration.',
    description: 'Silk blends, chikankari and block print for the pooja, the sangeet and the card party.',
  },
  {
    id: 'offduty',
    number: '04',
    title: 'The off-duty edit',
    hero: '/images/photos/cloth-12.jpg',
    alt: 'Man pulling on a light-wash denim jacket over a printed shirt',
    focus: '50% 22%',
    mainProductId: 'prd_casual-hoodie',
    pieceIds: ['prd_casual-hoodie', 'prd_casual-olive', 'prd_casual-denim'],
    storyPieceIds: ['prd_casual-hoodie', 'prd_casual-olive', 'prd_casual-denim', 'prd_casual-navy'],
    ghost: 'OFF DUTY',
    note: 'Cut for the weekend.',
    description: 'Fleece, heavy cotton and stretch denim for the days the calendar stays blank.',
  },
];

// The pinned scroll story turns through these three looks in order.
const STORY_ORDER = ['wedding', 'boardroom', 'festive'];

function fallbackPiece(id) {
  const base = PIECES[id];
  if (!base) return null;
  return { id, ...base, href: '/collections' };
}

function resolvePieces(ids, byId) {
  return ids
    .map((id) => {
      const live = byId.get(id);
      if (!live) return fallbackPiece(id);
      return {
        id,
        name: live.name,
        category: live.category,
        image: garmentImage(live),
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
    return {
      ...look,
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
