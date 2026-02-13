import Image from "next/image"
import Link from "next/link"
import { products } from "@/lib/data"

export function PopularProducts() {
  const popular = products.slice(0, 4)

  return (
    <section className="bg-card py-20">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <h2 className="text-center text-3xl font-bold text-foreground md:text-4xl">
          Популярные товары
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-muted-foreground">
          Самые востребованные модели дверей
        </p>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {popular.map((product) => (
            <article
              key={product.id}
              className="group overflow-hidden rounded-lg border border-border bg-background transition-shadow hover:shadow-lg"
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
                <h3 className="text-lg font-semibold text-foreground">
                  {product.name}
                </h3>
                <span className="text-xl font-bold text-accent">
                  {product.price.toLocaleString("ru-RU")} ₽
                </span>
                <Link
                  href={`/catalog/${product.id}`}
                  className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-all hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 active:scale-[0.98]"
                >
                  Подробнее
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <Link
            href="/catalog"
            className="inline-flex items-center rounded-md border border-primary px-6 py-3 text-sm font-semibold text-primary transition-all hover:bg-primary hover:text-primary-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 active:scale-[0.98]"
          >
            Смотреть весь каталог
          </Link>
        </div>
      </div>
    </section>
  )
}
