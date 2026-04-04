import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "AEROX — Step Into the Future",
  description: "Limited Edition Premium Sneakers. Engineered for those who refuse to blend in.",
  keywords: ["sneakers", "premium", "limited edition", "aerox", "footwear"],
  authors: [{ name: "AEROX" }],
  openGraph: {
    title: "AEROX — Step Into the Future",
    description: "Limited Edition Premium Sneakers",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
