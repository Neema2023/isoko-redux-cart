export const DEMO_RWF_RATE = 1300
export function formatRwf(usdAmount) {
  return new Intl.NumberFormat("en-RW", {
    style: "currency",
    currency: "RWF",
    maximumFractionDigits: 0,
  }).format((Number(usdAmount) || 0) * DEMO_RWF_RATE)
}
