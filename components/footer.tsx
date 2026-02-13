import Link from "next/link"
import { Phone, Mail } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t border-border bg-primary text-primary-foreground">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-4 py-10 md:flex-row md:justify-between lg:px-8">
        <div className="flex flex-col items-center gap-2 md:items-start">
          <span className="text-lg font-bold tracking-tight">БЕРКЕН</span>
          <p className="text-sm text-primary-foreground/70">
            Производство мебели и лестниц
          </p>
        </div>

        <div className="flex flex-col items-center gap-3 md:items-end">
          <a
            href="tel:+79001234567"
            className="flex items-center gap-2 text-sm transition-opacity hover:opacity-80 focus:outline-none focus:underline"
          >
            <Phone className="h-4 w-4" />
            +7 (900) 123-45-67
          </a>
          <a
            href="mailto:info@berken.ru"
            className="flex items-center gap-2 text-sm transition-opacity hover:opacity-80 focus:outline-none focus:underline"
          >
            <Mail className="h-4 w-4" />
            info@berken.ru
          </a>
        </div>
      </div>

      <div className="border-t border-primary-foreground/20">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-4 text-xs text-primary-foreground/60 md:flex-row lg:px-8">
          <span>
            &copy; {new Date().getFullYear()} Беркен. Все права защищены.
          </span>
          <Link
            href="/privacy"
            className="transition-opacity hover:opacity-80 hover:underline focus:outline-none focus:underline"
          >
            Политика конфиденциальности
          </Link>
        </div>
      </div>
    </footer>
  )
}
