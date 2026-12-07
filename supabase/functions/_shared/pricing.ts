export const PLAN_AMOUNT_PAISE: Record<string, number> = {
  starter_weekly: 9900,
  premium: 49900,
  pro_ultimate: 99900,
};

export const B2B_PRICE_PER_SEAT_RUPEES: Record<string, number> = {
  corporate: 149,
  college: 49,
  coaching: 79,
};

export function planAmountPaise(planId: unknown): number | null {
  if (typeof planId !== "string") return null;
  return PLAN_AMOUNT_PAISE[planId] ?? null;
}

export function b2bOrderAmountPaise(organizationType: unknown, seats: unknown): number | null {
  if (typeof organizationType !== "string" || typeof seats !== "number" || !Number.isInteger(seats)) return null;
  const pricePerSeat = B2B_PRICE_PER_SEAT_RUPEES[organizationType];
  if (!pricePerSeat || seats < 10 || seats > 2000 || seats % 10 !== 0) return null;
  return pricePerSeat * seats * 100;
}