const stages = [
  {
    step: "01",
    title: "Заявка и замер",
    description: "Вы оставляете заявку, мы выезжаем на бесплатный замер и обсуждаем детали проекта.",
  },
  {
    step: "02",
    title: "Проектирование",
    description: "Разрабатываем проект с 3D-визуализацией, согласовываем материалы и цвет.",
  },
  {
    step: "03",
    title: "Договор и оплата",
    description: "Подписываем договор с фиксированной ценой и сроками. Предоплата 50%.",
  },
  {
    step: "04",
    title: "Производство",
    description: "Изготавливаем изделие на нашей фабрике, контроль качества на каждом этапе.",
  },
  {
    step: "05",
    title: "Монтаж и сдача",
    description: "Профессиональный монтаж, приёмка работы, оплата остатка. Гарантия 5 лет.",
  },
]

export function StagesSection() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <h2 className="text-center text-3xl font-bold text-foreground md:text-4xl">
          Этапы работы
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-muted-foreground">
          От заявки до готового изделия - прозрачный процесс
        </p>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-5">
          {stages.map((stage) => (
            <article
              key={stage.step}
              className="relative flex flex-col rounded-lg border border-border bg-card p-6 transition-shadow hover:shadow-md"
            >
              <span className="text-3xl font-bold text-accent/30">
                {stage.step}
              </span>
              <h3 className="mt-3 text-lg font-semibold text-foreground">
                {stage.title}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                {stage.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
