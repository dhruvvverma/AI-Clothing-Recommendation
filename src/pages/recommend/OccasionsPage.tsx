import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { GlassPanel } from '../../components/GlassPanel'
import { useAppStore } from '../../store/useAppStore'
import { OCCASIONS } from '../../data/occasions'
import type { OccasionId } from '../../lib/types'

export function OccasionsPage() {
  const nav = useNavigate()
  const setRecommend = useAppStore((s) => s.setRecommend)
  const season = useAppStore((s) => s.recommend.season)
  const skinTone = useAppStore((s) => s.recommend.skinTone)

  useEffect(() => {
    if (!skinTone) nav('/recommend', { replace: true })
    else if (!season) nav('/recommend/seasons', { replace: true })
  }, [skinTone, season, nav])

  if (!skinTone || !season) return null

  const pick = (occasion: OccasionId) => {
    const { outfitGenKey } = useAppStore.getState().recommend
    setRecommend({
      occasion,
      outfitImageUrl: null,
      outfitGenKey: outfitGenKey + 1,
    })
    nav('/recommend/result')
  }

  return (
    <div className="mx-auto flex w-full max-w-4xl flex-1 flex-col">
      <h1 className="text-center text-3xl font-semibold tracking-tight sm:text-4xl">
        Select Occasion
      </h1>
      <p className="mx-auto mt-3 max-w-lg text-center text-[15px] text-[#8e8e93]">
        Each context tunes silhouette, formality, and accent strength.
      </p>

      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {OCCASIONS.map(({ id, label, description, Icon }) => (
          <motion.button
            key={id}
            type="button"
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => pick(id)}
            className="text-left outline-none"
          >
            <GlassPanel className="h-full p-6 transition-shadow hover:shadow-[0_0_40px_-16px_rgba(91,141,239,0.35)]">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#5b8def]/15 text-[#5b8def]">
                <Icon className="h-5 w-5" strokeWidth={1.5} />
              </span>
              <h2 className="mt-4 text-base font-semibold leading-snug text-[#f5f5f7]">
                {label}
              </h2>
              <p className="mt-1 text-xs text-[#8e8e93]">{description}</p>
            </GlassPanel>
          </motion.button>
        ))}
      </div>
    </div>
  )
}
