import type { Metadata } from "next"
import Image from "next/image"
import { furnitureItems } from "@/lib/data"
import { FurnitureOrderForm } from "@/components/furniture/furniture-order-form"
import { Clock } from "lucide-react"

export const metadata: Metadata = {
  title: "Мебель на заказ - Беркен",
  description: "Изготовление мебели на заказ из натурального дерева. Кухни, шкафы, гардеробные, мебель для ванной.",
}

export default function FurniturePage() {
  return (
    <main className="py-16">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <h1 className="text-center text-3xl font-bold text-foreground md:text-4xl">
          Мебель на заказ
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-center text-muted-foreground">
          Изготовим мебель из натурального дерева по вашим размерам и дизайну
        </p>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {furnitureItems.map((item) => (
            <article
              key={item.id}
              className="group overflow-hidden rounded-lg border border-border bg-card transition-shadow hover:shadow-lg"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-col gap-3 p-6">
                <h2 className="text-xl font-semibold text-foreground">
                  {item.title}
                </h2>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
                <div className="flex items-center gap-2 text-sm text-accent">
                  <Clock className="h-4 w-4" />
                  <span className="font-medium">{item.timeline}</span>
                </div>
                <a
                  href="#furniture-form"
                  className="mt-2 inline-flex items-center justify-center rounded-md bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-all hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 active:scale-[0.98]"
                >
                  Заказать
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-20" id="furniture-form">
          <FurnitureOrderForm />
        </div>
      </div>
    </main>
  )
}
