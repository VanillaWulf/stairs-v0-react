import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { products } from "@/lib/data"
import { ProductGallery } from "@/components/catalog/product-gallery"
import { ProductOrderForm } from "@/components/catalog/product-order-form"

interface Props {
  params: Promise<{ id: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params
  const product = products.find((p) => p.id === id)
  if (!product) return { title: "Товар не найден - Беркен" }
  return {
    title: `${product.name} - Беркен`,
    description: product.description,
  }
}

export function generateStaticParams() {
  return products.map((p) => ({ id: p.id }))
}

export default async function ProductPage({ params }: Props) {
  const { id } = await params
  const product = products.find((p) => p.id === id)
  if (!product) notFound()

  return (
    <main className="py-16">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          <ProductGallery images={product.images} name={product.name} />

          <div className="flex flex-col">
            <h1 className="text-3xl font-bold text-foreground md:text-4xl">
              {product.name}
            </h1>
            <span className="mt-4 text-3xl font-bold text-accent">
              {product.price.toLocaleString("ru-RU")} ₽
            </span>
            <p className="mt-6 leading-relaxed text-muted-foreground">
              {product.description}
            </p>

            <div className="mt-8">
              <h2 className="text-lg font-semibold text-foreground">
                Характеристики
              </h2>
              <dl className="mt-4 divide-y divide-border">
                {Object.entries(product.characteristics).map(([key, value]) => (
                  <div key={key} className="flex justify-between py-3">
                    <dt className="text-sm text-muted-foreground">{key}</dt>
                    <dd className="text-sm font-medium text-foreground">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>

        <div className="mt-20">
          <ProductOrderForm />
        </div>
      </div>
    </main>
  )
}
