// Single source of truth for Alterity's published per-minute pricing.
//
// One flat rate per connected minute, plus GST, with no volume tiers. Copy, the
// calculator and the pricing card all read PRICE_PER_MINUTE from here.

export const PRICE_PER_MINUTE = 5

// The monthly connected-minute ranges offered on the pricing card. They help a
// visitor find their own volume; the rate is the same at every range.
export const VOLUME_RANGES = [
  { id: 'r1', label: '0 – 10,000 min' },
  { id: 'r2', label: '10,001 – 30,000 min' },
  { id: 'r3', label: '30,001 – 60,000 min' },
  { id: 'r4', label: '60,001 – 1,00,000 min' },
  { id: 'r5', label: 'Above 1,00,000 min' },
]

// Always two decimals, so the card reads ₹5.00 and the digits keep their width.
export function formatRate(rate) {
  return Number(rate).toFixed(2)
}
