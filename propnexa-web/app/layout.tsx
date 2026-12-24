import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/general/Navbar";
import Footer from "@/components/general/Footer";
import icon from "lucide-react/icons/";
import { Suspense } from "react";
import { Toaster } from "@/components/ui/sonner";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
title: "PropNexa | Buy, Sell & Rent Property",
description: "Buy, sell and rent property with PropNexa.",
 icons: {
    icon: "/logo.svg",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="font-sans antialiased">
       <Suspense fallback={<div className="h-16" />}>
        <Navbar />
       </Suspense>
        {children}
       
        <Footer />
        <Toaster richColors position="top-right" duration={2000} />
        </body>
    </html>
  );
}
