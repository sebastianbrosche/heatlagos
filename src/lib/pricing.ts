export type Plan = {
  id?: string;
  name: string;
  price: string;
  wasPrice?: string;
  unit?: string;
  /** Shown above the headline price when a compared rate is needed. */
  originalRate?: string;
  description: string;
  badge?: string;
  highlight?: boolean;
  glow?: boolean;
  note?: string;
  /** Time-boxed promo line (Lisbon ISO with offset). Must match a live BSport coupon. */
  promo?: { text: string; from: string; until: string };
  /** Hide the whole card from this Lisbon ISO time (time-boxed offer). */
  showUntil?: string;
  href?: string;
};

/**
 * Homepage + /book: single source of truth for pass checkout links.
 *
 * 23 Sep 2026 Sebastian: restore plain €79 two-week unlimited as a PAYMENT
 * option. Removing a temporary promo/banner is NOT permission to remove the
 * payment option. Never remove payment options without his explicit remove
 * plus a second confirm.
 *
 * Banned: €39 / 79→39 / 50%-off promo copy. Allowed: plain €79 (BSport
 * 751566 active; 751496 Intro Offer re-enable in BSport UI if needed).
 *
 * Free month-13 / 12+1 wording stays banned.
 * Do not advertise Yearly (€990, Bsport 751518) publicly; deal period over
 * as of 18 Sep 2026. 8 Oct 2026: 751518 + 796836 disabled for new sales in
 * BSport (existing buyers keep their passes). Plain 12-Month Commitment
 * (€125, Bsport subscription 46737) stays.
 *
 * 8 Oct 2026 Sebastian (Stine confirmed): Yearly Unlimited 1200€ (Bsport
 * 805440) is a public payment option. Not banned. Every active BSport payment
 * option must be on the site.
 */
export const PLANS: Plan[] = [
  {
    id: "cta-2week",
    name: "2 Weeks Unlimited",
    price: "79€",
    description:
      "Two weeks of unlimited access to every class on the schedule.",
    note: "14 days unlimited",
    href: "https://backoffice.bsport.io/customer/payment/pass/751566/?membership=5821&force=true",
  },
  {
    id: "cta-3for30",
    name: "3 Classes for 30€ (One-Time Intro Offer)",
    price: "30€",
    description: "One-time intro offer for new clients. Three classes for 30€, just 10€ per class.",
    highlight: true,
    note: "One-time intro offer / 3 classes / valid 3 months",
    href: "https://backoffice.bsport.io/customer/payment/pass/808306/?membership=5821",
  },
  {
    id: "cta-12month",
    name: "12 Month Membership",
    price: "125€",
    unit: "/month",
    description:
      "Unlimited classes. Billed monthly for 12 months. 12-Month Commitment.",
    note: "12-Month Commitment",
    href: "https://backoffice.bsport.io/checkout/5821/subscription/46737?force=true",
  },
  {
    id: "cta-yearly",
    name: "Yearly Unlimited",
    price: "1200€",
    description:
      "Unlimited classes for a full year. One payment, no monthly billing.",
    note: "365 days unlimited",
    href: "https://backoffice.bsport.io/customer/payment/pass/805440/?membership=5821&force=true",
  },
  {
    id: "cta-essential",
    name: "Essential Membership",
    price: "95€",
    unit: "/month",
    description:
      "8 classes a month on a rolling subscription. Ideal if you train twice a week and want a set routine.",
    note: "8 classes / month",
    href: "https://backoffice.bsport.io/checkout/5821/subscription/49580?force=true",
  },
  {
    id: "cta-1month",
    name: "1 Month Unlimited",
    price: "160€",
    description: "One-off monthly unlimited, no subscription commitment.",
    // BSport coupon BLACK26 (id 150774): 25% off pass 782779, 20 to 27 Nov 2026 Lisbon.
    promo: {
      text: "Black Week: 25% off with code BLACK26 until Fri 27 Nov. 120€ instead of 160€.",
      from: "2026-11-20T00:00:00+00:00",
      until: "2026-11-28T00:00:00+00:00",
    },
    href: "https://backoffice.bsport.io/customer/payment/pass/782779/?membership=5821&force=true",
  },
  {
    // New Year's offer (Sebastian, Stine approved, 30 Dec 2026): 20 classes for 250€,
    // normally 300€, from 30 Dec 2026 through 7 Jan 2027 Lisbon. BSport pass 835711,
    // public, 20 credits, valid 6 months. After 7 Jan the card hides itself; the pass
    // price then needs a decision (revert to 300€ or hide in BSport).
    id: "cta-20class-newyear",
    name: "20 Class Pass",
    price: "250€",
    wasPrice: "300€",
    badge: "New Year's offer",
    description:
      "New Year's offer: 20 classes for 250€, normally 300€. Available through 7 January 2027.",
    note: "Valid for 6 months",
    showUntil: "2027-01-08T00:00:00+00:00",
    href: "https://backoffice.bsport.io/customer/payment/pass/835711/?membership=5821&force=true",
  },
  {
    id: "cta-5class",
    name: "5 Class Package",
    price: "95€",
    description: "Five classes to use whenever it suits you.",
    note: "Valid for 3 months",
    href: "https://backoffice.bsport.io/customer/payment/pass/792504/?membership=5821&force=true",
  },
  {
    id: "cta-10class",
    name: "10 Class Package",
    price: "180€",
    description: "Flexible 10-pack for regulars who want variety.",
    note: "Valid for 3 months",
    // BSport coupon BLACK26 (id 150774): 25% off pass 751509, 20 to 27 Nov 2026 Lisbon.
    promo: {
      text: "Black Week: 25% off with code BLACK26 until Fri 27 Nov. 135€ instead of 180€.",
      from: "2026-11-20T00:00:00+00:00",
      until: "2026-11-28T00:00:00+00:00",
    },
    href: "https://backoffice.bsport.io/customer/payment/pass/751509/?membership=5821&force=true",
  },
  {
    id: "cta-vacation-week",
    name: "Vacation Week",
    price: "59€",
    description: "7 days unlimited - designed for travelers staying in Lagos.",
    href: "https://backoffice.bsport.io/customer/payment/pass/751519/?membership=5821&force=true",
  },
  {
    id: "cta-drop-in",
    name: "Single Drop-in",
    price: "22€",
    description: "One class, no commitment.",
    href: "https://backoffice.bsport.io/customer/payment/pass/766017/?membership=5821&force=true",
  },
];

export function planById(id: string): Plan | undefined {
  return PLANS.find((p) => p.id === id);
}
