import type { Metadata } from "next"
import { CatalogGrid } from "@/components/catalog/catalog-grid"

export const metadata: Metadata = {
  title: "Каталог дверей - Беркен",
  description: "Каталог межкомнатных дверей из натурального дерева. Глухие двери и двери со стеклом.",
}

export default function CatalogPage() {
  return (
    <main className="py-16">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <h1 className="text-center text-3xl font-bold text-foreground md:text-4xl">
          Каталог дверей
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-center text-muted-foreground">
          Межкомнатные двери из натурального дерева ручной работы
        </p>
        <CatalogGrid />
      </div>
    </main>
  )
}
