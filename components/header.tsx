"use client"

import Link from "next/link"
import Image from "next/image"
import { useState } from "react"
import { Menu, X, Phone } from "lucide-react"

const navLinks = [
  { href: "/", label: "Главная" },
  { href: "/catalog", label: "Каталог" },
  { href: "/furniture", label: "Мебель на заказ" },
  { href: "/portfolio", label: "Примеры работ" },
  { href: "/about", label: "О нас" },
  { href: "/contacts", label: "Контакты" },
]

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-card">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 lg:px-8">
        <Link href="/" className="flex items-center gap-3 transition-opacity hover:opacity-80">
          <Image
            src="/images/logo.jpg"
            alt="Беркен"
            width={48}
            height={48}
            className="rounded"
          />
          <span className="text-xl font-bold tracking-tight text-primary">БЕРКЕН</span>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Основная навигация">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-foreground transition-colors hover:text-accent focus:text-accent focus:outline-none"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <a
          href="tel:+79001234567"
          className="hidden items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-accent lg:flex"
        >
          <Phone className="h-4 w-4" />
          +7 (900) 123-45-67
        </a>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex items-center justify-center rounded-md p-2 text-foreground transition-colors hover:bg-secondary focus:bg-secondary focus:outline-none lg:hidden"
          aria-label={menuOpen ? "Закрыть меню" : "Открыть меню"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-border bg-card lg:hidden">
          <nav className="mx-auto flex max-w-7xl flex-col px-4 py-4" aria-label="Мобильная навигация">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-md px-3 py-3 text-sm font-medium text-foreground transition-colors hover:bg-secondary hover:text-accent focus:bg-secondary focus:outline-none"
              >
                {link.label}
              </Link>
            ))}
            <a
              href="tel:+79001234567"
              className="mt-3 flex items-center gap-2 rounded-md px-3 py-3 text-sm font-semibold text-primary transition-colors hover:bg-secondary"
            >
              <Phone className="h-4 w-4" />
              +7 (900) 123-45-67
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}
