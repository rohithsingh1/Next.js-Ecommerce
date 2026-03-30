import type { Metadata } from "next";
import { Inter } from 'next/font/google';
import '@/assets/styles/globals.css';

const inter = Inter({ subsets: [ 'latin' ] });

export const metadata: Metadata = {
  title: "Prostate",
  description: "A modern store built with Next.js, ShadCN, and Prisma.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en" suppressHydrationWarning
      className={ `${inter.className}` }
    >
      <body className="min-h-full flex flex-col">{ children }</body>
    </html>
  );
}
