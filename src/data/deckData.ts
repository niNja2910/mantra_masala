import heroSplitMasalaImg from '../assets/images/hero_split_masala_1798045526189.jpg';
import pouchLineup5Img from '../assets/images/mantra_pouch_lineup_1798045873434.jpg';
import personaGurugramCookImg from '../assets/images/persona_gurugram_cook_1798045528153.jpg';
import campaignPodcastFrameImg from '../assets/images/campaign_podcast_frame_1798045528040.jpg';
import campaignCourtroomFrameImg from '../assets/images/mantra_courtroom_clean_1798045890980.jpg';
import campaignReceiptFrameImg from '../assets/images/mantra_receipt_scene_1798045874396.jpg';

export interface SlideMeta {
  id: number;
  code: string;
  title: string;
  subtitle: string;
  theme: 'dark' | 'cream' | 'ivory';
  speakerNotes: string;
}

export const SLIDE_IMAGES = {
  heroSplitMasala: heroSplitMasalaImg,
  pouchLineup5: pouchLineup5Img,
  personaGurugramCook: personaGurugramCookImg,
  campaignPodcastFrame: campaignPodcastFrameImg,
  campaignCourtroomFrame: campaignCourtroomFrameImg,
  campaignReceiptFrame: campaignReceiptFrameImg,
  closingFeastSpread: heroSplitMasalaImg,
} as const;

export const SLIDES: SlideMeta[] = [
  {
    id: 1,
    code: '01',
    title: 'Selling the Unsellable',
    subtitle: 'Opening · Brand Strategy Pitch',
    theme: 'dark',
    speakerNotes:
      'Open with the provocation: Mantra Masala is currently fighting a losing battle for household kitchen shelves. Instead of selling spices, what if we sell a guaranteed, social dinner?',
  },
  {
    id: 2,
    code: '02',
    title: 'The Untapped Customer',
    subtitle: 'First-Time Independent Cook',
    theme: 'ivory',
    speakerNotes:
      'Introduce the 23-year-old first-job professional in Gurugram living in a shared flat or PG. At 10 PM on a Tuesday, he already has eggs and paneer, opens Q-comm, faces spice confusion, and worries about flatmate banter.',
  },
  {
    id: 3,
    code: '03',
    title: 'Product Innovation: Dish Pouches',
    subtitle: 'Proposed Prototype Concepts',
    theme: 'dark',
    speakerNotes:
      'Click any pouch to show the 60-second recipe modal. Notice each SKU is named by the dish and social cue ("ANDA, BHAI", "PANEER, BHAI"), priced at ₹49 Trial (3 pouches) and ₹199 Monthly Flat Box (15 pouches).',
  },
  {
    id: 4,
    code: '04',
    title: 'Strategic Breakthrough',
    subtitle: 'Blue Ocean Repositioning',
    theme: 'cream',
    speakerNotes:
      'Contrast the old model (100g pack, cryogenic grinding claims) with the dish-led model. Show the ERRC grid and qualitative perceptual map where Mantra owns the top-right Dish-Led + Easy quadrant.',
  },
  {
    id: 5,
    code: '05',
    title: 'The Marketing Engine',
    subtitle: 'Go-To-Market & Behavioral Triggering',
    theme: 'ivory',
    speakerNotes:
      'Explain the 4Ps and 5-step funnel peaking between 8 PM and midnight on Q-comm. Ground the system in the Fogg Behavior Model: Motivation (late-night hunger + memes) × Ability (1 pouch, 4 steps) × Prompt (basket pairing).',
  },
  {
    id: 6,
    code: '06',
    title: 'Viral Campaign: Swaad Follows',
    subtitle: '"SWAD FOLLOWS MY BROTHER"',
    theme: 'cream',
    speakerNotes:
      'Walk through the 3 meme-native concepts (click any card to inspect the storyboard script). Emphasize the execution guardrail: launch after the 2027 UP election and deploy an original Mantra character unless Ravi Kishan is contracted.',
  },
  {
    id: 7,
    code: '07',
    title: 'Distribution & Retention Flywheel',
    subtitle: 'Habit & Ecosystem Loop',
    theme: 'cream',
    speakerNotes:
      'Explore the 8-step flywheel connecting Q-comm discovery and campus night canteens to flatmate referrals and the ₹199 Monthly Flat Box, plus arm’s-length parcel insert synergy with The Man Company.',
  },
  {
    id: 8,
    code: '08',
    title: 'The Financial Case',
    subtitle: 'Unit Economics & Pilot Model',
    theme: 'ivory',
    speakerNotes:
      'Walk through unit economics (₹15.60 contribution on ₹49 trial, ₹55.30 on ₹199 box), the capped ₹35L 6-month pilot budget, 1.6x base-case LTV/CAC, and the ~43,000-customer break-even point. Use the Scenario Sandbox to test sensitivities.',
  },
  {
    id: 9,
    code: '09',
    title: 'The Validation Plan',
    subtitle: 'Stage-Gate Research & Thresholds',
    theme: 'cream',
    speakerNotes:
      'Stress rigor: no fabricated outcomes. Every gate has an explicit Go/No-Go threshold (20% paid stall conversion, 60% first-cook rate, 25% Day-10 repurchase, ≥20% 30-day repeat) and a contingency rule if blind taste fails.',
  },
  {
    id: 10,
    code: '10',
    title: 'The Investment Thesis',
    subtitle: 'Why Back This Pilot',
    theme: 'ivory',
    speakerNotes:
      'Summarize the 5-point thesis and 6-month roadmap. Conclude with the management decision: we are not asking to outspend legacy brands—we are entering a segment they never designed for.',
  },
  {
    id: 11,
    code: '11',
    title: 'Closing: Mantra Masala',
    subtitle: 'Selling the Unsellable',
    theme: 'dark',
    speakerNotes:
      'Deliver the closing line: "The future of masala isn’t just what goes into the pan. It’s what comes out of it." Open for Q&A.',
  },
];

export interface PouchDetail {
  id: string;
  titleLine1: string;
  titleLine2: string;
  fullName: string;
  subtitle: string;
  weight: string;
  spiceLevel: string;
  prepTime: string;
  servings: string;
  gradientClass: string;
  borderClass: string;
  textDark: boolean;
  badgeTextClass: string;
  accentTextClass: string;
  steps: { num: number; label: string; detail: string }[];
  pairingNote: string;
}

export const POUCHES: PouchDetail[] = [
  {
    id: 'anda',
    titleLine1: 'ANDA,',
    titleLine2: 'BHAI',
    fullName: 'ANDA, BHAI',
    subtitle: 'Egg Masala',
    weight: '15g',
    spiceLevel: '🌶️🌶️ Med',
    prepTime: '6 mins',
    servings: '2–3 Eggs (1 Flat Dinner)',
    gradientClass: 'from-[#EAB308] via-[#CA8A04] to-[#713F12]',
    borderClass: 'border-[#FDE047]/40',
    textDark: true,
    badgeTextClass: 'text-[#FDE047]',
    accentTextClass: 'text-[#FDE047]',
    steps: [
      { num: 1, label: '1. Oil', detail: 'Heat 1 tbsp oil or butter in a frying pan on medium heat.' },
      { num: 2, label: '2. Eggs', detail: 'Crack 3 eggs or drop boiled halves directly into the pan.' },
      { num: 3, label: '3. Pouch', detail: 'Tear & sprinkle the full 15g ANDA, BHAI pouch evenly.' },
      { num: 4, label: '4. Serve', detail: 'Toss for 90 seconds until aromatic; serve hot with pav or roti.' },
    ],
    pairingNote: 'Q-Comm Basket Pairing: 6-pack White Eggs + Butter Pav',
  },
  {
    id: 'paneer',
    titleLine1: 'PANEER,',
    titleLine2: 'BHAI',
    fullName: 'PANEER, BHAI',
    subtitle: 'Paneer Masala',
    weight: '20g',
    spiceLevel: '🌶️🌶️ Med',
    prepTime: '8 mins',
    servings: '200g Paneer (2 Flatmates)',
    gradientClass: 'from-[#F97316] via-[#EA580C] to-[#7C2D12]',
    borderClass: 'border-[#FDBA74]/40',
    textDark: false,
    badgeTextClass: 'text-[#FDBA74]',
    accentTextClass: 'text-[#FDBA74]',
    steps: [
      { num: 1, label: '1. Butter', detail: 'Melt 1.5 tbsp butter or ghee in a non-stick pan.' },
      { num: 2, label: '2. Paneer', detail: 'Toss 200g cubed paneer until golden on the edges.' },
      { num: 3, label: '3. Pouch', detail: 'Add the 20g PANEER, BHAI blend + 3 tbsp water or cream.' },
      { num: 4, label: '4. Serve', detail: 'Simmer 2 minutes until rich & glossy; plate straight from pan.' },
    ],
    pairingNote: 'Q-Comm Basket Pairing: 200g Malai Paneer + Ready Parathas',
  },
  {
    id: 'chicken',
    titleLine1: 'CHICKEN,',
    titleLine2: 'BHAI',
    fullName: 'CHICKEN, BHAI',
    subtitle: 'Chicken Masala',
    weight: '25g',
    spiceLevel: '🌶️🌶️🌶️ Hot',
    prepTime: '14 mins',
    servings: '350g Boneless / Curry Cut',
    gradientClass: 'from-[#DC2626] via-[#9E1B1B] to-[#450A0A]',
    borderClass: 'border-[#FCA5A5]/40',
    textDark: false,
    badgeTextClass: 'text-[#FCA5A5]',
    accentTextClass: 'text-[#FCA5A5]',
    steps: [
      { num: 1, label: '1. Sear', detail: 'Sear 350g chicken pieces in 1.5 tbsp hot oil for 4 minutes.' },
      { num: 2, label: '2. Pouch', detail: 'Pour entire 25g CHICKEN, BHAI pouch and coat thoroughly.' },
      { num: 3, label: '3. Simmer', detail: 'Add half cup water, cover lid, and simmer 8 minutes.' },
      { num: 4, label: '4. Serve', detail: 'Finish uncovered for 1 minute to thicken; serve with rice.' },
    ],
    pairingNote: 'Q-Comm Basket Pairing: 350g Fresh Chicken + Microwave Steamed Rice',
  },
  {
    id: 'maggi',
    titleLine1: 'MAGGI,',
    titleLine2: 'BHAI',
    fullName: 'MAGGI, BHAI',
    subtitle: 'Noodle Masala',
    weight: '12g',
    spiceLevel: '🌶️🌶️ Zesty',
    prepTime: '4 mins',
    servings: '2 Packs Instant Noodles',
    gradientClass: 'from-[#F59E0B] via-[#D97706] to-[#78350F]',
    borderClass: 'border-[#FDE68A]/40',
    textDark: true,
    badgeTextClass: 'text-[#FDE68A]',
    accentTextClass: 'text-[#FDE68A]',
    steps: [
      { num: 1, label: '1. Boil', detail: 'Bring 1.5 cups water + noodle cake to a rolling boil.' },
      { num: 2, label: '2. Pouch', detail: 'Empty the 12g MAGGI, BHAI street-style upgrade pouch.' },
      { num: 3, label: '3. Toss', detail: 'Stir rapidly over high heat for 90 seconds.' },
      { num: 4, label: '4. Eat', detail: 'Top with cheese slice or fried egg and eat straight from pot.' },
    ],
    pairingNote: 'Q-Comm Basket Pairing: Twin-Pack Noodles + Cheese Slices',
  },
  {
    id: 'dal',
    titleLine1: 'DAL,',
    titleLine2: 'BHAI',
    fullName: 'DAL, BHAI',
    subtitle: 'Dal Tadka Masala',
    weight: '15g',
    spiceLevel: '🌶️ Mild',
    prepTime: '7 mins',
    servings: '1 Bowl Boiled / Ready Dal',
    gradientClass: 'from-[#16A34A] via-[#15803D] to-[#14532D]',
    borderClass: 'border-[#86EFAC]/40',
    textDark: false,
    badgeTextClass: 'text-[#86EFAC]',
    accentTextClass: 'text-[#86EFAC]',
    steps: [
      { num: 1, label: '1. Boil', detail: 'Warm pressure-cooked or ready-to-heat yellow dal.' },
      { num: 2, label: '2. Ghee', detail: 'Heat 1 tbsp desi ghee in a small tadka ladle or pan.' },
      { num: 3, label: '3. Pouch', detail: 'Drop the 15g DAL, BHAI blend into hot ghee for 10 seconds.' },
      { num: 4, label: '4. Tadka', detail: 'Pour sizzling tadka over the dal and serve with jeera rice.' },
    ],
    pairingNote: 'Q-Comm Basket Pairing: Toor Dal / Ready Dal Pack + Desi Ghee',
  },
];

export interface CampaignConcept {
  id: string;
  badge: string;
  badgeColor: string;
  title: string;
  hook: string;
  image: string;
  alt: string;
  summary: string;
  scriptBeat1: string;
  scriptBeat2: string;
  scriptBeat3: string;
  format: string;
}

export const CAMPAIGN_CONCEPTS: CampaignConcept[] = [
  {
    id: 'podcast',
    badge: 'CONCEPT 01 · SWAAD FOLLOWS',
    badgeColor: '#F59E0B',
    title: 'The Mock Podcast',
    hook: 'HOOK: Social flex & flatmate validation',
    image: SLIDE_IMAGES.campaignPodcastFrame,
    alt: 'Mock podcast ad frame',
    summary:
      'Host asks: "Paisa ya swaad?" Response: "Swaad. Flatmates follow my brother." Friends walk in holding steaming plates.',
    scriptBeat1: '0:00–0:06 — Serious podcast mic setup. Host leans in: "Paisa ya swaad?"',
    scriptBeat2:
      '0:06–0:15 — Deadpan response: "Swaad. Flatmates follow my brother." Cut to flatmates crowding the kitchen.',
    scriptBeat3:
      '0:15–0:25 — Steaming Paneer & Anda plates hit the table. Tag: "Mantra Dish Pouches. ₹49 Trial on Q-Comm."',
    format: '25s Instagram Reel / YouTube Shorts · Meme-native podcast parody',
  },
  {
    id: 'courtroom',
    badge: 'CONCEPT 02 · KUCH TOH DAAL',
    badgeColor: '#E85D04',
    title: 'The Blandness Trial',
    hook: 'HOOK: Relatable hostel/PG roast humor',
    image: SLIDE_IMAGES.campaignCourtroomFrame,
    alt: 'Felony blandness courtroom frame',
    summary:
      'A flatmate tastes a pale, bland omelette. Dramatic courtroom freeze-frame: "Charges: felony blandness." Mantra pouch drops in as the verdict.',
    scriptBeat1:
      '0:00–0:08 — Flatmate takes one forkful of a pale hostel omelette. Record scratch + gavel slam.',
    scriptBeat2:
      '0:08–0:18 — Courtroom overlay: "Charges: Felony Blandness. Sentence: Ordering overpriced delivery for 30 days."',
    scriptBeat3:
      '0:18–0:26 — "ANDA, BHAI" pouch slams on the bench. Instant sizzle. Verdict: "Acquitted. Difference rakh le."',
    format: '25s Vertical Video · Hostel / Shared-Flat Roast Skit',
  },
  {
    id: 'receipt',
    badge: 'CONCEPT 03 · RECEIPT WARS',
    badgeColor: '#EF4444',
    title: 'Delivery vs. Homemade',
    hook: 'HOOK: Financial smarts + UGC challenge',
    image: SLIDE_IMAGES.campaignReceiptFrame,
    alt: 'Receipt Wars comparison',
    summary:
      'A pricey food-delivery bill sits beside the exact same dish cooked at home. Side-by-side receipt comparison. Closing line: "Difference rakh le, bhai."',
    scriptBeat1:
      '0:00–0:07 — Split screen: ₹340 delivery app bill for Paneer Bhurji vs. ₹95 home pan (Paneer + ₹16 Mantra pouch).',
    scriptBeat2:
      '0:07–0:16 — Real-time 4-step pan toss showing identical restaurant color & aroma in 7 minutes.',
    scriptBeat3:
      '0:16–0:24 — Cash difference slides into pocket. CTA: "Post your #ReceiptWars reel to win a Monthly Flat Box."',
    format: '20s UGC Challenge Template · Creator & Campus Reel',
  },
];

export const FLYWHEEL_STEPS = [
  {
    id: 1,
    short: '1. Q-Comm Discovery',
    title: 'Quick-Commerce Ingredient Trigger',
    detail: 'User searches eggs, paneer, or chicken at 10 PM; Mantra appears as a dish-pairing prompt right beside staples.',
  },
  {
    id: 2,
    short: '2. ₹49 Trial Purchase',
    title: 'Zero-Friction Impulse Add-On',
    detail: '3 single-cook pouches for ₹49 remove price anxiety and shelf commitment.',
  },
  {
    id: 3,
    short: '3. Easy First Cook',
    title: '4-Step One-Pan Confidence',
    detail: 'Picture steps + 60s QR video guarantee a restaurant-grade result on the very first attempt.',
  },
  {
    id: 4,
    short: '4. Flatmate Referral',
    title: 'Social Proof at the Dinner Table',
    detail: 'Shared-flat dinners turn one cook’s win into instant curiosity and peer adoption.',
  },
  {
    id: 5,
    short: '5. Shared Flat Box (₹199)',
    title: 'Upgrade to 15-Pouch Monthly Box',
    detail: 'Flatmates split the ₹199 box (₹13.26/meal) via the built-in Split-the-Bill Card.',
  },
  {
    id: 6,
    short: '6. Repeat Purchase',
    title: 'Weekly Dinner Habit Loop',
    detail: 'Opt-in restock reminders and rotating 5-dish variety lock in recurring Q-comm reorders.',
  },
  {
    id: 7,
    short: '7. Dish UGC Shares',
    title: 'Receipt Wars & Social Banter',
    detail: 'First-time cooks share plated dishes and delivery savings on Reels and hostel WhatsApp groups.',
  },
  {
    id: 8,
    short: '8. New User Discovery',
    title: 'Compounding Organic Acquisition',
    detail: 'Peer shares and campus sampling lower blended CAC below paid-only benchmarks.',
  },
];
