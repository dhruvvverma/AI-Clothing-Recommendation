import { create } from 'zustand'
import type {
  BodyTypeId,
  Gender,
  HeightUnit,
  OccasionId,
  Season,
  SkinToneResult,
  WeightUnit,
  OutfitRatingResult,
} from '../lib/types'

export type RecommendState = {
  photoFile: File | null
  photoPreview: string | null
  skinTone: SkinToneResult | null
  gender: Gender
  heightUnit: HeightUnit
  heightCm: string
  heightFt: string
  heightIn: string
  weightUnit: WeightUnit
  weight: string
  bodyType: BodyTypeId | null
  season: Season | null
  occasion: OccasionId | null
  outfitImageUrl: string | null
  imageVariation: number
  /** Increment when clearing the outfit image so generation can retry safely. */
  outfitGenKey: number
}

export type RateState = {
  outfitFile: File | null
  outfitPreview: string | null
  ratingResult: OutfitRatingResult | null
}

type AppStore = {
  recommend: RecommendState
  rate: RateState
  setRecommend: (p: Partial<RecommendState>) => void
  setRate: (p: Partial<RateState>) => void
  resetRecommendAll: () => void
  resetRate: () => void
}

const initialRecommend = (): RecommendState => ({
  photoFile: null,
  photoPreview: null,
  skinTone: null,
  gender: 'male',
  heightUnit: 'cm',
  heightCm: '',
  heightFt: '',
  heightIn: '',
  weightUnit: 'kg',
  weight: '',
  bodyType: null,
  season: null,
  occasion: null,
  outfitImageUrl: null,
  imageVariation: 0,
  outfitGenKey: 0,
})

const initialRate = (): RateState => ({
  outfitFile: null,
  outfitPreview: null,
  ratingResult: null,
})

export const useAppStore = create<AppStore>((set) => ({
  recommend: initialRecommend(),
  rate: initialRate(),
  setRecommend: (p) =>
    set((s) => ({ recommend: { ...s.recommend, ...p } })),
  setRate: (p) => set((s) => ({ rate: { ...s.rate, ...p } })),
  resetRecommendAll: () => set({ recommend: initialRecommend() }),
  resetRate: () => set({ rate: initialRate() }),
}))
