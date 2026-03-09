import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  title: "Finacle | Smart Banking & Investment Platform",
  description: "Finacle is a modern online banking and investment platform trusted by 2M+ customers across 80+ countries. Open an account, invest smarter, and manage your wealth from anywhere in the world.",
  keywords: "online banking, investment platform, savings account, business account, personal loan, crypto investment, wealth management, fintech",
  authors: [{ name: "Finacle" }],
  creator: "Finacle",
  openGraph: {
    title: "Finacle | Smart Banking & Investment Platform",
    description: "Trusted by 2M+ customers worldwide. Save, invest, and grow your wealth with Finacle.",
    type: "website",
    locale: "en_US",
    siteName: "Finacle",
  },
  twitter: {
    card: "summary_large_image",
    title: "Finacle | Smart Banking & Investment Platform",
    description: "Trusted by 2M+ customers worldwide. Save, invest, and grow your wealth with Finacle.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
