import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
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
  title: {
    default: "Zephyr Nexura Landscaping",
    template: "%s | Zephyr Nexura Landscaping",
  },
  description:
    "Fictitious landscaping company based in Port Nexura, Florida. Lawn care, irrigation, and planting. Residential, commercial, and industrial service across Pasco, Hillsborough, Pinellas, and Hernando counties.",
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
    },
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <Header />
        {children}
        <Footer />
        <Script
          src="https://jljxqdhhruibdczmfygo.supabase.co/functions/v1/widget?loader=1"
          strategy="afterInteractive"
          data-install-id="inst_baca4a7a81ad4dcc925efcf027623f87"
        />
      </body>
    </html>
  );
}
