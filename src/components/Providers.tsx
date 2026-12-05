"use client";

import { SessionProvider } from "next-auth/react";
import { CommerceProvider } from "@/lib/commerce";
import { Toaster } from "react-hot-toast";

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      <CommerceProvider>{children}</CommerceProvider>
      <Toaster position="top-right" toastOptions={{ duration: 3500, style: { borderRadius: "12px", padding: "12px 16px", fontSize: "14px" }, success: { iconTheme: { primary: "#16a34a", secondary: "#fff" } } }} />
    </SessionProvider>
  );
}
