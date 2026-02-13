import type { Metadata } from "next"
import Image from "next/image"

export const metadata: Metadata = {
  title: "О нас - Беркен",
  description: "Компания Беркен - производство мебели и лестниц из натурального дерева. Более 10 лет опыта.",
}

export default function AboutPage() {
  return (
    <main className="py-16">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <h1 className="text-center text-3xl font-bold text-foreground md:text-4xl">
          О компании
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-center text-muted-foreground">
          Узнайте больше о нашей команде и производстве
        </p>

        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
            <Image
              src="/images/workshop.jpg"
              alt="Производственный цех Беркен"
              fill
              className="object-cover"
            />
          </div>

          <div className="flex flex-col justify-center">
            <h2 className="text-2xl font-bold text-foreground">
              Беркен - мастерство из дерева
            </h2>
            <div className="mt-6 flex flex-col gap-4 leading-relaxed text-muted-foreground">
              <p>
                Компания «Беркен» специализируется на производстве межкомнатных дверей,
                лестниц и мебели из натурального дерева. Мы работаем на рынке более 10 лет
                и за это время реализовали сотни проектов для частных домов и коммерческих объектов.
              </p>
              <p>
                Наше собственное производство оснащено современным оборудованием, что позволяет
                изготавливать изделия любой сложности с высокой точностью. Мы используем только
                качественные породы дерева: дуб, ясень, берёзу и сосну.
              </p>
              <p>
                Каждое изделие проходит многоступенчатый контроль качества. Мы применяем
                экологически чистые лаки и масла от ведущих европейских производителей,
                что обеспечивает долговечность и безопасность нашей продукции.
              </p>
              <p>
                Наша команда - это опытные мастера, дизайнеры и монтажники, которые
                любят своё дело. Мы гордимся каждым проектом и стремимся превзойти
                ожидания наших клиентов.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-3 gap-6">
              <div className="text-center">
                <span className="text-3xl font-bold text-accent">10+</span>
                <p className="mt-1 text-sm text-muted-foreground">лет опыта</p>
              </div>
              <div className="text-center">
                <span className="text-3xl font-bold text-accent">500+</span>
                <p className="mt-1 text-sm text-muted-foreground">проектов</p>
              </div>
              <div className="text-center">
                <span className="text-3xl font-bold text-accent">5</span>
                <p className="mt-1 text-sm text-muted-foreground">лет гарантии</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
