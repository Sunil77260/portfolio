import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/layout/ThemeProvider";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Sunil Bishnoi — Frontend Developer",
  description:
    "Frontend Developer with 4+ years of experience building scalable React applications using TypeScript, Material UI, Tailwind, Zustand, and RxJS.",
  keywords: [
    "Sunil Bishnoi",
    "Frontend Developer",
    "React",
    "TypeScript",
    "Next.js",
    "Tailwind CSS",
  ],
  authors: [{ name: "Sunil Bishnoi", url: "https://github.com/Sunil77260" }],
  openGraph: {
    title: "Sunil Bishnoi — Frontend Developer",
    description:
      "Building scalable, performant and beautiful web applications.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sunil Bishnoi — Frontend Developer",
    description: "Building scalable, performant and beautiful web applications.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
