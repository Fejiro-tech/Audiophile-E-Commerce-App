"use client";

import { ConvexProvider, ConvexReactClient } from "convex/react";
import { api } from "@/convex/_generated/api";
import { AppProvider } from "@/context/AppContext";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import "./globals.css";
import { Manrope } from "next/font/google";

const convex = new ConvexReactClient(process.env.NEXT_PUBLIC_CONVEX_URL!);

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${manrope.className} antialiased flex flex-col min-h-screen`}>
        <ConvexProvider client={convex}>
          <AppProvider>
            <div className="z-200 relative">
              <Navbar />
            </div>
            <div className="z-10 grow">{children}</div>
            <Footer />
          </AppProvider>
        </ConvexProvider>
      </body>
    </html>
  );
}
