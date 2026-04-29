import { motion } from 'framer-motion'

const STEPS = ['Profile', 'Season', 'Occasion', 'Results'] as const

type Props = {
  current: 0 | 1 | 2 | 3
}

export function StepProgress({ current }: Props) {
  return (
    <div className="flex w-full max-w-md items-center justify-center gap-2 px-4">
      {STEPS.map((label, i) => {
        const done = i < current
        const active = i === current
        return (
          <div key={label} className="flex flex-1 flex-col items-center gap-2">
            <div className="flex w-full items-center">
              {i > 0 ? (
                <div
                  className={`h-px flex-1 ${done || active ? 'bg-[#5b8def]/50' : 'bg-white/10'}`}
                />
              ) : (
                <div className="flex-1" />
              )}
              <motion.div
                initial={false}
                animate={{
                  scale: active ? 1.05 : 1,
                  backgroundColor: active
                    ? 'rgba(91,141,239,0.35)'
                    : done
                      ? 'rgba(91,141,239,0.2)'
                      : 'rgba(255,255,255,0.08)',
                }}
                className="mx-1 flex h-8 w-8 items-center justify-center rounded-full border border-white/10 text-xs font-semibold text-[#f5f5f7]"
              >
                {i + 1}
              </motion.div>
              {i < STEPS.length - 1 ? (
                <div
                  className={`h-px flex-1 ${done ? 'bg-[#5b8def]/50' : 'bg-white/10'}`}
                />
              ) : (
                <div className="flex-1" />
              )}
            </div>
            <span
              className={`hidden text-[10px] font-medium uppercase tracking-wider sm:block ${active ? 'text-[#5b8def]' : 'text-[#8e8e93]'}`}
            >
              {label}
            </span>
          </div>
        )
      })}
    </div>
  )
}
