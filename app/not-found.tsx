import Link from "next/link"

export default function NotFound() {
  return (
    <main className="flex min-h-[60vh] flex-col items-center justify-center px-4 py-20 text-center">
      <span className="text-8xl font-bold text-accent/20 md:text-9xl">404</span>
      <h1 className="mt-4 text-3xl font-bold text-foreground md:text-4xl">
        Страница не найдена
      </h1>
      <p className="mt-4 max-w-md text-muted-foreground">
        К сожалению, запрашиваемая страница не существует. Возможно, она была
        удалена или вы указали неверный адрес.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-all hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 active:scale-[0.98]"
      >
        Вернуться на главную
      </Link>
    </main>
  )
}
