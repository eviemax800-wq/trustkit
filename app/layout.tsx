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
  title: "TrustKit - Collect & Display Social Proof That Converts",
  description: "Beautiful testimonial widgets for your website. Collect, manage, and showcase customer reviews in minutes.",
  keywords: ["testimonials", "reviews", "social proof", "customer feedback", "widgets"],
  authors: [{ name: "TrustKit" }],
  openGraph: {
    title: "TrustKit - Social Proof Made Simple",
    description: "Beautiful testimonial widgets for your website",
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
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
