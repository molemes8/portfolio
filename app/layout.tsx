import type { Metadata, Viewport } from "next";
import "./globals.css";
import NavSidebar from "@/components/layout/NavSidebar";
import NavMobile from "@/components/layout/NavMobile";

export const metadata: Metadata = {
  title: "Matheus Lemes — Front-end Developer",
  description:
    "Desenvolvedor front-end focado em React, Next.js e TypeScript. Construo interfaces que resolvem problema de negócio real — não só bonitas, mas pensadas pra operação por trás delas.",
  keywords: [
    "front-end",
    "React",
    "Next.js",
    "TypeScript",
    "Tailwind CSS",
    "desenvolvedor",
    "Campo Grande",
    "Matheus Lemes",
  ],
  authors: [{ name: "Matheus Lemes", url: "https://github.com/4matheuslemes" }],
  creator: "Matheus Lemes",
  metadataBase: new URL("https://molemes.vercel.app"),
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "https://molemes.vercel.app",
    title: "Matheus Lemes — Front-end Developer",
    description:
      "Desenvolvedor front-end focado em React, Next.js e TypeScript. Construo interfaces que resolvem problema de negócio real.",
    siteName: "Matheus Lemes",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 627,
        alt: "Matheus Lemes — Desenvolvedor Front-End",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Matheus Lemes — Front-end Developer",
    description:
      "Desenvolvedor front-end focado em React, Next.js e TypeScript.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#0b1120",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <head>
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
      </head>
      <body>
        <div className="app-layout">
          {/* Desktop sidebar */}
          <NavSidebar />

          {/* Mobile top bar */}
          <NavMobile />

          {/* Main content */}
          <main className="app-main" id="main-content" tabIndex={-1}>
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
