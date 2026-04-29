import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Sun, Snowflake } from 'lucide-react'
import { GlassPanel } from '../../components/GlassPanel'
import { useAppStore } from '../../store/useAppStore'
import type { Season } from '../../lib/types'

export function SeasonsPage() {
  const nav = useNavigate()
  const setRecommend = useAppStore((s) => s.setRecommend)
  const skinTone = useAppStore((s) => s.recommend.skinTone)

  useEffect(() => {
    if (!skinTone) nav('/recommend', { replace: true })
  }, [skinTone, nav])

  if (!skinTone) return null

  const pick = (season: Season) => {
    const { outfitGenKey } = useAppStore.getState().recommend
    setRecommend({
      season,
      outfitImageUrl: null,
      outfitGenKey: outfitGenKey + 1,
    })
    nav('/recommend/occasions')
  }

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col items-center">
      <h1 className="text-center text-3xl font-semibold tracking-tight sm:text-4xl">
        Select Season
      </h1>
      <p className="mt-3 max-w-md text-center text-[15px] text-[#8e8e93]">
        Season shifts fabric weight and palette — pick where you are dressing
        for.
      </p>

      <div className="mt-14 grid w-full max-w-xl gap-6 sm:grid-cols-2">
        <motion.button
          type="button"
          whileHover={{ scale: 1.03, y: -4 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => pick('summer')}
          className="group text-left outline-none"
        >
          <GlassPanel className="relative h-full overflow-hidden p-10 transition-shadow duration-300 group-hover:shadow-[0_0_50px_-12px_rgba(251,191,36,0.35)]">
            <div className="pointer-events-none absolute -right-8 top-0 h-36 w-36 rounded-full bg-amber-400/25 blur-3xl" />
            <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-400/20 text-amber-200 ring-1 ring-amber-400/30">
              <Sun className="h-7 w-7" strokeWidth={1.5} />
            </div>
            <h2 className="relative mt-8 text-2xl font-semibold">Summer</h2>
            <p className="relative mt-2 text-sm text-[#8e8e93]">
              Breathable layers, lighter tones, sun-ready contrast.
            </p>
          </GlassPanel>
        </motion.button>

        <motion.button
          type="button"
          whileHover={{ scale: 1.03, y: -4 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => pick('winter')}
          className="group text-left outline-none"
        >
          <GlassPanel className="relative h-full overflow-hidden p-10 transition-shadow duration-300 group-hover:shadow-[0_0_50px_-12px_rgba(96,165,250,0.35)]">
            <div className="pointer-events-none absolute -right-8 top-0 h-36 w-36 rounded-full bg-sky-400/20 blur-3xl" />
            <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-sky-400/15 text-sky-200 ring-1 ring-sky-400/25">
              <Snowflake className="h-7 w-7" strokeWidth={1.5} />
            </div>
            <h2 className="relative mt-8 text-2xl font-semibold">Winter</h2>
            <p className="relative mt-2 text-sm text-[#8e8e93]">
              Structure, depth, and rich cool neutrals.
            </p>
          </GlassPanel>
        </motion.button>
      </div>
    </div>
  )
}
