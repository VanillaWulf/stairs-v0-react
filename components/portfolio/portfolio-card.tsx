"use client"

import { useState } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight } from "lucide-react"
import type { PortfolioItem } from "@/lib/data"

interface PortfolioCardProps {
  item: PortfolioItem
}

export function PortfolioCard({ item }: PortfolioCardProps) {
  const [current, setCurrent] = useState(0)

  function next() {
    setCurrent((c) => (c + 1) % item.images.length)
  }

  function prev() {
    setCurrent((c) => (c - 1 + item.images.length) % item.images.length)
  }

  return (
    <article className="overflow-hidden rounded-xl border border-border bg-card">
      <div className="grid grid-cols-1 lg:grid-cols-2">
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image
            src={item.images[current]}
            alt={`${item.title} - фото ${current + 1}`}
            fill
            className="object-cover"
          />
          {item.images.length > 1 && (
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

          {item.images.length > 1 && (
            <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
              {item.images.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`h-2.5 w-2.5 rounded-full transition-all focus:outline-none ${
                    i === current ? "bg-card scale-110" : "bg-card/50 hover:bg-card/80"
                  }`}
                  aria-label={`Показать фото ${i + 1}`}
                />
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-col justify-center p-8 lg:p-10">
          <h2 className="text-2xl font-bold text-foreground">
            {item.title}
          </h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            {item.description}
          </p>
        </div>
      </div>
    </article>
  )
}
