"use client"

import { useState } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight } from "lucide-react"

interface ProductGalleryProps {
  images: string[]
  name: string
}

export function ProductGallery({ images, name }: ProductGalleryProps) {
  const [current, setCurrent] = useState(0)

  function next() {
    setCurrent((c) => (c + 1) % images.length)
  }

  function prev() {
    setCurrent((c) => (c - 1 + images.length) % images.length)
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="relative aspect-[3/4] overflow-hidden rounded-lg border border-border bg-muted">
        <Image
          src={images[current]}
          alt={`${name} - фото ${current + 1}`}
          fill
          className="object-cover"
          priority
        />
        {images.length > 1 && (
          <>
            <button
              onClick={prev}
              className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-card/80 text-foreground shadow-md backdrop-blur-sm transition-all hover:bg-card focus:outline-none focus:ring-2 focus:ring-accent active:scale-95"
              aria-label="Предыдущее фото"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={next}
              className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-card/80 text-foreground shadow-md backdrop-blur-sm transition-all hover:bg-card focus:outline-none focus:ring-2 focus:ring-accent active:scale-95"
              aria-label="Следующее фото"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </>
        )}
      </div>

      {images.length > 1 && (
        <div className="flex gap-3">
          {images.map((img, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`relative aspect-square w-20 overflow-hidden rounded-md border-2 transition-all focus:outline-none focus:ring-2 focus:ring-accent ${
                i === current ? "border-accent" : "border-border opacity-60 hover:opacity-100"
              }`}
              aria-label={`Показать фото ${i + 1}`}
            >
              <Image src={img} alt={`${name} - миниатюра ${i + 1}`} fill className="object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
