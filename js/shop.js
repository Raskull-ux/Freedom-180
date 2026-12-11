// Freedom 180 shop: comfort items and supplements people often want while getting sober.
//
// HOW TO ADD YOUR PICKS
// 1. Confirm your Amazon Associates tracking ID below.
// 2. For each product, paste its ASIN (the 10 characters after /dp/ in an Amazon link) into `asin`.
//    An item with no ASIN shows on the screen with no link.
// 3. Keep the `note` plain and practical. Do not write that a product treats, cures, prevents or
//    eases withdrawal, cravings, addiction or any other condition. That kind of claim is not allowed
//    for supplements and general products without proof, and can break Amazon's Associates rules.
//
// Before linking, make sure this app is listed as a site or app in your Associates account.

export const AFFILIATE_TAG = 'baristaboricu-20'; // Amazon Associates tracking ID, confirmed Dec 11

export const DISCLOSURE = 'As an Amazon Associate I earn from qualifying purchases.';

export const SHOP_NOTE =
  'These are everyday comfort items, not treatment. Nothing here treats withdrawal or addiction. ' +
  'Talk to your doctor or pharmacist before taking any supplement, especially if you take prescribed ' +
  'medication such as buprenorphine, methadone or naltrexone. Some supplements interact with medication.';

export const SHOP = [
  {
    id: 'sleep', title: 'Sleep', blurb: 'A dark, quiet, comfortable setup for rough nights.',
    items: [
      { name: 'Sleep mask', note: 'Blocks light so you can rest any time of day.', asin: '' },
      { name: 'Foam earplugs', note: 'Cuts noise from roommates, traffic or a TV.', asin: '' },
      { name: 'Weighted blanket', note: 'Some people find the pressure comfortable.', asin: '' },
      { name: 'White noise machine', note: 'Steady background sound.', asin: '' },
    ],
  },
  {
    id: 'hydration', title: 'Water and electrolytes', blurb: 'Make drinking enough water easy.',
    items: [
      { name: 'Big water bottle with time markers', note: 'Shows how much you have had today.', asin: '' },
      { name: 'Electrolyte drink mix', note: 'Flavored mix to add to water.', asin: '' },
      { name: 'Coconut water', note: 'An alternative to plain water.', asin: '' },
    ],
  },
  {
    id: 'snacks', title: 'Easy food', blurb: 'Things to eat when cooking feels impossible.',
    items: [
      { name: 'Protein bars', note: 'Food you can keep in a bag or car.', asin: '' },
      { name: 'Broth or instant soup', note: 'Simple warm food.', asin: '' },
      { name: 'Ginger chews or hard candy', note: 'Something to keep your mouth busy.', asin: '' },
      { name: 'Herbal tea sampler', note: 'Caffeine-free options for the evening.', asin: '' },
    ],
  },
  {
    id: 'comfort', title: 'Comfort', blurb: 'Warm, soft, easy.',
    items: [
      { name: 'Heating pad', note: 'Warmth for sore spots. Follow the safety directions.', asin: '' },
      { name: 'Fuzzy socks', note: 'Warm feet.', asin: '' },
      { name: 'Bath soak', note: 'For a long bath.', asin: '' },
      { name: 'Soft throw blanket', note: 'For the couch.', asin: '' },
    ],
  },
  {
    id: 'hands', title: 'Hands and head busy', blurb: 'Something to do with restless time.',
    items: [
      { name: 'Fidget toys', note: 'Something for your hands.', asin: '' },
      { name: 'Puzzle or word search books', note: 'Fills a long evening.', asin: '' },
      { name: 'Adult coloring book and pencils', note: 'Low effort, quiet focus.', asin: '' },
      { name: 'Stress ball', note: 'Squeeze it instead of picking up the phone.', asin: '' },
    ],
  },
  {
    id: 'journal', title: 'Journal and reading', blurb: 'For the days you want paper.',
    items: [
      { name: 'Guided recovery journal', note: 'Prompts on paper.', asin: '' },
      { name: 'Plain notebook and good pen', note: 'Write without a screen.', asin: '' },
    ],
  },
  {
    id: 'supplements', title: 'Supplements', blurb: 'Ask your doctor or pharmacist first.',
    caution: true,
    items: [
      { name: 'Daily multivitamin', note: 'General nutrition. Check with your doctor first.', asin: '' },
      { name: 'Magnesium', note: 'Check with your doctor first, especially with other medication.', asin: '' },
      { name: 'Vitamin D', note: 'Check with your doctor first.', asin: '' },
    ],
  },
];

const ASIN_RE = /^[A-Z0-9]{10}$/;

// Amazon product link with the tracking ID, or null when the item has no valid ASIN yet.
export function productLink(item, tag = AFFILIATE_TAG) {
  const asin = String(item.asin || '').trim().toUpperCase();
  if (!ASIN_RE.test(asin) || !tag) return null;
  return `https://www.amazon.com/dp/${asin}?tag=${encodeURIComponent(tag)}`;
}

export function shopStats(shop = SHOP) {
  const items = shop.flatMap(c => c.items);
  return { categories: shop.length, items: items.length, linked: items.filter(i => productLink(i)).length };
}
