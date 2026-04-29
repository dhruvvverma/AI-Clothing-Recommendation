import { useCallback, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Upload, ImageIcon } from 'lucide-react'
import { PrimaryButton } from './PrimaryButton'

type Props = {
  label: string
  sublabel?: string
  preview: string | null
  onFile: (file: File | null) => void
  accept?: string
}

export function ImageUpload({
  label,
  sublabel,
  preview,
  onFile,
  accept = 'image/*',
}: Props) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [drag, setDrag] = useState(false)

  const pick = useCallback(
    (file: File | undefined | null) => {
      if (!file || !file.type.startsWith('image/')) return
      onFile(file)
    },
    [onFile],
  )

  const onDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault()
      setDrag(false)
      pick(e.dataTransfer.files[0])
    },
    [pick],
  )

  return (
    <div className="w-full max-w-xl mx-auto">
      <p className="text-left text-sm font-medium text-[#f5f5f7] mb-2">{label}</p>
      {sublabel ? (
        <p className="text-left text-xs text-[#8e8e93] mb-4">{sublabel}</p>
      ) : null}
      <motion.div
        onDragOver={(e) => {
          e.preventDefault()
          setDrag(true)
        }}
        onDragLeave={() => setDrag(false)}
        onDrop={onDrop}
        animate={{
          borderColor: drag ? 'rgba(91,141,239,0.5)' : 'rgba(255,255,255,0.1)',
          boxShadow: drag
            ? '0 0 0 1px rgba(91,141,239,0.25), 0 20px 50px -20px rgba(91,141,239,0.35)'
            : '0 8px 32px rgba(0,0,0,0.2)',
        }}
        className="relative flex min-h-[220px] flex-col items-center justify-center gap-4 rounded-3xl border border-dashed border-white/10 bg-white/[0.03] px-6 py-10 backdrop-blur-xl"
      >
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          className="hidden"
          onChange={(e) => pick(e.target.files?.[0] ?? null)}
        />
        {preview ? (
          <img
            src={preview}
            alt="Upload preview"
            className="max-h-52 rounded-2xl object-contain shadow-lg"
          />
        ) : (
          <>
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#5b8def]/15 text-[#5b8def]">
              <ImageIcon className="h-7 w-7" strokeWidth={1.5} />
            </div>
            <p className="text-center text-sm text-[#8e8e93]">
              Drag & drop your image here, or use the button below
            </p>
          </>
        )}
        <PrimaryButton
          type="button"
          variant="outline"
          className="!py-2.5 !px-6 !text-sm"
          onClick={() => inputRef.current?.click()}
        >
          <Upload className="h-4 w-4" />
          {preview ? 'Replace image' : 'Upload photo'}
        </PrimaryButton>
      </motion.div>
    </div>
  )
}
