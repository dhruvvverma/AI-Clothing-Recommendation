import type { LucideIcon } from 'lucide-react'
import {
  Square,
  TrendingUp,
  Triangle,
  Circle,
  Hourglass,
  Diamond,
  Apple,
  FlipVertical,
} from 'lucide-react'
import type { BodyTypeId, Gender } from '../lib/types'

export type BodyOption = {
  id: BodyTypeId
  label: string
  description: string
  Icon: LucideIcon
}

export const MALE_BODIES: BodyOption[] = [
  {
    id: 'rectangle',
    label: 'Rectangle',
    description: 'Shoulders \u2248 waist \u2248 hips',
    Icon: Square,
  },
  {
    id: 'inverted_triangle',
    label: 'Inverted Triangle',
    description: 'Broad shoulders, narrow waist',
    Icon: TrendingUp,
  },
  {
    id: 'triangle',
    label: 'Triangle / Pear',
    description: 'Narrow shoulders, wider hips',
    Icon: Triangle,
  },
  {
    id: 'oval',
    label: 'Oval',
    description: 'Fuller midsection',
    Icon: Circle,
  },
]

export const FEMALE_BODIES: BodyOption[] = [
  {
    id: 'hourglass',
    label: 'Hourglass',
    description: 'Balanced shoulders and hips, defined waist',
    Icon: Hourglass,
  },
  {
    id: 'pear',
    label: 'Pear',
    description: 'Hips wider than shoulders',
    Icon: Diamond,
  },
  {
    id: 'apple',
    label: 'Apple',
    description: 'Fuller midsection, great legs',
    Icon: Apple,
  },
  {
    id: 'rectangle',
    label: 'Rectangle',
    description: 'Shoulders, waist, and hips aligned',
    Icon: Square,
  },
  {
    id: 'inverted_triangle',
    label: 'Inverted Triangle',
    description: 'Broader shoulders, narrower hips',
    Icon: FlipVertical,
  },
]

export function bodiesForGender(g: Gender): BodyOption[] {
  return g === 'male' ? MALE_BODIES : FEMALE_BODIES
}
