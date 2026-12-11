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
      { name: 'Contoured sleep mask', note: 'Blocks light so you can rest any time of day.', look: 'Molded eye cups that do not press on your eyes, adjustable strap.', asin: '' },
      { name: 'Foam earplugs', note: 'Cuts noise from roommates, traffic or a TV.', look: 'A multipack of soft foam plugs with a high noise rating.', asin: '' },
      { name: 'Weighted blanket', note: 'Some people like the steady pressure.', look: 'Around 10 percent of your body weight, washable cover.', asin: '' },
      { name: 'White noise machine', note: 'Steady background sound for sleep.', look: 'Several sound options, no light on the front, plugs into the wall.', asin: '' },
      { name: 'Cooling pillow', note: 'For nights you run hot.', look: 'Breathable cover you can remove and wash.', asin: '' },
    ],
  },
  {
    id: 'hydration', title: 'Water and electrolytes', blurb: 'Make drinking enough water easy.',
    items: [
      { name: 'Big water bottle with time markers', note: 'Shows how much you have had today.', look: 'About 64 ounces or half a gallon, leak-proof lid, straw option.', asin: '' },
      { name: 'Electrolyte drink mix', note: 'Flavored mix to add to water.', look: 'Single-serve sticks you can carry. Low- or no-sugar options.', asin: '' },
      { name: 'Coconut water', note: 'Something different from plain water.', look: 'Unsweetened, in small cartons.', asin: '' },
      { name: 'Insulated tumbler', note: 'Keeps a drink cold all day.', look: 'Lid that fits a straw, fits a car cup holder.', asin: '' },
    ],
  },
  {
    id: 'snacks', title: 'Easy food', blurb: 'Things to eat when cooking feels like too much.',
    items: [
      { name: 'Protein bars', note: 'Food you can keep in a bag or car.', look: 'A variety pack so you can find the flavor you like.', asin: '' },
      { name: 'Broth or instant soup', note: 'Simple warm food.', look: 'Low-sodium options, cups you only add hot water to.', asin: '' },
      { name: 'Ginger chews or hard candy', note: 'Something to keep your mouth busy.', look: 'Individually wrapped so they live in a pocket.', asin: '' },
      { name: 'Herbal tea sampler', note: 'Caffeine-free options for the evening.', look: 'A sampler box with several flavors.', asin: '' },
      { name: 'Shelf-stable smoothies or shakes', note: 'A meal in a bottle on low days.', look: 'A variety pack, no refrigeration needed until opened.', asin: '' },
    ],
  },
  {
    id: 'comfort', title: 'Comfort', blurb: 'Warm, soft, easy.',
    items: [
      { name: 'Heating pad', note: 'Warmth for sore spots. Follow the safety directions.', look: 'Auto shut off and several heat settings.', asin: '' },
      { name: 'Fuzzy socks', note: 'Warm feet.', look: 'Grip dots on the bottom for hard floors.', asin: '' },
      { name: 'Epsom salt or bath soak', note: 'For a long warm bath.', look: 'Unscented or a light scent.', asin: '' },
      { name: 'Soft throw blanket', note: 'For the couch.', look: 'Machine washable.', asin: '' },
      { name: 'Hoodie or sweatpants set', note: 'The comfortable clothes you want on a long day.', look: 'Soft fleece inside, or a size up for a looser fit.', asin: '' },
    ],
  },
  {
    id: 'hands', title: 'Hands and head busy', blurb: 'Something to do with restless time.',
    items: [
      { name: 'Fidget toys', note: 'Something for your hands.', look: 'A mixed pack: spinner, cube and stretch toys.', asin: '' },
      { name: 'Puzzle or word search books', note: 'Fills a long evening.', look: 'Large print if small text is hard to read.', asin: '' },
      { name: 'Adult coloring book and pencils', note: 'Low effort, quiet focus.', look: 'Thick paper and a set of 24 or more pencils.', asin: '' },
      { name: 'Stress ball', note: 'Squeeze it instead of picking up the phone.', look: 'A firm one that holds its shape.', asin: '' },
      { name: '1,000-piece jigsaw puzzle', note: 'A project for the table that takes days.', look: 'A picture you actually like looking at.', asin: '' },
    ],
  },
  {
    id: 'move', title: 'Move a little', blurb: 'Easy ways to get the body moving.',
    items: [
      { name: 'Yoga mat', note: 'A spot on the floor to stretch.', look: 'Thick enough to kneel on, non-slip.', asin: '' },
      { name: 'Resistance bands', note: 'Light workouts at home.', look: 'A set with several strengths and a door anchor.', asin: '' },
      { name: 'Step counter or simple fitness band', note: 'See how much you walked today.', look: 'Long battery life, works without a subscription.', asin: '' },
    ],
  },
  {
    id: 'journal', title: 'Journal and reading', blurb: 'For the days you want paper.',
    items: [
      { name: 'Guided journal with daily prompts', note: 'Prompts on paper.', look: 'Undated pages so a missed day does not waste a page.', asin: '' },
      { name: 'Plain notebook and good pen', note: 'Write without a screen.', look: 'A size that fits in a bag.', asin: '' },
      { name: 'Daily reflection book', note: 'One short page to read each morning.', look: 'A book with one page per day of the year.', asin: '' },
    ],
  },
  {
    id: 'supplements', title: 'Supplements', blurb: 'Ask your doctor or pharmacist first.', caution: true,
    items: [
      { name: 'Daily multivitamin', note: 'General nutrition. Check with your doctor first.', look: 'A basic once-daily formula from a brand with third-party testing.', asin: '' },
      { name: 'Magnesium', note: 'Check with your doctor first, especially with other medication.', look: 'The form and amount your doctor or pharmacist suggests.', asin: '' },
      { name: 'Vitamin D', note: 'Check with your doctor first.', look: 'The amount your doctor suggests. Look for third-party testing.', asin: '' },
      { name: 'B complex', note: 'Check with your doctor first.', look: 'A brand with third-party testing.', asin: '' },
      { name: 'Omega-3 fish oil', note: 'Check with your doctor first, especially with blood thinners.', look: 'A brand with third-party testing.', asin: '' },
      { name: 'Fiber supplement', note: 'Check with your doctor first, and drink water with it.', look: 'Unflavored powder or capsules.', asin: '' },
    ],
  },
];

// "look" is what to look for when picking the product on Amazon. It shows in the app too.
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
