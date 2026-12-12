// Single source of truth for Alterity's per-minute pricing.
//
// PRICE_PER_MINUTE is the published rate used by the calculator and page copy.
// The pricing card shows the volume tiers below: the whole month bills at the
// rate for the band its total connected minutes land in.

export const PRICE_PER_MINUTE = 5

// Monthly connected-minute tiers shown on the pricing card, plus GST.
export const VOLUME_TIERS = [
  { id: 'r1', label: '0 – 10,000 min', rate: 5 },
  { id: 'r2', label: '10,001 – 30,000 min', rate: 4 },
  { id: 'r3', label: '30,001 – 60,000 min', rate: 3 },
  { id: 'r4', label: '60,001 – 1,00,000 min', rate: 2.5 },
  { id: 'r5', label: 'Above 1,00,000 min', rate: 2 },
]

// Always two decimals, so the card reads ₹5.00 and ₹2.50 and the digits roll
// without the width changing.
export function formatRate(rate) {
  return Number(rate).toFixed(2)
}
