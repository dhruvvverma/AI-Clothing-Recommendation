import { useCallback, useState } from 'react'
import { apiFetch } from './client'
import type { SkinToneResult } from '../types'
import { mockDetectSkinTone } from './mock'

const USE_MOCK = import.meta.env.VITE_USE_AI_MOCK !== 'false'

export function useSkinTone() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const detect = useCallback(async (file: File | null) => {
    setLoading(true)
    setError(null)
    try {
      if (USE_MOCK) {
        return await mockDetectSkinTone(file)
      }
      const form = new FormData()
      if (file) form.append('image', file)
      return await apiFetch<SkinToneResult>('/v1/skin-tone', {
        method: 'POST',
        body: form,
      })
    } catch (e) {
      const msg = e instanceof Error ? e.message : 'Skin tone detection failed'
      setError(msg)
      throw e
    } finally {
      setLoading(false)
    }
  }, [])

  return { detect, loading, error }
}

export function getRecommendedColors(skinTone: SkinToneResult) {
  const undertone = skinTone.undertone

  const baseColors = {
    warm: [
      { label: "Olive Green", hex: "#556B2F" },
      { label: "Mustard Yellow", hex: "#D4A017" },
      { label: "Rust Orange", hex: "#B7410E" },
      { label: "Coral", hex: "#FF7F50" },
      { label: "Cream", hex: "#FFFDD0" },
    ],
    cool: [
      { label: "Royal Blue", hex: "#4169E1" },
      { label: "Emerald Green", hex: "#50C878" },
      { label: "Lavender", hex: "#E6E6FA" },
      { label: "Burgundy", hex: "#800020" },
      { label: "Charcoal", hex: "#36454F" },
    ],
    neutral: [
      { label: "Teal", hex: "#008080" },
      { label: "Dusty Rose", hex: "#DCAE96" },
      { label: "Soft Blue", hex: "#6CA0DC" },
      { label: "Mauve", hex: "#E0B0FF" },
      { label: "Off White", hex: "#FAF9F6" },
    ],
  }

  // fallback
  if (!undertone) return baseColors.neutral

  return baseColors[undertone] || baseColors.neutral
}