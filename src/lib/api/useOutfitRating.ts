import { useCallback, useState } from 'react'
import { apiFetch } from './client'
import type { OutfitRatingResult } from '../types'
import { mockRateOutfit } from './mock'

const USE_MOCK = import.meta.env.VITE_USE_AI_MOCK !== 'false'

export function useOutfitRating() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const rate = useCallback(async (file: File | null) => {
    setLoading(true)
    setError(null)
    try {
      if (USE_MOCK) {
        return await mockRateOutfit(file)
      }
      const form = new FormData()
      if (file) form.append('image', file)
      return await apiFetch<OutfitRatingResult>('/v1/outfit-rating', {
        method: 'POST',
        body: form,
      })
    } catch (e) {
      const msg = e instanceof Error ? e.message : 'Outfit rating failed'
      setError(msg)
      throw e
    } finally {
      setLoading(false)
    }
  }, [])

  return { rate, loading, error }
}
