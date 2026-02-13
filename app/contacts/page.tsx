import type { Metadata } from "next"
import { MapPin, Phone, Mail, Clock } from "lucide-react"

export const metadata: Metadata = {
  title: "Контакты - Беркен",
  description: "Контактная информация компании Беркен. Адрес, телефон, режим работы.",
}

const contactInfo = [
  {
    icon: MapPin,
    label: "Адрес",
    value: "г. Екатеринбург, ул. Мебельщиков, 15",
    href: undefined,
  },
  {
    icon: Phone,
    label: "Телефон",
    value: "+7 (900) 123-45-67",
    href: "tel:+79001234567",
  },
  {
    icon: Mail,
    label: "Электронная почта",
    value: "info@berken.ru",
    href: "mailto:info@berken.ru",
  },
  {
    icon: Clock,
    label: "Режим работы",
    value: "Пн-Пт: 9:00 - 18:00, Сб: 10:00 - 15:00",
    href: undefined,
  },
]

export default function ContactsPage() {
  return (
    <main className="py-16">
      <div className="mx-auto max-w-3xl px-4 lg:px-8">
        <h1 className="text-center text-3xl font-bold text-foreground md:text-4xl">
          Контакты
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-center text-muted-foreground">
          Свяжитесь с нами удобным для вас способом
        </p>

        <div className="mt-12 flex flex-col gap-6">
          {contactInfo.map((item) => {
            const content = (
              <div className="flex items-start gap-5 rounded-lg border border-border bg-card p-6 transition-shadow hover:shadow-md">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10">
                  <item.icon className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h2 className="text-sm font-medium text-muted-foreground">
                    {item.label}
                  </h2>
                  <p className="mt-1 text-lg font-semibold text-foreground">
                    {item.value}
                  </p>
                </div>
              </div>
            )

            if (item.href) {
              return (
                <a
                  key={item.label}
                  href={item.href}
                  className="block transition-opacity focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 rounded-lg"
                >
                  {content}
                </a>
              )
            }

            return <div key={item.label}>{content}</div>
          })}
        </div>
      </div>
    </main>
  )
}
