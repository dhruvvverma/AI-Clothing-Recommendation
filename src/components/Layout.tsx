import { Link, Outlet, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import { StepProgress } from './StepProgress'

const recommendPaths = [
  '/recommend',
  '/recommend/seasons',
  '/recommend/occasions',
  '/recommend/result',
]

function stepFromPath(path: string): 0 | 1 | 2 | 3 {
  if (path === '/recommend') return 0
  if (path === '/recommend/seasons') return 1
  if (path === '/recommend/occasions') return 2
  return 3
}

export function Layout() {
  const loc = useLocation()
  const showProgress = recommendPaths.includes(loc.pathname)
  const step = stepFromPath(loc.pathname)

  return (
    <div className="relative min-h-dvh overflow-x-hidden bg-[#0a0a0c] text-[#f5f5f7]">
      <div
        className="pointer-events-none fixed inset-0 opacity-40"
        style={{
          background:
            'radial-gradient(ellipse 80% 50% at 50% -20%, rgba(91,141,239,0.25), transparent), radial-gradient(ellipse 60% 40% at 100% 0%, rgba(139,92,246,0.12), transparent)',
        }}
      />
      <div className="pointer-events-none fixed inset-0 bg-[url('data:image/svg+xml,%3Csvg viewBox=%220 0 256 256%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22n%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.8%22 numOctaves=%224%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23n)%22 opacity=%220.03%22/%3E%3C/svg%3E')]" />

      <header className="relative z-10 border-b border-white/[0.06] bg-[#0a0a0c]/70 backdrop-blur-xl">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4">
          <Link
            to="/"
            className="flex items-center gap-2 text-[15px] font-semibold tracking-tight text-[#f5f5f7] transition-opacity hover:opacity-80"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#5b8def]/30 to-white/5 ring-1 ring-white/10">
              <Sparkles className="h-4 w-4 text-[#5b8def]" />
            </span>
            <span className="hidden sm:inline">AI Stylist</span>
          </Link>
          {showProgress ? (
            <div className="flex-1 px-4">
              <StepProgress current={step} />
            </div>
          ) : (
            <span className="text-xs font-medium uppercase tracking-[0.2em] text-[#8e8e93]">
              Premium
            </span>
          )}
        </div>
      </header>

      <main className="relative z-10 mx-auto flex max-w-5xl flex-1 flex-col px-5 py-10 pb-16">
        <AnimatePresence mode="wait">
          <motion.div
            key={loc.pathname}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-1 flex-col"
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  )
}
