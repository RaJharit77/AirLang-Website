import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "next-themes";
import { AmbientBackground } from "@/components/ambient-background";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://airlang-official-website.vercel.app"),
  title: "AirLang — Simple comme respirer",
  description:
    "AirLang est un langage lisible, à typage progressif, qui se compile en C puis en binaire natif.",
  keywords: ["AirLang", "langage de programmation", "compilateur", "Rust", "C"],
  openGraph: {
    title: "AirLang — Simple comme respirer",
    description: "Léger comme l’air. Lisible par design. Compilé en natif.",
    locale: "fr_FR",
    type: "website",
    url: "/",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fr"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <AmbientBackground fixed />
          <div className="relative z-10 flex min-h-full flex-1 flex-col">{children}</div>
        </ThemeProvider>
      </body>
    </html>
  );
}
