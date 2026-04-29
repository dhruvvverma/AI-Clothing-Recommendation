import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Shirt, Star } from 'lucide-react'
import { GlassPanel } from '../components/GlassPanel'

export function LandingPage() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center px-2 py-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="mb-4 text-center"
      >
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.35em] text-[#5b8def]">
          AI Clothing Recommendation & Outfit Rating
        </p>
        <h1 className="text-balance text-4xl font-semibold tracking-tight text-[#f5f5f7] sm:text-5xl">
          Choose Your Experience
        </h1>
        <p className="mx-auto mt-4 max-w-lg text-pretty text-[15px] leading-relaxed text-[#8e8e93]">
          A guided, premium flow — personalized palettes, occasion-aware styling,
          and intelligent outfit feedback.
        </p>
      </motion.div>

      <div className="mt-10 grid w-full max-w-3xl gap-6 sm:grid-cols-2">
        <Link to="/recommend" className="group block outline-none">
          <motion.div
            whileHover={{ scale: 1.02, y: -4 }}
            transition={{ type: 'spring', stiffness: 400, damping: 25 }}
          >
            <GlassPanel className="relative overflow-hidden p-8 text-left transition-shadow duration-300 group-hover:shadow-[0_0_60px_-12px_rgba(91,141,239,0.45)]">
              <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[#5b8def]/20 blur-3xl" />
              <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#5b8def]/40 to-white/5 ring-1 ring-white/10">
                <Shirt className="h-7 w-7 text-[#5b8def]" strokeWidth={1.5} />
              </div>
              <h2 className="relative mt-6 text-xl font-semibold tracking-tight">
                AI Clothing Recommendation
              </h2>
              <p className="relative mt-2 text-sm leading-relaxed text-[#8e8e93]">
                Upload your photo, define your profile, and receive tailored
                colors plus a visual outfit concept for any season or occasion.
              </p>
              <span className="relative mt-6 inline-flex text-sm font-medium text-[#5b8def]">
                Begin styling →
              </span>
            </GlassPanel>
          </motion.div>
        </Link>

        <Link to="/rate" className="group block outline-none">
          <motion.div
            whileHover={{ scale: 1.02, y: -4 }}
            transition={{ type: 'spring', stiffness: 400, damping: 25 }}
          >
            <GlassPanel className="relative overflow-hidden p-8 text-left transition-shadow duration-300 group-hover:shadow-[0_0_60px_-12px_rgba(167,139,250,0.35)]">
              <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-violet-500/15 blur-3xl" />
              <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500/30 to-white/5 ring-1 ring-white/10">
                <Star className="h-7 w-7 text-violet-300" strokeWidth={1.5} />
              </div>
              <h2 className="relative mt-6 text-xl font-semibold tracking-tight">
                Rate My Outfit
              </h2>
              <p className="relative mt-2 text-sm leading-relaxed text-[#8e8e93]">
                Get a scored review with color, fit, and styling notes — plus
                quick wins to elevate your look.
              </p>
              <span className="relative mt-6 inline-flex text-sm font-medium text-violet-300">
                Score my look →
              </span>
            </GlassPanel>
          </motion.div>
        </Link>
      </div>
    </div>
  )
}
