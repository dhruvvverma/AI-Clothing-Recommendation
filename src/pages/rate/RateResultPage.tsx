import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { GlassPanel } from '../../components/GlassPanel'
import { PrimaryButton } from '../../components/PrimaryButton'
import { useAppStore } from '../../store/useAppStore'
import { Sparkles, Palette, Ruler, Lightbulb } from 'lucide-react'
import { analyzeOutfit } from '../../lib/outfitAnalysis'

export function RateResultPage() {
  const nav = useNavigate()
  const rate = useAppStore((s) => s.rate)
  const setRate = useAppStore((s) => s.setRate)
  const resetRate = useAppStore((s) => s.resetRate)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [showDemoToast, setShowDemoToast] = useState(false)

  useEffect(() => {
    if (!rate.outfitFile) {
      nav('/rate', { replace: true })
      return
    }
    if (rate.ratingResult) return
    const outfitFile = rate.outfitFile

    let cancelled = false
    setLoading(true)
    setError(null)
    void (async () => {
      try {
        const result = await analyzeOutfit(outfitFile)
        if (cancelled) return
        setRate({ ratingResult: result })
        if (result.usedFallback) {
          setShowDemoToast(true)
          window.setTimeout(() => setShowDemoToast(false), 3000)
        }
      } catch {
        if (cancelled) return
        setError('Could not analyze your outfit. Please try again.')
      } finally {
        if (!cancelled) setLoading(false)
      }
    })()

    return () => {
      cancelled = true
    }
  }, [nav, rate.outfitFile, rate.ratingResult, setRate])

  if (!rate.outfitFile) return null
  if (loading) {
    return (
      <div className="relative mx-auto flex w-full max-w-3xl flex-1 flex-col items-center justify-center gap-4 pb-8">
        <div className="h-12 w-12 animate-spin rounded-full border-2 border-violet-400/30 border-t-violet-400" />
        <p className="text-sm font-medium text-[#8e8e93]">Analyzing your outfit...</p>
      </div>
    )
  }
  if (error) {
    return (
      <div className="relative mx-auto flex w-full max-w-3xl flex-1 flex-col items-center justify-center gap-6 pb-8">
        <p className="text-sm text-red-400/90">{error}</p>
        <PrimaryButton type="button" variant="outline" onClick={() => nav('/rate')}>
          Try again
        </PrimaryButton>
      </div>
    )
  }
  if (!rate.ratingResult) return null

  const { score, colorFeedback, fitFeedback, stylingAdvice, improvements } =
    rate.ratingResult

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-10 pb-8">
      {showDemoToast ? (
        <div className="fixed right-5 top-20 z-50 rounded-xl border border-amber-300/30 bg-amber-200/15 px-4 py-2 text-sm text-amber-100 backdrop-blur-md">
          Using demo output (AI unavailable)
        </div>
      ) : null}
      {rate.outfitPreview ? (
        <motion.img
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          src={rate.outfitPreview}
          alt="Your outfit"
          className="mx-auto max-h-64 rounded-2xl object-contain ring-1 ring-white/10"
        />
      ) : null}

      <GlassPanel className="relative overflow-hidden p-10 text-center">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-violet-500/10 via-transparent to-[#5b8def]/10" />
        <p className="relative text-xs font-semibold uppercase tracking-[0.25em] text-[#8e8e93]">
          Outfit rating
        </p>
        <motion.div
          initial={{ scale: 0.92, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 20 }}
          className="relative mt-6 flex items-baseline justify-center gap-1"
        >
          <span className="text-6xl font-semibold tracking-tight text-[#f5f5f7] sm:text-7xl">
            {score.toFixed(1)}
          </span>
          <span className="text-xl font-medium text-[#8e8e93]">/ 10</span>
        </motion.div>
        <p className="relative mt-4 text-sm text-[#8e8e93]">
          Dynamic AI score generated from your uploaded image.
        </p>
      </GlassPanel>

      <GlassPanel className="p-8 sm:p-10">
        <h2 className="mb-6 flex items-center gap-2 text-lg font-semibold">
          <Sparkles className="h-5 w-5 text-violet-300" />
          AI feedback
        </h2>
        <div className="space-y-6 text-left">
          <div className="flex gap-4 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-4">
            <Palette className="mt-0.5 h-5 w-5 shrink-0 text-[#5b8def]" />
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#8e8e93]">
                Color
              </p>
              <p className="mt-1 text-sm leading-relaxed text-[#e8e8ed]">
                {colorFeedback}
              </p>
            </div>
          </div>
          <div className="flex gap-4 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-4">
            <Ruler className="mt-0.5 h-5 w-5 shrink-0 text-[#5b8def]" />
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#8e8e93]">
                Fit
              </p>
              <p className="mt-1 text-sm leading-relaxed text-[#e8e8ed]">
                {fitFeedback}
              </p>
            </div>
          </div>
          <div className="flex gap-4 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-4">
            <Lightbulb className="mt-0.5 h-5 w-5 shrink-0 text-amber-200/90" />
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#8e8e93]">
                Styling
              </p>
              <p className="mt-1 text-sm leading-relaxed text-[#e8e8ed]">
                {stylingAdvice}
              </p>
            </div>
          </div>
        </div>
      </GlassPanel>

      <GlassPanel className="p-8 sm:p-10">
        <h2 className="mb-4 text-lg font-semibold">Optional improvements</h2>
        <ul className="space-y-3 text-left">
          {improvements.map((item, i) => (
            <motion.li
              key={i}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.06 }}
              className="flex gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] px-4 py-3 text-sm text-[#c7c7cc]"
            >
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-violet-500/20 text-xs font-semibold text-violet-200">
                {i + 1}
              </span>
              {item}
            </motion.li>
          ))}
        </ul>
      </GlassPanel>

      <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
        <PrimaryButton
          type="button"
          variant="outline"
          onClick={() => {
            if (rate.outfitPreview) URL.revokeObjectURL(rate.outfitPreview)
            resetRate()
            nav('/rate')
          }}
        >
          Rate another outfit
        </PrimaryButton>
        <PrimaryButton type="button" onClick={() => nav('/recommend')}>
          Get recommendations
        </PrimaryButton>
      </div>
    </div>
  )
}
