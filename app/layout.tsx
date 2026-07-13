import type { Metadata, Viewport } from "next";
import { Noto_Sans_SC, JetBrains_Mono } from "next/font/google";
import localFont from "next/font/local";
import { SmoothScroll } from "@/components/SmoothScroll";
import "./globals.css";

// Self-hosted variable font (wght 200-700, latin subset). Local files let
// next/font read real metrics and emit a proper size-adjusted fallback,
// which the Google Fonts pipeline cannot do for this font yet.
const mozillaText = localFont({
  variable: "--font-mozilla-text",
  src: "./fonts/MozillaText.woff2",
  weight: "200 700",
});

const notoSansSC = Noto_Sans_SC({
  variable: "--font-noto-sans-sc",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://2ou.me"),
  title: "KonvSuu",
  description:
    "A quiet engineering record for frontend tooling, open source, and the parts still being learned.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "KonvSuu",
    description:
      "A quiet engineering record for frontend tooling, open source, and the parts still being learned.",
    url: "/",
    siteName: "KonvSuu",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "KonvSuu",
    description:
      "A quiet engineering record for frontend tooling, open source, and the parts still being learned.",
  },
  robots: {
    index: true,
    follow: true,
  },
  creator: "KonvSuu",
  icons: {
    icon: "/monochrome.svg",
    apple: "/monochrome.svg",
  },
};

export const viewport: Viewport = {
  themeColor: "#161719",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${mozillaText.variable} ${notoSansSC.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-dvh bg-background text-foreground font-sans antialiased">
        <SmoothScroll>
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
