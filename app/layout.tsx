import type { Metadata } from "next";
import { Inter, Space_Grotesk, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/projects";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const display = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});
const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${site.name} · ${site.role}`,
  description: site.metaDescription,
  openGraph: {
    title: `${site.name} · ${site.role}`,
    description: site.metaDescription,
    type: "website",
    images: [{ url: "https://edison-portafolio.web.app/shots/cajamaestra.png" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} · ${site.role}`,
    description: site.metaDescription,
    images: ["https://edison-portafolio.web.app/shots/cajamaestra.png"],
  },
  icons: {
    icon: "data:image/svg+xml,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20100%20100'%3E%3Crect%20width='100'%20height='100'%20rx='22'%20fill='%236a5cff'/%3E%3Ctext%20x='50'%20y='72'%20font-size='60'%20text-anchor='middle'%20fill='white'%20font-family='Arial'%20font-weight='bold'%3EE%3C/text%3E%3C/svg%3E",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className={`${inter.variable} ${display.variable} ${mono.variable}`}>
      <body className="bg-bg font-sans text-txt antialiased">
        {children}
        {/* Google Analytics — panel único de Edison (G-EHCNBLPETL) */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-EHCNBLPETL" />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','G-EHCNBLPETL');`,
          }}
        />
      </body>
    </html>
  );
}
