import type { ReactNode } from 'react'

type Props = {
  children: ReactNode
  className?: string
  as?: 'div' | 'section' | 'article'
}

export function GlassPanel({ children, className = '', as: Tag = 'div' }: Props) {
  return (
    <Tag
      className={`rounded-3xl border border-white/[0.08] bg-white/[0.04] shadow-[0_8px_32px_rgba(0,0,0,0.35)] backdrop-blur-2xl ${className}`}
    >
      {children}
    </Tag>
  )
}
