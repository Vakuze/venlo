'use client'

import { useRef } from 'react'
import { ImagePlus, X, Star } from 'lucide-react'
import type { StepProps } from '../types'

const MAX_PHOTOS = 15
const ACCEPTED = ['image/jpeg', 'image/png', 'image/webp']

export function PhotosStep({ form, onChange }: StepProps) {
  const inputRef = useRef<HTMLInputElement>(null)

  function handleFiles(files: FileList | null) {
    if (!files) return
    const remaining = MAX_PHOTOS - form.photos.length
    const incoming = Array.from(files)
      .filter(f => ACCEPTED.includes(f.type))
      .slice(0, remaining)

    if (!incoming.length) return

    const newPreviews = incoming.map(f => URL.createObjectURL(f))
    onChange({
      photos: [...form.photos, ...incoming],
      photoPreviewUrls: [...form.photoPreviewUrls, ...newPreviews],
    })
  }

  function removePhoto(index: number) {
    URL.revokeObjectURL(form.photoPreviewUrls[index])
    onChange({
      photos: form.photos.filter((_, i) => i !== index),
      photoPreviewUrls: form.photoPreviewUrls.filter((_, i) => i !== index),
    })
  }

  function handleDrop(e: React.DragEvent) {
    e.preventDefault()
    handleFiles(e.dataTransfer.files)
  }

  return (
    <div className="space-y-5">
      <p className="text-sm text-gray-500">
        Upload at least 1 photo. The first photo will be your listing&apos;s cover image.
        Use high-quality, well-lit images to attract more bookings.
      </p>

      {/* Drop zone */}
      <div
        onDrop={handleDrop}
        onDragOver={e => e.preventDefault()}
        onClick={() => inputRef.current?.click()}
        className="border-2 border-dashed border-gray-300 rounded-2xl p-10 flex flex-col items-center gap-3 cursor-pointer hover:border-[#452dfa] hover:bg-[#452dfa]/5 transition-all"
      >
        <ImagePlus className="h-8 w-8 text-gray-400" />
        <p className="text-sm font-medium text-gray-700">Drop photos here or click to browse</p>
        <p className="text-xs text-gray-400">JPEG, PNG, WebP — up to {MAX_PHOTOS} photos</p>
        <input
          ref={inputRef}
          type="file"
          accept={ACCEPTED.join(',')}
          multiple
          className="hidden"
          onChange={e => handleFiles(e.target.files)}
        />
      </div>

      {/* Photo grid */}
      {form.photoPreviewUrls.length > 0 && (
        <div className="grid grid-cols-3 gap-3">
          {form.photoPreviewUrls.map((url, i) => (
            <div key={url} className="relative group aspect-square rounded-xl overflow-hidden border border-gray-200">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={url} alt={`Photo ${i + 1}`} className="w-full h-full object-cover" />

              {i === 0 && (
                <div className="absolute top-2 left-2 flex items-center gap-1 bg-black/60 rounded-md px-2 py-0.5">
                  <Star className="h-3 w-3 text-yellow-400 fill-yellow-400" />
                  <span className="text-white text-xs font-medium">Cover</span>
                </div>
              )}

              <button
                type="button"
                onClick={e => { e.stopPropagation(); removePhoto(i) }}
                className="absolute top-2 right-2 h-6 w-6 rounded-full bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <X className="h-3.5 w-3.5 text-white" />
              </button>
            </div>
          ))}

          {form.photos.length < MAX_PHOTOS && (
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="aspect-square rounded-xl border-2 border-dashed border-gray-300 flex flex-col items-center justify-center gap-1 hover:border-[#452dfa] hover:bg-[#452dfa]/5 transition-all"
            >
              <ImagePlus className="h-5 w-5 text-gray-400" />
              <span className="text-xs text-gray-400">Add more</span>
            </button>
          )}
        </div>
      )}

      <p className="text-xs text-gray-400">
        {form.photos.length}/{MAX_PHOTOS} photos uploaded
      </p>
    </div>
  )
}
