import type { Metadata } from "next";
import "./globals.css";
import Footer from "@/Componats/Footer/Footer";
import Navbar from "@/Componats/Navbar/Navbar";
import Providers from "@/components/Providers";
import { cn } from "@/lib/utils";
import { getAllCategories } from "@/api/services/routmisr.service";
import ToastProvider from "@/Componats/Shared/ToastProvider";

export const metadata: Metadata = {
  title: "FreshCart",
  description: "Your one-stop destination for quality products",
};

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const categories = await getAllCategories({ limit: 10 });
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={cn(
        "h-full",
        "antialiased",
        "font-sans",
      )}
    >
      <body className="min-h-full bg-white text-black" suppressHydrationWarning>
        <Providers>
          <Navbar />
          <ToastProvider>
            {children}
          </ToastProvider>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
