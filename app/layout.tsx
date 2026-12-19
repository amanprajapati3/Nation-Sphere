import type { Metadata } from "next";
import { EB_Garamond } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/header/Header";
import Footer from "@/components/layout/footer/Footer";
import { Suspense } from "react";
import SmoothScroll from "@/components/common/SmoothScroll";

const ebGaramond = EB_Garamond({
  subsets: ["latin"],
  variable: "--font-eb-garamond",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Nation Sphere",
  description: "Nation Sphere",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${ebGaramond.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <SmoothScroll/>
        <Suspense fallback={<div aria-hidden="true" className="h-[72px] bg-[#0B1F3D] lg:h-[84px]" />}>
          <Header />
        </Suspense>
        {children}
        <Footer/>
        </body>
    </html>
  );
}
