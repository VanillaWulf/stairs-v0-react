"use client"

import { useState } from "react"
import { User, Phone, MessageSquare, Paperclip, ChevronDown } from "lucide-react"

const orderTypes = [
  "Кухня на заказ",
  "Шкаф / Гардеробная",
  "Мебель для ванной",
  "Стеллаж / Полки",
  "Стол / Столешница",
  "Другое",
]

export function FurnitureOrderForm() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section className="rounded-xl border border-border bg-card p-8 md:p-12">
      <h2 className="text-2xl font-bold text-foreground md:text-3xl">
        Оставить заявку на мебель
      </h2>
      <p className="mt-2 text-muted-foreground">
        Расскажите о вашем проекте и мы подготовим расчёт стоимости
      </p>

      {submitted ? (
        <div className="mt-8 rounded-lg bg-primary/5 p-8 text-center">
          <p className="text-lg font-semibold text-foreground">
            Спасибо за заявку!
          </p>
          <p className="mt-2 text-muted-foreground">
            Мы свяжемся с вами в ближайшее время для уточнения деталей.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
          <div className="relative">
            <User className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              name="name"
              placeholder="Ваше имя"
              required
              className="w-full rounded-md border border-border bg-background py-3.5 pl-12 pr-4 text-foreground placeholder:text-muted-foreground transition-colors focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30"
            />
          </div>
          <div className="relative">
            <Phone className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
            <input
              type="tel"
              name="phone"
              placeholder="+7 (___) ___-__-__"
              required
              className="w-full rounded-md border border-border bg-background py-3.5 pl-12 pr-4 text-foreground placeholder:text-muted-foreground transition-colors focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30"
            />
          </div>
          <div className="relative md:col-span-2">
            <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
            <select
              name="type"
              required
              defaultValue=""
              className="w-full appearance-none rounded-md border border-border bg-background py-3.5 pl-4 pr-10 text-foreground transition-colors focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30"
            >
              <option value="" disabled className="text-muted-foreground">
                Что заказываете?
              </option>
              {orderTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>
          <div className="relative md:col-span-2">
            <label className="flex cursor-pointer items-center gap-3 rounded-md border border-dashed border-border bg-background px-4 py-3.5 text-sm text-muted-foreground transition-colors hover:border-accent focus-within:border-accent focus-within:ring-2 focus-within:ring-accent/30">
              <Paperclip className="h-5 w-5 shrink-0" />
              <span>Прикрепить файл (эскиз, фото, чертёж)</span>
              <input type="file" name="attachment" className="sr-only" />
            </label>
          </div>
          <div className="relative md:col-span-2">
            <MessageSquare className="absolute left-4 top-4 h-5 w-5 text-muted-foreground" />
            <textarea
              name="comment"
              placeholder="Комментарий к заказу"
              rows={4}
              className="w-full resize-none rounded-md border border-border bg-background py-3.5 pl-12 pr-4 text-foreground placeholder:text-muted-foreground transition-colors focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30"
            />
          </div>
          <div className="md:col-span-2">
            <button
              type="submit"
              className="w-full rounded-md bg-accent px-6 py-3.5 text-sm font-semibold text-accent-foreground transition-all hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 active:scale-[0.98] md:w-auto"
            >
              Отправить заявку
            </button>
          </div>
        </form>
      )}
    </section>
  )
}
