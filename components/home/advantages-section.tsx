import { ShieldCheck, TreePine, Ruler, Clock, Users, Award } from "lucide-react"

const advantages = [
  {
    icon: TreePine,
    title: "Натуральное дерево",
    description: "Используем только качественный массив дуба, ясеня, сосны и берёзы",
  },
  {
    icon: Ruler,
    title: "Индивидуальные размеры",
    description: "Изготавливаем изделия по вашим размерам и эскизам",
  },
  {
    icon: ShieldCheck,
    title: "Гарантия 5 лет",
    description: "Даём расширенную гарантию на все наши изделия",
  },
  {
    icon: Clock,
    title: "Точные сроки",
    description: "Соблюдаем сроки и фиксируем их в договоре",
  },
  {
    icon: Users,
    title: "Опытная команда",
    description: "Наши мастера работают с деревом более 10 лет",
  },
  {
    icon: Award,
    title: "Своё производство",
    description: "Полный цикл производства на собственной фабрике",
  },
]

export function AdvantagesSection() {
  return (
    <section className="bg-card py-20">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <h2 className="text-center text-3xl font-bold text-foreground md:text-4xl">
          Наши преимущества
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-muted-foreground">
          Почему клиенты выбирают именно нас
        </p>

        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {advantages.map((item) => (
            <article
              key={item.title}
              className="flex flex-col items-center rounded-lg border border-border bg-background p-8 text-center transition-shadow hover:shadow-md"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                <item.icon className="h-7 w-7 text-primary" />
              </div>
              <h3 className="mt-5 text-lg font-semibold text-foreground">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
