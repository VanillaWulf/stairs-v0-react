import Image from "next/image"
import Link from "next/link"

export function HeroSection() {
  return (
    <section className="relative flex min-h-[70vh] items-center overflow-hidden">
      <Image
        src="/images/hero.jpg"
        alt="Деревянная лестница в интерьере"
        fill
        className="object-cover"
        priority
      />
      <div className="absolute inset-0 bg-foreground/60" />
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-20 lg:px-8">
        <h1 className="max-w-2xl text-balance text-4xl font-bold leading-tight text-card md:text-5xl lg:text-6xl">
          Мебель и лестницы из натурального дерева
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-card/80">
          Производим двери, лестницы и мебель на заказ. Качественные материалы,
          ручная работа, индивидуальный подход к каждому клиенту.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Link
            href="/catalog"
            className="inline-flex items-center rounded-md bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground transition-all hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 active:scale-[0.98]"
          >
            Смотреть каталог
          </Link>
          <a
            href="#callback"
            className="inline-flex items-center rounded-md border border-card/40 bg-card/10 px-6 py-3 text-sm font-semibold text-card backdrop-blur-sm transition-all hover:bg-card/20 focus:outline-none focus:ring-2 focus:ring-card/40 focus:ring-offset-2 active:scale-[0.98]"
          >
            Заказать звонок
          </a>
        </div>
      </div>
    </section>
  )
}
