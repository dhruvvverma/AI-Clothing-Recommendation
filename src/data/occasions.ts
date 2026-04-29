import type { LucideIcon } from 'lucide-react'
import {
  Coffee,
  Briefcase,
  PartyPopper,
  Heart,
  Dumbbell,
  Plane,
} from 'lucide-react'
import type { OccasionId } from '../lib/types'

export type OccasionOption = {
  id: OccasionId
  label: string
  description: string
  Icon: LucideIcon
}

export const OCCASIONS: OccasionOption[] = [
  {
    id: 'casual',
    label: 'Casual / Daily Wear',
    description: 'Effortless everyday polish',
    Icon: Coffee,
  },
  {
    id: 'formal',
    label: 'Formal / Office',
    description: 'Sharp, credible presence',
    Icon: Briefcase,
  },
  {
    id: 'party',
    label: 'Party / Night Out',
    description: 'Statement without noise',
    Icon: PartyPopper,
  },
  {
    id: 'wedding',
    label: 'Wedding / Traditional',
    description: 'Ceremony-ready refinement',
    Icon: Heart,
  },
  {
    id: 'active',
    label: 'Active / Gym',
    description: 'Performance and clean lines',
    Icon: Dumbbell,
  },
  {
    id: 'travel',
    label: 'Travel / Vacation',
    description: 'Packable, versatile layers',
    Icon: Plane,
  },
]
