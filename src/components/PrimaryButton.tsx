import type { ReactNode } from 'react'
import { motion } from 'framer-motion'

type Props = {
  children: ReactNode
  variant?: 'primary' | 'ghost' | 'outline'
  className?: string
  disabled?: boolean
  type?: 'button' | 'submit' | 'reset'
  onClick?: () => void
}

export function PrimaryButton({
  children,
  variant = 'primary',
  className = '',
  disabled,
  type = 'button',
  onClick,
}: Props) {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-full px-8 py-3.5 text-[15px] font-medium tracking-tight transition-shadow focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5b8def]/60 disabled:pointer-events-none disabled:opacity-45'
  const styles =
    variant === 'primary'
      ? 'bg-[#5b8def] text-white shadow-[0_0_40px_-8px_rgba(91,141,239,0.55)] hover:shadow-[0_0_48px_-6px_rgba(91,141,239,0.7)]'
      : variant === 'outline'
        ? 'border border-white/15 bg-white/[0.03] text-[#f5f5f7] hover:bg-white/[0.07]'
        : 'bg-transparent text-[#f5f5f7] hover:bg-white/[0.06]'

  return (
    <motion.button
      type={type}
      whileTap={{ scale: 0.98 }}
      whileHover={{ scale: disabled ? 1 : 1.02 }}
      className={`${base} ${styles} ${className}`}
      disabled={disabled}
      onClick={onClick}
    >
      {children}
    </motion.button>
  )
}
