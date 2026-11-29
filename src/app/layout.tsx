import type { Metadata, Viewport } from "next";
import "./globals.css";
import { ThemeProvider } from "@/context/ThemeContext";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#06090e",
};

export const metadata: Metadata = {
  title: "MES HSS Mannarkkad — A Legacy of Learning. A Future of Possibilities.",
  description: "Official digital portfolio of M.E.S. Higher Secondary School, Mannarkkad, Palakkad, Kerala. School Code: 21104 | HSE Code: 9055. Premier government-aided institution committed to academic brilliance, scientific innovation, and holistic civic education.",
  keywords: [
    "MES HSS Mannarkkad",
    "MES Higher Secondary School Mannarkkad",
    "School Code 21104",
    "HSE Code 9055",
    "Mannarkkad School",
    "Palakkad Schools Kerala",
    "Kerala State Board",
    "Higher Secondary Science Commerce Humanities",
    "Little KITES Mannarkkad"
  ],
  authors: [{ name: "MES Higher Secondary School Mannarkkad" }],
  openGraph: {
    title: "MES HSS Mannarkkad — Excellence in Education",
    description: "A Legacy of Learning. A Future of Possibilities. Premier Aided Higher Secondary School in Mannarkkad, Palakkad.",
    type: "website",
    locale: "en_IN",
    siteName: "MES HSS Mannarkkad",
  },
  robots: "index, follow",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth" suppressHydrationWarning>
      <body className="antialiased selection:bg-emerald-500 selection:text-white">
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
