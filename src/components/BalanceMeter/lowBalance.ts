/** Seuil de « solde faible » (Q8) : restant ≤ 25 % du quota (exemples 1/12, 2/8, 1/8 de 10:397). */
export const LOW_BALANCE_RATIO = 0.25

export function isLowBalance(remaining: number, total: number) {
  return total > 0 && remaining / total <= LOW_BALANCE_RATIO
}
