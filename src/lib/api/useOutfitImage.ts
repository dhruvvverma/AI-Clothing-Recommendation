import { useCallback, useState } from 'react'
import { apiFetch } from './client'
import type { Gender, BodyTypeId, Season, OccasionId } from '../types'
import { mockGenerateOutfitImage } from './mock'

const USE_MOCK = import.meta.env.VITE_USE_AI_MOCK !== 'false'

type GenParams = {
  gender: Gender
  bodyType: BodyTypeId
  season: Season
  occasion: OccasionId
  variation: number
}

export function useOutfitImage() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const generate = useCallback(async (params: GenParams) => {
    setLoading(true)
    setError(null)
    try {
      if (USE_MOCK) {
        return await mockGenerateOutfitImage(params)
      }
      const res = await apiFetch<{ url: string }>('/v1/outfit-image', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(params),
      })
      return res.url
    } catch (e) {
      const msg = e instanceof Error ? e.message : 'Image generation failed'
      setError(msg)
      throw e
    } finally {
      setLoading(false)
    }
  }, [])

  return { generate, loading, error }
}
