import type { Metadata, Viewport } from "next"
import { Inter } from "next/font/google"

import "./globals.css"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

const _inter = Inter({ subsets: ["latin", "cyrillic"] })

export const metadata: Metadata = {
  title: "Беркен - Производство мебели и лестниц",
  description:
    "Беркен - производство мебели и лестниц на заказ. Двери, лестницы, мебель из натурального дерева высокого качества.",
}

export const viewport: Viewport = {
  themeColor: "#5C3520",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ru">
      <body className="font-sans antialiased">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  )
}
