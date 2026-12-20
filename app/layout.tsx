import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import { Nunito, Space_Mono } from "next/font/google";
import "./globals.css";

const nunito = Nunito({
  subsets: ["latin"],
  weight: ["400", "900"],
  variable: "--font-nunito",
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-space-mono",
});

const siteDescription =
  "UTOPIA — TECHNO & HOUSE PARTY。2027/1/21 Thu 20:00〜1:00 @KIETH FLACK 1F。GUEST DJ cay horiuchi。CHARGE FREE! (1Drink Order)";

export const viewport: Viewport = {
  themeColor: "#9e2531",
};

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host =
    requestHeaders.get("x-forwarded-host") ??
    requestHeaders.get("host") ??
    "localhost:3000";
  const protocol =
    requestHeaders.get("x-forwarded-proto") ??
    (host.startsWith("localhost") ? "http" : "https");
  const origin = `${protocol}://${host}`;

  return {
    title: "UTOPIA — 2027/1/21 GUEST DJ cay horiuchi",
    description: siteDescription,
    metadataBase: new URL(origin),
    openGraph: {
      title: "UTOPIA — 2027/1/21 GUEST DJ cay horiuchi",
      description: siteDescription,
      images: [`${origin}/images/utopia20270121_insta.png`],
      type: "website",
      locale: "ja_JP",
    },
    twitter: {
      card: "summary_large_image",
      title: "UTOPIA — 2027/1/21 GUEST DJ cay horiuchi",
      description: siteDescription,
      images: [`${origin}/images/utopia20270121_insta.png`],
    },
    icons: {
      icon: [{ url: "/favicon.svg?v=utopia-u", type: "image/svg+xml" }, { url: "/favicon.ico", sizes: "any" }],
      shortcut: "/favicon.svg?v=utopia-u",
      apple: "/apple-touch-icon.png",
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ja"
      className={`${nunito.variable} ${spaceMono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
