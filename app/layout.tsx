import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Noto_Sans_SC, JetBrains_Mono } from "next/font/google";
import { SmoothScroll } from "@/components/SmoothScroll";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500"],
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
  title: {
    default: "KonvSuu",
    template: "%s - KonvSuu",
  },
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
    locale: "zh_CN",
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
  themeColor: "#0b0b0b",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="zh-CN"
      className={`${spaceGrotesk.variable} ${notoSansSC.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-background text-foreground font-sans antialiased">
        <SmoothScroll>
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
