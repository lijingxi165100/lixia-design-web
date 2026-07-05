import type { Metadata } from "next";
import { GoogleAnalytics } from "@next/third-parties/google";
import { Footer } from "@/components/Footer";
import { SiteHeader } from "@/components/SiteHeader";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lixia Design",
  description: "Design consultancy portfolio and studio website.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="flex min-h-full flex-col" suppressHydrationWarning>
        <SiteHeader />
        {children}
        <Footer />
      </body>
      <GoogleAnalytics gaId="G-RQW07QFS90" />
    </html>
  );
}
