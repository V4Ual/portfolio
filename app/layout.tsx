import type React from "react"
import { Suspense } from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { ThemeProvider } from "@/components/theme-provider"
import { Toaster } from "@/components/ui/sonner"
import { PageProgressBar } from "@/components/PageProgressBar"
import { getBaseUrl } from "@/lib/utils"
import "./globals.css"

const _geist = Geist({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-geist-sans",
})
const _geistMono = Geist_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-geist-mono",
})

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
}

const baseUrl = getBaseUrl()

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: "Vishal Sharma | PERN Full-Stack Developer & Software Engineer",
    template: "%s | Vishal Sharma",
  },
  description:
    "Portfolio of Vishal Sharma, an experienced PERN Full-Stack Developer specializing in high-performance web applications, PostgreSQL, Express.js, React, Node.js, and Next.js.",
  keywords: [
    "Vishal Sharma",
    "Vishal Sharma Developer",
    "PERN Stack Developer",
    "Full-Stack Developer",
    "React Developer",
    "Next.js Engineer",
    "Node.js Backend Developer",
    "PostgreSQL Expert",
    "Web Application Architecture",
  ],
  authors: [{ name: "Vishal Sharma", url: baseUrl }],
  creator: "Vishal Sharma",
  publisher: "Vishal Sharma",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    title: "Vishal Sharma | PERN Full-Stack Developer Portfolio",
    description:
      "Explore full-stack web applications, scalable REST APIs, and modern frontend designs crafted with React, Next.js, Node.js, and PostgreSQL by Vishal Sharma.",
    siteName: "Vishal Sharma Portfolio",
    images: [
      {
        url: "/photo.png",
        width: 800,
        height: 1000,
        alt: "Vishal Sharma - PERN Full-Stack Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Vishal Sharma | PERN Full-Stack Developer",
    description:
      "Full-stack engineer specializing in PERN stack, Next.js, high-throughput backend APIs, and modern responsive user interfaces.",
    images: ["/photo.png"],
    creator: "@vishalsharma",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
        sizes: "32x32",
        type: "image/png",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
        sizes: "32x32",
        type: "image/png",
      },
    ],
    shortcut: "/icon.svg",
    apple: "/apple-icon.png",
  },
  verification: {
    google:
      process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ||
      "-VuMUnznkjDbco3yRl4Gpwrfa1VOucXNyBhNaqXHdtA",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${baseUrl}/#person`,
        "name": "Vishal Sharma",
        "jobTitle": "Full-Stack Developer",
        "description": "PERN stack developer specializing in PostgreSQL, Express.js, React, Node.js, and Next.js scalable web applications.",
        "url": baseUrl,
        "image": `${baseUrl}/photo.png`,
        "sameAs": [
          "https://github.com/V4Ual",
          "https://www.linkedin.com/in/vishal-sharma-6639a322a/"
        ],
        "knowsAbout": [
          "PERN Stack",
          "PostgreSQL",
          "Express.js",
          "React.js",
          "Node.js",
          "Next.js",
          "TypeScript",
          "RESTful APIs",
          "Database Architecture"
        ]
      },
      {
        "@type": "WebSite",
        "@id": `${baseUrl}/#website`,
        "url": baseUrl,
        "name": "Vishal Sharma - PERN Full-Stack Developer Portfolio",
        "publisher": {
          "@id": `${baseUrl}/#person`
        }
      }
    ]
  }

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${_geist.className} ${_geist.variable} ${_geistMono.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <Suspense fallback={null}>
            <PageProgressBar />
          </Suspense>
          {children}
          <Toaster richColors position="top-right" />
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}

