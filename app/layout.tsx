import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import Navbar from "@/components/navbar"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "IEEE Computer Society UM Student Branch",
  description: "Official website of the IEEE Computer Society University of Malaya Student Branch",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Navbar />
        <main>{children}</main>
        <footer className="bg-[#1a1f2e] py-4 text-center text-sm text-gray-400">
          2025 committee website. No longer updated.
        </footer>
      </body>
    </html>
  )
}
