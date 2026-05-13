import { useEffect, useState, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Download, RefreshCw } from 'lucide-react'
import { GlassPanel } from '../../components/GlassPanel'
import { PrimaryButton } from '../../components/PrimaryButton'
import { generateOutfitImage } from '../../lib/aiImage'
import { useAppStore } from '../../store/useAppStore'
import { parseHeightCm, parseWeightKg } from '../../lib/units'
import { getRecommendedColors } from "../../lib/api/useSkinTone"

export function ResultPage() {
  const nav = useNavigate()
  const recommend = useAppStore((s) => s.recommend)
  const setRecommend = useAppStore((s) => s.setRecommend)
  const resetRecommendAll = useAppStore((s) => s.resetRecommendAll)

  const skinTone = recommend?.skinTone || null

  const colors = skinTone
    ? getRecommendedColors(skinTone)
    : []

  const [activeColorLabel, setActiveColorLabel] = useState<string | null>(null)
  const [imgError, setImgError] = useState<string | null>(null) 
  const [loading, setLoading] = useState(false)
  
  // ✨ NEW: Loading timer state
  const [timeLeft, setTimeLeft] = useState(9)
  
  const [imageUrl, setImageUrl] = useState<string | null>(
    recommend?.outfitImageUrl || null
  )

  const generateLock = useRef<string>("")

  // ✨ NEW: Countdown Timer Effect
  useEffect(() => {
    if (!loading) return;
    if (timeLeft <= 0) return;

    const timerId = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timerId);
  }, [loading, timeLeft]);

  useEffect(() => {
    if (
      !recommend?.skinTone ||
      !recommend?.bodyType ||
      !recommend?.season ||
      !recommend?.occasion
    ) {
      return
    }

    const currentSignature = `${recommend.skinTone.category}-${recommend.bodyType}-${recommend.season}-${recommend.occasion}-${recommend.imageVariation || 0}`

    if (generateLock.current === currentSignature) {
      return 
    }
    generateLock.current = currentSignature

    setLoading(true)
    setImgError(null)
    setTimeLeft(9) // Reset timer to 9 whenever a new generation starts
  
    const bodyType = recommend.bodyType
    const skinTone = recommend.skinTone
    const season = recommend.season
    const occasion = recommend.occasion
  
    const skinToneLabel = skinTone?.undertone
      ? `${skinTone.category} skin tone with ${skinTone.undertone} undertone`
      : `${skinTone.category} skin tone`
  
    const colorText =
      colors.length > 0
        ? colors.map((c) => c.label).join(", ")
        : "neutral tones"
  
    const variationSuffix =
      (recommend.imageVariation || 0) > 0
        ? ", slightly different outfit"
        : ""
  
    const generateImage = async () => {
      try {
        if (!recommend.photoFile) {
            setImgError("Original photo missing. Please restart.");
            return;
        }

        const formData = new FormData();
        formData.append("image", recommend.photoFile);
        formData.append("gender", recommend.gender || "male");
        formData.append("height", (recommend.heightCm || 170).toString());
        formData.append("weight", (recommend.weight || 65).toString());
        formData.append("bodyType", bodyType);
        formData.append("skinToneLabel", skinToneLabel);
        formData.append("colorText", colorText);
        formData.append("season", season);
        formData.append("occasion", occasion);
        formData.append("variationSuffix", variationSuffix);
  
        console.log("Sending FormData payload to Python backend...");
  
        const generated = await generateOutfitImage(formData);
  
        if (generated) {
          setImageUrl(generated);
          setRecommend({ outfitImageUrl: generated });
        } else {
          setImgError("CORS or Backend Error - Check Terminal.");
        }
      } catch (err) {
        setImgError("Network error connecting to AI.");
      } finally {
        setLoading(false);
      }
    }
  
    generateImage()
    
  }, [
    recommend?.skinTone, 
    recommend?.bodyType, 
    recommend?.season, 
    recommend?.occasion, 
    recommend?.imageVariation
  ])

  const hCm = parseHeightCm(
    recommend.heightUnit,
    recommend.heightCm,
    recommend.heightFt,
    recommend.heightIn,
  )
  const wKg = parseWeightKg(recommend?.weightUnit, recommend?.weight)

  const downloadImage = async () => {
    if (!imageUrl) return
    try {
      const res = await fetch(imageUrl)
      const blob = await res.blob()
      const a = document.createElement('a')
      a.href = URL.createObjectURL(blob)
      a.download = `outfit-${recommend.occasion}-${recommend.season}.jpg`
      a.click()
      URL.revokeObjectURL(a.href)
    } catch {
      window.open(imageUrl, '_blank')
    }
  }

  const newVariation = () => {
    setImgError(null)
    setImageUrl(null)
    setRecommend({
      imageVariation: recommend.imageVariation + 1,
      outfitImageUrl: null,
      outfitGenKey: recommend.outfitGenKey + 1,
    })
  }

  if (!recommend.skinTone || !recommend.bodyType || !recommend.season || !recommend.occasion) {
    return null
  }

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-12 pb-8">
      <header className="text-center">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Personalized Recommendations
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-pretty text-[15px] leading-relaxed text-[#8e8e93]">
          Based on your skin tone, body type, height, weight, season, and
          occasion
          {hCm != null && wKg != null ? (
            <>
              {' '}
              — profile ~{hCm} cm / {wKg} kg,{' '}
              <span className="capitalize">{recommend.gender}</span>,{' '}
              <span className="capitalize">
                {recommend.skinTone.category} ({recommend.skinTone.undertone})
              </span>
              .
              </>
            ) : (
              '.'
            )}
          </p>
      </header>

      <GlassPanel className="p-8 sm:p-10">
        <h2 className="mb-6 text-lg font-semibold">Suggested colors</h2>
        <p className="mb-6 text-sm text-[#8e8e93]">
          Hover to preview scale; click to see the color name.
        </p>
        <div className="flex flex-wrap justify-center gap-4 sm:justify-start">
          {colors.map((c) => (
            <motion.button
              key={c.hex}
              type="button"
              title={c.label}
              whileHover={{ scale: 1.12 }}
              whileTap={{ scale: 0.95 }}
              onClick={() =>
                setActiveColorLabel((prev) =>
                  prev === c.label ? null : c.label,
                )
              }
              className="relative h-14 w-14 rounded-2xl shadow-lg ring-2 ring-white/10 sm:h-16 sm:w-16"
              style={{ backgroundColor: c.hex }}
            />
          ))}
        </div>
        <AnimatePresence mode="wait">
          {activeColorLabel ? (
            <motion.p
              key={activeColorLabel}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              className="mt-6 text-center text-sm font-medium text-[#5b8def] sm:text-left"
            >
              {activeColorLabel}
            </motion.p>
          ) : null}
        </AnimatePresence>
      </GlassPanel>

      <GlassPanel className="overflow-hidden p-8 sm:p-10">
        <h2 className="mb-2 text-lg font-semibold">AI generated outfit</h2>
        <p className="mb-8 text-sm text-[#8e8e93]">
        AI-generated outfit based on your profile, preferences, and color analysis.{' '}
          <code className="rounded bg-white/10 px-1.5 py-0.5 text-xs">
            generateOutfitImage
          </code>
          .
        </p>

        <div className="relative mx-auto flex max-w-md justify-center">
          {loading || !imageUrl ? (
            <div className="flex aspect-[3/4] w-full max-w-sm flex-col items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03] px-8 py-10">
              {!imgError ? (
                <div className="flex w-full flex-col items-center">
                  <motion.div
                    className="mb-8 h-12 w-12 rounded-full border-2 border-[#5b8def]/30 border-t-[#5b8def]"
                    animate={{ rotate: 360 }}
                    transition={{
                      repeat: Infinity,
                      duration: 0.85,
                      ease: 'linear',
                    }}
                  />
                  
                  {/* ✨ NEW: The Countdown Timer */}
                  <div className="mb-3 font-mono text-4xl font-bold tracking-tight text-[#f5f5f7]">
                    00:0{timeLeft}
                  </div>

                  {/* ✨ NEW: The Animated Loading Bar */}
                  <div className="mb-6 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                    <motion.div
                      className="h-full bg-[#5b8def]"
                      initial={{ width: "0%" }}
                      animate={{ width: "100%" }}
                      transition={{ duration: 9, ease: "linear" }}
                    />
                  </div>
                  
                  {/* ✨ NEW: Dynamic Text Message */}
                  <p className="text-center text-sm font-medium text-[#8e8e93]">
                    {timeLeft > 0 
                      ? "Synthesizing your drip..." 
                      : "Taking longer than expected! Hang tight..."}
                  </p>
                </div>
              ) : (
                <p className="text-center text-sm text-red-400/90">{imgError}</p>
              )}
            </div>
          ) : (
            <motion.img
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              src={imageUrl}
              alt="Suggested outfit"
              className="max-h-[min(70vh,520px)] w-auto rounded-2xl object-contain shadow-2xl ring-1 ring-white/10"
            />
          )}
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <PrimaryButton
            type="button"
            variant="outline"
            disabled={!imageUrl || loading}
            onClick={() => void downloadImage()}
          >
            <Download className="h-4 w-4" />
            Download Image
          </PrimaryButton>
          <PrimaryButton
            type="button"
            disabled={loading}
            onClick={newVariation}
          >
            <RefreshCw className="h-4 w-4" />
            Generate New Variation
          </PrimaryButton>
        </div>
      </GlassPanel>

      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:justify-center">
        <PrimaryButton
          type="button"
          variant="outline"
          onClick={() => nav('/recommend/occasions')}
        >
          Try for another occasion
        </PrimaryButton>
        <PrimaryButton
          type="button"
          variant="outline"
          onClick={() => nav('/recommend/seasons')}
        >
          Try for another season
        </PrimaryButton>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
        <PrimaryButton
          type="button"
          variant="ghost"
          onClick={() => {
            if (recommend.photoPreview)
              URL.revokeObjectURL(recommend.photoPreview)
            resetRecommendAll()
            nav('/recommend')
          }}
        >
          Try for another person
        </PrimaryButton>
        <PrimaryButton
          type="button"
          variant="ghost"
          onClick={() => nav('/rate')}
        >
          Rate My Outfit
        </PrimaryButton>
      </div>
    </div>
  )
}