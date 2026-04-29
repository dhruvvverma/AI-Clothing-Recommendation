import type { HeightUnit, WeightUnit } from './types'

export function parseHeightCm(
  unit: HeightUnit,
  cm: string,
  ft: string,
  inch: string,
): number | null {
  if (unit === 'cm') {
    const n = parseFloat(cm.replace(',', '.'))
    return Number.isFinite(n) && n > 0 ? n : null
  }
  const f = parseFloat(ft.replace(',', '.'))
  const i = parseFloat(inch.replace(',', '.'))
  if (!Number.isFinite(f) || f < 0) return null
  if (!Number.isFinite(i) || i < 0) return null
  return Math.round((f * 12 + i) * 2.54 * 10) / 10
}

export function parseWeightKg(unit: WeightUnit, w: string): number | null {
  const n = parseFloat(w.replace(',', '.'))
  if (!Number.isFinite(n) || n <= 0) return null
  if (unit === 'kg') return Math.round(n * 10) / 10
  return Math.round(n * 0.45359237 * 10) / 10
}
