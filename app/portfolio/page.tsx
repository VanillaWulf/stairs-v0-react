import type { Metadata } from "next"
import { portfolioItems } from "@/lib/data"
import { PortfolioCard } from "@/components/portfolio/portfolio-card"

export const metadata: Metadata = {
  title: "Примеры работ - Беркен",
  description: "Галерея выполненных проектов: лестницы, двери и мебель из натурального дерева.",
}

export default function PortfolioPage() {
  return (
    <main className="py-16">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <h1 className="text-center text-3xl font-bold text-foreground md:text-4xl">
          Примеры работ
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-center text-muted-foreground">
          Реализованные проекты нашей команды
        </p>

        <div className="mt-12 flex flex-col gap-16">
          {portfolioItems.map((item) => (
            <PortfolioCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </main>
  )
}
