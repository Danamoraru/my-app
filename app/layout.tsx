import type { Metadata } from "next";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import "./globals.css";

export const metadata: Metadata = {
  title: "Beauty Store",
  description: "Magazin online de cosmetice",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ro">
      <body className="min-h-screen bg-[linear-gradient(180deg,#fff7fb_0%,#fafafa_34%,#f5f5f5_100%)] font-sans text-neutral-950 antialiased">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
