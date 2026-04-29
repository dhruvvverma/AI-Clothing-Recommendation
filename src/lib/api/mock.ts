import type {
  BodyTypeId,
  ColorSwatch,
  Gender,
  OccasionId,
  OutfitRatingResult,
  Season,
  SkinToneResult,
} from '../types'

const delay = (ms: number) => new Promise((r) => setTimeout(r, ms))

function hashSeed(s: string): number {
  let h = 0
  for (let i = 0; i < s.length; i++) h = (h << 5) - h + s.charCodeAt(i)
  return Math.abs(h)
}

export async function mockDetectSkinTone(_file: File | null): Promise<SkinToneResult> {
  await delay(900 + Math.random() * 400)
  const cats: SkinToneResult['category'][] = ['fair', 'medium', 'tan', 'deep']
  const undertones: SkinToneResult['undertone'][] = ['warm', 'cool', 'neutral']
  const seed = _file?.name ?? 'default'
  const h = hashSeed(seed)
  return {
    category: cats[h % cats.length],
    undertone: undertones[(h >> 2) % undertones.length],
  }
}

/** Palettes keyed by skin category + body type (shared where overlap). */
const PALETTE: Record<
  SkinToneResult['category'],
  Partial<Record<BodyTypeId, ColorSwatch[]>>
> = {
  fair: {
    rectangle: [
      { hex: '#2C3E50', label: 'Charcoal Black' },
      { hex: '#5D6D7E', label: 'Slate Gray' },
      { hex: '#1E5631', label: 'Forest Green' },
      { hex: '#6B4226', label: 'Chocolate Brown' },
      { hex: '#1A5276', label: 'Deep Navy' },
    ],
    inverted_triangle: [
      { hex: '#1C2833', label: 'Ink Black' },
      { hex: '#566573', label: 'Steel Gray' },
      { hex: '#145A32', label: 'Pine Green' },
      { hex: '#78281F', label: 'Burgundy' },
    ],
    triangle: [
      { hex: '#34495E', label: 'Storm Gray' },
      { hex: '#1E8449', label: 'Emerald' },
      { hex: '#7D6608', label: 'Olive Gold' },
      { hex: '#1B4F72', label: 'Midnight Blue' },
    ],
    oval: [
      { hex: '#424949', label: 'Graphite' },
      { hex: '#186A3B', label: 'Hunter Green' },
      { hex: '#6E2C00', label: 'Rust' },
      { hex: '#154360', label: 'Prussian Blue' },
    ],
    hourglass: [
      { hex: '#283747', label: 'Carbon' },
      { hex: '#117A65', label: 'Teal Deep' },
      { hex: '#6C3483', label: 'Plum' },
      { hex: '#B7950B', label: 'Antique Gold' },
    ],
    pear: [
      { hex: '#2E4053', label: 'Blue Gray' },
      { hex: '#0E6655', label: 'Pine Teal' },
      { hex: '#884EA0', label: 'Amethyst' },
      { hex: '#9C640C', label: 'Bronze' },
    ],
    apple: [
      { hex: '#212F3D', label: 'Obsidian Blue' },
      { hex: '#148F77', label: 'Sea Green' },
      { hex: '#7D3C98', label: 'Royal Purple' },
      { hex: '#CA6F1E', label: 'Burnt Orange' },
    ],
  },
  medium: {
    rectangle: [
      { hex: '#4A235A', label: 'Eggplant' },
      { hex: '#1E8449', label: 'Jade' },
      { hex: '#B9770E', label: 'Amber' },
      { hex: '#1F618D', label: 'Sapphire' },
      { hex: '#5D4037', label: 'Coffee' },
    ],
    inverted_triangle: [
      { hex: '#512E5F', label: 'Deep Violet' },
      { hex: '#148A6B', label: 'Malachite' },
      { hex: '#AF601A', label: 'Copper' },
      { hex: '#2874A6', label: 'Azure' },
    ],
    triangle: [
      { hex: '#6C3483', label: 'Grape' },
      { hex: '#239B56', label: 'Leaf Green' },
      { hex: '#D68910', label: 'Honey' },
      { hex: '#2E86C1', label: 'Cerulean' },
    ],
    oval: [
      { hex: '#5B2C6F', label: 'Royal Plum' },
      { hex: '#1E8449', label: 'Emerald Deep' },
      { hex: '#CA6F1E', label: 'Terra Cotta' },
      { hex: '#21618C', label: 'Denim Blue' },
    ],
    hourglass: [
      { hex: '#7D3C98', label: 'Orchid' },
      { hex: '#17A589', label: 'Turquoise' },
      { hex: '#D4AC0D', label: 'Sunflower' },
      { hex: '#2E86AB', label: 'Steel Blue' },
    ],
    pear: [
      { hex: '#884EA0', label: 'Lilac Deep' },
      { hex: '#138D75', label: 'Pine Teal' },
      { hex: '#F39C12', label: 'Marigold' },
      { hex: '#5499C7', label: 'Sky Navy' },
    ],
    apple: [
      { hex: '#633974', label: 'Mulberry' },
      { hex: '#148F77', label: 'Moss Teal' },
      { hex: '#E67E22', label: 'Pumpkin' },
      { hex: '#3498DB', label: 'Bright Blue' },
    ],
  },
  tan: {
    rectangle: [
      { hex: '#6E2C00', label: 'Mahogany' },
      { hex: '#1B4F72', label: 'Indigo' },
      { hex: '#0B5345', label: 'Pine' },
      { hex: '#7D6608', label: 'Olive Green' },
      { hex: '#4A235A', label: 'Plum' },
    ],
    inverted_triangle: [
      { hex: '#78281F', label: 'Oxblood' },
      { hex: '#154360', label: 'Navy Ink' },
      { hex: '#0E6251', label: 'Evergreen' },
      { hex: '#9A7D0A', label: 'Golden Olive' },
    ],
    triangle: [
      { hex: '#935116', label: 'Caramel' },
      { hex: '#1A5276', label: 'Deep Sea' },
      { hex: '#117864', label: 'Teal Forest' },
      { hex: '#6E7505', label: 'Moss' },
    ],
    oval: [
      { hex: '#7E5109', label: 'Bronze Brown' },
      { hex: '#1F618D', label: 'Marine' },
      { hex: '#0B5345', label: 'Hunter' },
      { hex: '#7D6608', label: 'Olive' },
    ],
    hourglass: [
      { hex: '#A04000', label: 'Burnt Sienna' },
      { hex: '#2874A6', label: 'Cobalt' },
      { hex: '#148F77', label: 'Jade Sea' },
      { hex: '#B7950B', label: 'Old Gold' },
    ],
    pear: [
      { hex: '#AF601A', label: 'Rust Orange' },
      { hex: '#2E86C1', label: 'Lake Blue' },
      { hex: '#17A589', label: 'Sea Glass' },
      { hex: '#9C640C', label: 'Amber Brown' },
    ],
    apple: [
      { hex: '#CA6F1E', label: 'Clay' },
      { hex: '#3498DB', label: 'Sky Blue' },
      { hex: '#1ABC9C', label: 'Mint Teal' },
      { hex: '#D68910', label: 'Honey Gold' },
    ],
  },
  deep: {
    rectangle: [
      { hex: '#F4D03F', label: 'Canary Gold' },
      { hex: '#E8DAEF', label: 'Soft Lavender' },
      { hex: '#A9DFBF', label: 'Mint Mist' },
      { hex: '#85C1E9', label: 'Ice Blue' },
      { hex: '#FAD7A0', label: 'Peach Cream' },
    ],
    inverted_triangle: [
      { hex: '#F7DC6F', label: 'Butter Gold' },
      { hex: '#D7BDE2', label: 'Lilac Mist' },
      { hex: '#A3E4D7', label: 'Seafoam' },
      { hex: '#AED6F1', label: 'Powder Blue' },
    ],
    triangle: [
      { hex: '#F8C471', label: 'Honey Glow' },
      { hex: '#E8DAEF', label: 'Lavender' },
      { hex: '#ABEBC6', label: 'Spring Green' },
      { hex: '#AEDFF7', label: 'Glacier' },
    ],
    oval: [
      { hex: '#F5B041', label: 'Marigold' },
      { hex: '#D2B4DE', label: 'Soft Violet' },
      { hex: '#A9DFBF', label: 'Sage Mint' },
      { hex: '#A9CCE3', label: 'Periwinkle' },
    ],
    hourglass: [
      { hex: '#F4D03F', label: 'Gold Leaf' },
      { hex: '#EBDEF0', label: 'Orchid Mist' },
      { hex: '#82E0AA', label: 'Jade Light' },
      { hex: '#AED6F1', label: 'Cloud Blue' },
    ],
    pear: [
      { hex: '#F9E79F', label: 'Vanilla Sun' },
      { hex: '#E8DAEF', label: 'Pastel Plum' },
      { hex: '#A3E4D7', label: 'Aqua Mint' },
      { hex: '#D6EAF8', label: 'Frost Blue' },
    ],
    apple: [
      { hex: '#FCF3CF', label: 'Cream Gold' },
      { hex: '#E8DAEF', label: 'Lilac' },
      { hex: '#D5F5E3', label: 'Pale Jade' },
      { hex: '#D4E6F1', label: 'Mist Blue' },
    ],
  },
}

const FALLBACK: ColorSwatch[] = [
  { hex: '#5b8def', label: 'Accent Blue' },
  { hex: '#94a3b8', label: 'Mist Gray' },
  { hex: '#334155', label: 'Slate' },
  { hex: '#0f172a', label: 'Ink' },
]

export function mockColorPalette(
  skin: SkinToneResult,
  body: BodyTypeId,
): ColorSwatch[] {
  const row = PALETTE[skin.category][body]
  return row?.length ? row : FALLBACK
}

const OUTFIT_IDS = [
  '1515887127614-49b5aefba8ee',
  '1539533018447-63fcce2678e3',
  '1490481651871-ab68de25d43d',
  '1469334031218-e382a71b716b',
  '1509639819538-162c6a8a0a0a',
  '1523381210434-271e8be3f221',
]

export async function mockGenerateOutfitImage(params: {
  gender: Gender
  bodyType: BodyTypeId
  season: Season
  occasion: OccasionId
  variation: number
}): Promise<string> {
  await delay(1400 + Math.random() * 600)
  const idx =
    (hashSeed(
      `${params.gender}-${params.bodyType}-${params.season}-${params.occasion}-${params.variation}`,
    ) +
      params.variation) %
    OUTFIT_IDS.length
  const id = OUTFIT_IDS[idx]
  return `https://images.unsplash.com/photo-${id}?w=900&h=1200&fit=crop&q=80`
}

export async function mockRateOutfit(file: File | null): Promise<OutfitRatingResult> {
  await delay(1200 + Math.random() * 500)
  const jitter = (hashSeed(file?.name ?? 'outfit') % 10) / 10
  const raw = 6.5 + Math.random() * 2.2 + jitter * 0.6
  const score = Math.min(9.9, Math.round(raw * 10) / 10)
  return {
    score,
    colorFeedback:
      'Your palette leans warm-neutral — introducing a deeper anchor tone (charcoal or forest green) would add contrast and polish.',
    fitFeedback:
      'Shoulder line reads clean; consider slightly tapering the mid layer to define the waist without tightness.',
    stylingAdvice:
      'A minimal leather belt or structured bag would elevate the silhouette for smart-casual contexts.',
    improvements: [
      'Swap one mid-tone piece for a richer accent color from your season palette.',
      'Ensure hem breaks sit cleanly at the shoe — small tailoring wins here.',
      'Add texture (knit, matte metal) to avoid flat monochrome.',
    ],
  }
}
