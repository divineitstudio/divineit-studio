import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import { Navbar } from "@/components/page-component/Navbar";
import Footer from "@/components/page-component/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "DivineIT | Software House & Tech Partner",
    template: "%s | DivineIT"
  },
  description: "Transformasikan ide inovatif dan bisnismu menjadi produk digital premium. Spesialisasi pengembangan Landing Page high-conversion, Cross-Platform Mobile Apps, dan sistem platform kompetisi.",
  keywords: ["Software House Malang", "DivineIT", "Jasa Pembuatan Website", "Mobile App Developer", "NextJS Developer Indonesia", "Tech Agency East Java"],
  authors: [{ name: "DivineIT Team", url: "https://divineit-studio.vercel.app/" }],
  creator: "DivineIT",
  openGraph: {
    title: "DivineIT | Premium Software House & Tech Partner",
    description: "Architecting high-end digital solutions, custom platforms, and robust mobile ecosystems.",
    url: "https://divineit-studio.vercel.app/",
    siteName: "DivineIT",
    locale: "id_ID",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "DivineIT | Premium Software House & Tech Partner",
    description: "Architecting high-end digital solutions, custom platforms, and robust mobile ecosystems.",
  },
  robots: {
    index: true,
    follow: true,
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col relative overflow-x-hidden pt-20">
        <Navbar />
        <AnimatedGridPattern
          numSquares={30}
          maxOpacity={0.07}
          duration={3}
          repeatDelay={1}
          className="[mask-image:radial-gradient(800px_circle_at_center,white,transparent)] inset-0 h-full skew-y-12 fill-purple-500/10 stroke-purple-500/10"
        />
        {children}
        <Footer />
      </body>
    </html>
  );
}
