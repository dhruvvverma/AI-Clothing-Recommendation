import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { GlassPanel } from '../../components/GlassPanel'
import { ImageUpload } from '../../components/ImageUpload'
import { PrimaryButton } from '../../components/PrimaryButton'
import { useSkinTone } from '../../lib/api/useSkinTone'
import { parseHeightCm, parseWeightKg } from '../../lib/units'
import { useAppStore } from '../../store/useAppStore'
import { bodiesForGender } from '../../data/bodyTypes'
import type { BodyTypeId, Gender } from '../../lib/types'

export function RecommendInputPage() {
  const nav = useNavigate()
  const { detect, loading: aiLoading } = useSkinTone()
  const recommend = useAppStore((s) => s.recommend)
  const setRecommend = useAppStore((s) => s.setRecommend)

  const [error, setError] = useState<string | null>(null)

  const bodyOptions = useMemo(
    () => bodiesForGender(recommend.gender),
    [recommend.gender],
  )

  useEffect(() => {
    const valid = bodyOptions.some((b) => b.id === recommend.bodyType)
    if (!valid) setRecommend({ bodyType: null })
  }, [bodyOptions, recommend.bodyType, setRecommend])

  const setFile = (file: File | null) => {
    if (recommend.photoPreview) URL.revokeObjectURL(recommend.photoPreview)
    const preview = file ? URL.createObjectURL(file) : null
    setRecommend({ photoFile: file, photoPreview: preview, skinTone: null })
  }

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    const h = parseHeightCm(
      recommend.heightUnit,
      recommend.heightCm,
      recommend.heightFt,
      recommend.heightIn,
    )
    const w = parseWeightKg(recommend.weightUnit, recommend.weight)
    if (!recommend.photoFile) {
      setError('Please upload a photo for skin tone analysis.')
      return
    }
    if (h === null) {
      setError('Enter a valid height.')
      return
    }
    if (w === null) {
      setError('Enter a valid weight.')
      return
    }
    if (!recommend.bodyType) {
      setError('Select your body type.')
      return
    }
    try {
      const skin = await detect(recommend.photoFile)
      setRecommend({ skinTone: skin })
      nav('/recommend/seasons')
    } catch {
      setError('Analysis failed. You can retry in a moment.')
    }
  }

  return (
    <div className="relative flex flex-1 flex-col">
      {aiLoading ? (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0a0a0c]/85 backdrop-blur-md">
          <motion.div
            className="h-12 w-12 rounded-full border-2 border-[#5b8def]/30 border-t-[#5b8def]"
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 0.9, ease: 'linear' }}
          />
          <p className="mt-6 text-sm font-medium text-[#8e8e93]">
            Analyzing skin tone…
          </p>
        </div>
      ) : null}

      <div className="mx-auto w-full max-w-3xl text-center">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Your profile
        </h1>
        <p className="mt-3 text-pretty text-[15px] text-[#8e8e93]">
          Premium inputs — we use your photo for tone detection and your metrics
          to shape proportion-aware suggestions.
        </p>
      </div>

      <form
        onSubmit={onSubmit}
        className="mx-auto mt-10 flex w-full max-w-3xl flex-col gap-10"
      >
        <GlassPanel className="p-8 sm:p-10">
          <ImageUpload
            label="Upload your photo"
            sublabel="Used for skin tone detection (mock API if offline)."
            preview={recommend.photoPreview}
            onFile={setFile}
          />
        </GlassPanel>

        <GlassPanel className="p-8 sm:p-10">
          <h2 className="mb-6 text-left text-lg font-semibold">Personalization</h2>

          <div className="mb-8">
            <p className="mb-3 text-left text-sm font-medium text-[#8e8e93]">
              Gender
            </p>
            <div className="flex gap-3">
              {(['male', 'female'] as Gender[]).map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => setRecommend({ gender: g })}
                  className={`flex-1 rounded-2xl border py-3 text-sm font-medium capitalize transition-all ${
                    recommend.gender === g
                      ? 'border-[#5b8def]/50 bg-[#5b8def]/15 text-[#f5f5f7] shadow-[0_0_24px_-8px_rgba(91,141,239,0.5)]'
                      : 'border-white/10 bg-white/[0.03] text-[#8e8e93] hover:border-white/20'
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>

          <div className="mb-8 grid gap-6 sm:grid-cols-2">
            <div>
              <div className="mb-3 flex items-center justify-between">
                <span className="text-sm font-medium text-[#8e8e93]">Height</span>
                <div className="flex rounded-full border border-white/10 bg-white/[0.04] p-0.5 text-xs">
                  {(['cm', 'ft'] as const).map((u) => (
                    <button
                      key={u}
                      type="button"
                      onClick={() => setRecommend({ heightUnit: u })}
                      className={`rounded-full px-3 py-1 font-medium ${
                        recommend.heightUnit === u
                          ? 'bg-[#5b8def] text-white'
                          : 'text-[#8e8e93]'
                      }`}
                    >
                      {u === 'cm' ? 'cm' : 'ft + in'}
                    </button>
                  ))}
                </div>
              </div>
              {recommend.heightUnit === 'cm' ? (
                <input
                  className="w-full rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-[#f5f5f7] outline-none ring-[#5b8def]/40 placeholder:text-[#6b6b70] focus:ring-2"
                  placeholder="e.g. 178"
                  inputMode="decimal"
                  value={recommend.heightCm}
                  onChange={(e) => setRecommend({ heightCm: e.target.value })}
                />
              ) : (
                <div className="flex gap-2">
                  <input
                    className="w-full rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-[#f5f5f7] outline-none focus:ring-2 focus:ring-[#5b8def]/40"
                    placeholder="ft"
                    inputMode="decimal"
                    value={recommend.heightFt}
                    onChange={(e) => setRecommend({ heightFt: e.target.value })}
                  />
                  <input
                    className="w-full rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-[#f5f5f7] outline-none focus:ring-2 focus:ring-[#5b8def]/40"
                    placeholder="in"
                    inputMode="decimal"
                    value={recommend.heightIn}
                    onChange={(e) => setRecommend({ heightIn: e.target.value })}
                  />
                </div>
              )}
            </div>

            <div>
              <div className="mb-3 flex items-center justify-between">
                <span className="text-sm font-medium text-[#8e8e93]">Weight</span>
                <div className="flex rounded-full border border-white/10 bg-white/[0.04] p-0.5 text-xs">
                  {(['kg', 'lbs'] as const).map((u) => (
                    <button
                      key={u}
                      type="button"
                      onClick={() => setRecommend({ weightUnit: u })}
                      className={`rounded-full px-3 py-1 font-medium ${
                        recommend.weightUnit === u
                          ? 'bg-[#5b8def] text-white'
                          : 'text-[#8e8e93]'
                      }`}
                    >
                      {u}
                    </button>
                  ))}
                </div>
              </div>
              <input
                className="w-full rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-[#f5f5f7] outline-none focus:ring-2 focus:ring-[#5b8def]/40"
                placeholder={recommend.weightUnit === 'kg' ? 'e.g. 72' : 'e.g. 160'}
                inputMode="decimal"
                value={recommend.weight}
                onChange={(e) => setRecommend({ weight: e.target.value })}
              />
            </div>
          </div>

          <div>
            <p className="mb-4 text-left text-sm font-medium text-[#8e8e93]">
              Body type
            </p>
            <div className="grid gap-3 sm:grid-cols-2">
              {bodyOptions.map(({ id, label, description, Icon }) => {
                const selected = recommend.bodyType === id
                return (
                  <motion.button
                    key={id}
                    type="button"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setRecommend({ bodyType: id as BodyTypeId })}
                    className={`flex gap-4 rounded-2xl border p-4 text-left transition-shadow ${
                      selected
                        ? 'border-[#5b8def]/45 bg-[#5b8def]/10 shadow-[0_0_28px_-10px_rgba(91,141,239,0.45)]'
                        : 'border-white/10 bg-white/[0.03] hover:border-white/18'
                    }`}
                  >
                    <span
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                        selected
                          ? 'bg-[#5b8def]/25 text-[#5b8def]'
                          : 'bg-white/[0.06] text-[#8e8e93]'
                      }`}
                    >
                      <Icon className="h-5 w-5" strokeWidth={1.5} />
                    </span>
                    <span>
                      <span className="block text-sm font-semibold text-[#f5f5f7]">
                        {label}
                      </span>
                      <span className="mt-0.5 block text-xs leading-snug text-[#8e8e93]">
                        {description}
                      </span>
                    </span>
                  </motion.button>
                )
              })}
            </div>
          </div>
        </GlassPanel>

        {error ? (
          <p className="text-center text-sm text-red-400/90">{error}</p>
        ) : null}

        <div className="flex justify-center pb-4">
          <PrimaryButton type="submit" disabled={aiLoading}>
            Submit Body Type
          </PrimaryButton>
        </div>
      </form>
    </div>
  )
}
