import { useMemo } from 'react'
import type { BodyTypeId, ColorSwatch, SkinToneResult } from '../types'
import { mockColorPalette } from './mock'

/**
 * Outfit recommendation colors — swap mock for API when backend exists.
 */
export function useRecommendationColors(
  skin: SkinToneResult | null,
  bodyType: BodyTypeId | null,
): ColorSwatch[] {
  return useMemo(() => {
    if (!skin || !bodyType) return []
    return mockColorPalette(skin, bodyType)
  }, [skin, bodyType])
}
