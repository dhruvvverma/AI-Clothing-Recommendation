import type { OutfitRatingResult } from './types'

export type OutfitAnalysisResult = OutfitRatingResult & {
  usedFallback: boolean
}

type ParsedModelResult = {
  rating: number
  color: string
  fit: string
  styling: string
  improvements: string[]
}

function clampRating(value: number): number {
  if (!Number.isFinite(value)) return 7.5
  return Math.min(10, Math.max(0, Math.round(value * 10) / 10))
}

function toBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => {
      const result = reader.result
      if (typeof result !== 'string') {
        reject(new Error('Could not read image'))
        return
      }
      const base64 = result.includes(',') ? result.split(',')[1] : result
      resolve(base64)
    }
    reader.onerror = () => reject(new Error('Failed to read image'))
    reader.readAsDataURL(file)
  })
}

function parseJsonFromText(raw: string): ParsedModelResult | null {
  try {
    return JSON.parse(raw) as ParsedModelResult
  } catch {
    const start = raw.indexOf('{')
    const end = raw.lastIndexOf('}')
    if (start < 0 || end <= start) return null
    try {
      return JSON.parse(raw.slice(start, end + 1)) as ParsedModelResult
    } catch {
      return null
    }
  }
}

function mapParsed(parsed: ParsedModelResult): OutfitAnalysisResult {
  return {
    score: clampRating(parsed.rating),
    colorFeedback: parsed.color || 'Good palette balance overall.',
    fitFeedback: parsed.fit || 'Fit is clean with room for refinement.',
    stylingAdvice: parsed.styling || 'Add one focal accessory for polish.',
    improvements:
      Array.isArray(parsed.improvements) && parsed.improvements.length
        ? parsed.improvements.slice(0, 3)
        : [
            'Use one stronger accent color to add contrast.',
            'Refine silhouette with cleaner layer proportions.',
            'Add texture to create depth.',
          ],
    usedFallback: false,
  }
}

function buildFallback(file: File): Promise<OutfitAnalysisResult> {
  return new Promise((resolve) => {
    const img = new Image()
    const src = URL.createObjectURL(file)
    img.onload = () => {
      const canvas = document.createElement('canvas')
      canvas.width = 32
      canvas.height = 32
      const ctx = canvas.getContext('2d')
      if (!ctx) {
        URL.revokeObjectURL(src)
        resolve({
          score: 7.6,
          colorFeedback:
            'Color balance looks cohesive; adding one deeper tone would increase contrast.',
          fitFeedback:
            'Overall fit is balanced; slight tailoring at key seams can sharpen silhouette.',
          stylingAdvice:
            'Keep the base clean and introduce one statement texture to elevate the look.',
          improvements: [
            'Add a darker anchor piece to ground the palette.',
            'Improve layer length contrast for clearer proportions.',
            'Use one structured accessory for a premium finish.',
          ],
          usedFallback: true,
        })
        return
      }

      ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
      const { data } = ctx.getImageData(0, 0, canvas.width, canvas.height)
      let bright = 0
      let warm = 0
      const pixels = data.length / 4
      for (let i = 0; i < data.length; i += 4) {
        const r = data[i]
        const g = data[i + 1]
        const b = data[i + 2]
        bright += (r + g + b) / 3
        warm += r - b
      }
      const avgBrightness = bright / pixels
      const warmth = warm / pixels
      const score = clampRating(
        6.5 + Math.random() * 2.7 + (avgBrightness > 120 ? 0.2 : 0),
      )

      const colorFeedback =
        avgBrightness > 140
          ? 'Your look reads bright and open; introducing one richer shade would add depth.'
          : 'Your palette has solid depth; a lighter accent can improve dimensional balance.'

      const fitFeedback =
        warmth > 5
          ? 'Warm-toned palette works well; keep the fit structured around shoulders and waist.'
          : 'Cool/neutral balance is clean; refining sleeve and hem breaks can sharpen the fit.'

      const stylingAdvice =
        avgBrightness > 130
          ? 'A matte accessory in a darker tone would create a premium focal point.'
          : 'A subtle metallic or textured layer can elevate the styling without overloading.'

      URL.revokeObjectURL(src)
      resolve({
        score,
        colorFeedback,
        fitFeedback,
        stylingAdvice,
        improvements: [
          'Introduce one contrast piece to strengthen visual hierarchy.',
          'Tighten overall silhouette with cleaner layer proportions.',
          'Use coordinated footwear/accessory tones for a finished look.',
        ],
        usedFallback: true,
      })
    }
    img.onerror = () => {
      URL.revokeObjectURL(src)
      resolve({
        score: clampRating(6.5 + Math.random() * 2.7),
        colorFeedback:
          'Color harmony is good; adding one intentional accent can improve contrast.',
        fitFeedback:
          'Fit is generally balanced; minor tailoring can improve sharpness.',
        stylingAdvice:
          'Keep the base minimal and add one premium detail piece.',
        improvements: [
          'Use a deeper base tone for stronger contrast.',
          'Refine layer lengths for cleaner proportions.',
          'Add a single structured accessory.',
        ],
        usedFallback: true,
      })
    }
    img.src = src
  })
}

export async function analyzeOutfit(imageFile: File): Promise<OutfitAnalysisResult> {
  const apiKey = import.meta.env.VITE_HF_API_KEY as string | undefined
  if (!apiKey) {
    return buildFallback(imageFile)
  }

  try {
    const base64 = await toBase64(imageFile)
    const prompt =
      'Analyze this outfit image and return: 1. A rating out of 10 2. Color analysis 3. Fit analysis 4. Styling suggestions 5. 3 actionable improvements. Respond ONLY in JSON format: { rating: number, color: string, fit: string, styling: string, improvements: string[] }.'

    const res = await fetch(
      'https://api-inference.huggingface.co/models/mistralai/Mistral-7B-Instruct-v0.2',
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          inputs: `${prompt}\nImage (base64): ${base64.slice(0, 8000)}`,
          parameters: {
            max_new_tokens: 300,
            return_full_text: false,
            temperature: 0.4,
          },
        }),
      },
    )

    if (!res.ok) throw new Error(`HF analyze failed: ${res.status}`)
    const data = (await res.json()) as
      | { generated_text?: string }[]
      | { generated_text?: string }
      | { error?: string }
    const text = Array.isArray(data)
      ? data[0]?.generated_text ?? ''
      : 'generated_text' in data
        ? (data.generated_text ?? '')
        : ''
    const parsed = parseJsonFromText(text)
    if (!parsed) throw new Error('Model did not return parseable JSON')
    return mapParsed(parsed)
  } catch {
    return buildFallback(imageFile)
  }
}
