import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import "./globals.css"

export const metadata: Metadata = {
  title: "Chatcliqr | AI Chatbot Builder for Business Automation",
  description:
    "Build, train, and deploy custom AI assistants that engage visitors, capture leads, and automate replies — no coding needed. Start your 7-day free trial today.",
  keywords:
    "AI chatbot builder, business automation, GPT-4o chatbot, no-code AI assistant, lead capture, customer support automation",
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              if (typeof window !== 'undefined' && window.ethereum) {
                try {
                  Object.defineProperty(window, 'ethereum', {
                    value: window.ethereum,
                    writable: false,
                    configurable: false
                  });
                } catch (e) {
                  // Silently ignore if property is already non-configurable
                }
              }
            `,
          }}
        />
      </head>
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        <Suspense fallback={null}>{children}</Suspense>
        <Analytics />
      </body>
    </html>
  )
}
