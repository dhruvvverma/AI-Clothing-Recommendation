export type Gender = 'male' | 'female'

export type HeightUnit = 'cm' | 'ft'
export type WeightUnit = 'kg' | 'lbs'

export type MaleBodyType =
  | 'rectangle'
  | 'inverted_triangle'
  | 'triangle'
  | 'oval'

export type FemaleBodyType =
  | 'hourglass'
  | 'pear'
  | 'apple'
  | 'rectangle'
  | 'inverted_triangle'

export type BodyTypeId = MaleBodyType | FemaleBodyType

export type Season = 'summer' | 'winter'

export type OccasionId =
  | 'casual'
  | 'formal'
  | 'party'
  | 'wedding'
  | 'active'
  | 'travel'

export type SkinToneResult = {
  category: 'fair' | 'medium' | 'tan' | 'deep'
  undertone: 'warm' | 'cool' | 'neutral'
}

export type ColorSwatch = {
  hex: string
  label: string
}

export type RecommendationPayload = {
  skinTone: SkinToneResult
  gender: Gender
  bodyType: BodyTypeId
  heightCm: number
  weightKg: number
  season: Season
  occasion: OccasionId
}

export type OutfitRatingResult = {
  score: number
  colorFeedback: string
  fitFeedback: string
  stylingAdvice: string
  improvements: string[]
}
