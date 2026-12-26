import type { Metadata } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import { pageMetadata, siteUrl } from "@/lib/seo";
import "./globals.css";

const fraunces = localFont({
  src: [
    { path: "../fonts/fraunces/fraunces-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../fonts/fraunces/fraunces-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "../fonts/fraunces/fraunces-latin-600-normal.woff2", weight: "600", style: "normal" },
    { path: "../fonts/fraunces/fraunces-latin-400-italic.woff2", weight: "400", style: "italic" },
    { path: "../fonts/fraunces/fraunces-latin-500-italic.woff2", weight: "500", style: "italic" },
  ],
  variable: "--font-fraunces",
  display: "swap",
});

const figtree = localFont({
  src: [
    { path: "../fonts/figtree/figtree-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../fonts/figtree/figtree-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "../fonts/figtree/figtree-latin-600-normal.woff2", weight: "600", style: "normal" },
    { path: "../fonts/figtree/figtree-latin-700-normal.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-figtree",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  ...pageMetadata({
    title: "Atena Safari — Product Design Lead",
    description:
      "Atena Safari, Product Design Lead. Istanbul, Türkiye · Open to remote (EMEA/Global). Case studies in marketplace and fintech product design.",
    path: "/",
  }),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${figtree.variable} h-full antialiased`}>
      <body className="relative flex min-h-full flex-col">
        <Script id="enable-js" strategy="beforeInteractive">
          {`document.documentElement.classList.add("js")`}
        </Script>
        {children}
      </body>
    </html>
  );
}
