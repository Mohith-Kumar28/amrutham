import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CartSidebar from "@/components/layout/CartSidebar";

export const metadata: Metadata = {
  title: "Amrutham - Authentic Homemade Village Products | Traditional Pickles, Powders & Ghee",
  description: "Experience the authentic taste of village-made products. Premium homemade pickles, traditional spice powders, pure honey, desi ghee, and instant mixes made with grandmother's recipes. 100% natural and chemical-free.",
  keywords: [
    "homemade pickles",
    "village products",
    "traditional Indian food",
    "authentic spices",
    "natural honey",
    "pure ghee",
    "organic pickles",
    "grandmother's recipes",
    "artisan food",
    "chemical-free",
  ],
  authors: [{ name: "Amrutham" }],
  openGraph: {
    title: "Amrutham - Authentic Homemade Village Products",
    description: "Premium homemade pickles, powders, honey & ghee from our village",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased" suppressHydrationWarning>
        <Header />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
        <CartSidebar />
      </body>
    </html>
  );
}
