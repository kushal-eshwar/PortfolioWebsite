import type React from "react"
import type { Metadata } from "next"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
export const metadata: Metadata = {
  title: "Kushal Gudibandi | AI/ML Engineer",
  description:
    "Portfolio of Kushal Eshwar Reddy Gudibandi - AI/ML Engineer specializing in Agentic AI, LLMs, RAG, Computer Vision, and ML infrastructure",
  generator: "v0.app",
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      {/* <body className="font-sans antialiased bg-background text-foreground">
        {children}
        <Analytics />
      </body> */}
      <body 
  className="font-sans antialiased bg-background text-foreground"
  style={{
     backgroundImage: `url('/PortfolioWebsite/hero-bg.jpg')`,
    backgroundSize: 'cover',
    backgroundAttachment: 'fixed',
    backgroundPosition: 'center',
  }}
>
     {children}
        <Analytics />
</body>
    </html>
  )
}
