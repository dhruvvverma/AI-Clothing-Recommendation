import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { GlassPanel } from '../../components/GlassPanel'
import { ImageUpload } from '../../components/ImageUpload'
import { PrimaryButton } from '../../components/PrimaryButton'
import { useOutfitRating } from '../../lib/api/useOutfitRating'
import { useAppStore } from '../../store/useAppStore'

export function RateInputPage() {
  const nav = useNavigate()
  const rate = useAppStore((s) => s.rate)
  const setRate = useAppStore((s) => s.setRate)
  const { rate: runRate, loading } = useOutfitRating()
  const [error, setError] = useState<string | null>(null)

  const setFile = (file: File | null) => {
    if (rate.outfitPreview) URL.revokeObjectURL(rate.outfitPreview)
    const preview = file ? URL.createObjectURL(file) : null
    setRate({ outfitFile: file, outfitPreview: preview, ratingResult: null })
  }

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    if (!rate.outfitFile) {
      setError('Please upload a full-body photo.')
      return
    }
    try {
      const result = await runRate(rate.outfitFile)
      setRate({ ratingResult: result })
      nav('/rate/result')
    } catch {
      setError('Could not rate this image. Try again.')
    }
  }

  return (
    <div className="relative mx-auto flex w-full max-w-xl flex-1 flex-col">
      {loading ? (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0a0a0c]/85 backdrop-blur-md">
          <div className="h-12 w-12 animate-spin rounded-full border-2 border-violet-400/30 border-t-violet-400" />
          <p className="mt-6 text-sm font-medium text-[#8e8e93]">
            Scoring your outfit…
          </p>
        </div>
      ) : null}

      <h1 className="text-center text-3xl font-semibold tracking-tight sm:text-4xl">
        Rate My Outfit
      </h1>
      <p className="mx-auto mt-3 max-w-md text-center text-[15px] text-[#8e8e93]">
        Full-body framing works best — we review color harmony, fit, and
        styling balance.
      </p>

      <form onSubmit={onSubmit} className="mt-12 flex flex-col gap-8">
        <GlassPanel className="p-8 sm:p-10">
          <ImageUpload
            label="Upload full body image"
            preview={rate.outfitPreview}
            onFile={setFile}
          />
        </GlassPanel>
        {error ? (
          <p className="text-center text-sm text-red-400/90">{error}</p>
        ) : null}
        <div className="flex justify-center">
          <PrimaryButton type="submit" disabled={loading}>
            Submit
          </PrimaryButton>
        </div>
      </form>
    </div>
  )
}
