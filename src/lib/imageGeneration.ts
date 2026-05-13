const HF_IMAGE_MODEL =
  'https://api-inference.huggingface.co/models/stabilityai/stable-diffusion-2'

export type GeneratedImageResult = {
  imageUrl: string
  usedFallback: boolean
}

/**
 * Generates an outfit image with Hugging Face Stable Diffusion.
 * Returns an object URL that can be used directly in <img src>.
 */
async function sleep(ms: number): Promise<void> {
  await new Promise((resolve) => window.setTimeout(resolve, ms))
}

export async function generateOutfitImage(
  prompt: string,
): Promise<GeneratedImageResult> {
  const apiKey = import.meta.env.VITE_HF_API_KEY as string | undefined
  if (!apiKey) {
    throw new Error('Missing VITE_HF_API_KEY')
  }

  for (let attempt = 0; attempt < 3; attempt += 1) {
    const res = await fetch(HF_IMAGE_MODEL, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        inputs: prompt,
      }),
    })

    const contentType = res.headers.get('content-type') ?? ''
    if (contentType.includes('application/json')) {
      const err = await res.json()
      const message =
        typeof err?.error === 'string' ? err.error : 'HF returned JSON error'
      const estimatedTime =
        typeof err?.estimated_time === 'number' ? err.estimated_time : null
      const modelLoading =
        res.status === 503 || /loading/i.test(message) || estimatedTime != null
      if (modelLoading && attempt < 2) {
        const waitMs = Math.max(1200, Math.ceil((estimatedTime ?? 2.5) * 1000))
        await sleep(waitMs)
        continue
      }
      throw new Error(message)
    }

    if (!res.ok) {
      if (res.status === 503 && attempt < 2) {
        await sleep(1800 + attempt * 1200)
        continue
      }
      throw new Error(`HF image generation failed: ${res.status}`)
    }

    const blob = await res.blob()
    if (!blob.type.startsWith('image/')) {
      throw new Error('HF did not return an image')
    }

    return {
      imageUrl: URL.createObjectURL(blob),
      usedFallback: false,
    }
  }

  throw new Error('HF image generation failed after retries')
}
