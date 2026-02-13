"use client"

import { useState, useMemo } from "react"
import Image from "next/image"
import Link from "next/link"
import { products } from "@/lib/data"

type FilterType = "all" | "solid" | "glass" | "price-asc" | "price-desc"

const filters: { value: FilterType; label: string }[] = [
  { value: "all", label: "Все" },
  { value: "solid", label: "Глухие" },
  { value: "glass", label: "Со стеклом" },
  { value: "price-asc", label: "По возрастанию цены" },
  { value: "price-desc", label: "По убыванию цены" },
]

export function CatalogGrid() {
  const [active, setActive] = useState<FilterType>("all")

  const filtered = useMemo(() => {
    let items = [...products]

    if (active === "solid") {
      items = items.filter((p) => p.type === "solid")
    } else if (active === "glass") {
      items = items.filter((p) => p.type === "glass")
    }

    if (active === "price-asc") {
      items.sort((a, b) => a.price - b.price)
    } else if (active === "price-desc") {
      items.sort((a, b) => b.price - a.price)
    }

    return items
  }, [active])

  return (
    <>
      <div className="mt-10 flex flex-wrap justify-center gap-3">
        {filters.map((f) => (
          <button
            key={f.value}
            onClick={() => setActive(f.value)}
            className={`rounded-md border px-4 py-2 text-sm font-medium transition-all focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 active:scale-[0.97] ${
              active === f.value
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-card text-foreground hover:border-primary hover:text-primary"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((product) => (
          <article
            key={product.id}
            className="group overflow-hidden rounded-lg border border-border bg-card transition-shadow hover:shadow-lg"
          >
            <div className="relative aspect-[3/4] overflow-hidden">
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <div className="flex flex-col gap-3 p-5">
              <h2 className="text-lg font-semibold text-foreground">
                {product.name}
              </h2>
              <p className="line-clamp-2 text-sm text-muted-foreground">
                {product.description}
              </p>
              <div className="flex items-center justify-between">
                <span className="text-xl font-bold text-accent">
                  {product.price.toLocaleString("ru-RU")} ₽
                </span>
                <Link
                  href={`/catalog/${product.id}`}
                  className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-all hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 active:scale-[0.98]"
                >
                  Подробнее
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </>
  )
}
