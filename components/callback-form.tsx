"use client"

import { useState } from "react"
import { Phone, User } from "lucide-react"

export function CallbackForm() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="callback" className="bg-primary py-20">
      <div className="mx-auto max-w-2xl px-4 text-center lg:px-8">
        <h2 className="text-3xl font-bold text-primary-foreground md:text-4xl">
          Заказать звонок
        </h2>
        <p className="mt-4 text-primary-foreground/70">
          Оставьте ваши данные и мы перезвоним в течение 15 минут
        </p>

        {submitted ? (
          <div className="mt-10 rounded-lg bg-card p-8">
            <p className="text-lg font-semibold text-foreground">
              Спасибо за заявку!
            </p>
            <p className="mt-2 text-muted-foreground">
              Мы свяжемся с вами в ближайшее время.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-10 flex flex-col gap-4">
            <div className="relative">
              <User className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                name="name"
                placeholder="Ваше имя"
                required
                className="w-full rounded-md border border-border bg-card py-3.5 pl-12 pr-4 text-foreground placeholder:text-muted-foreground transition-colors focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30"
              />
            </div>
            <div className="relative">
              <Phone className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
              <input
                type="tel"
                name="phone"
                placeholder="+7 (___) ___-__-__"
                required
                className="w-full rounded-md border border-border bg-card py-3.5 pl-12 pr-4 text-foreground placeholder:text-muted-foreground transition-colors focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30"
              />
            </div>
            <button
              type="submit"
              className="rounded-md bg-accent px-6 py-3.5 text-sm font-semibold text-accent-foreground transition-all hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 active:scale-[0.98]"
            >
              Заказать звонок
            </button>
          </form>
        )}
      </div>
    </section>
  )
}
