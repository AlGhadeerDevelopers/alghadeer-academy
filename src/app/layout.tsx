import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Al Ghadeer Academy — 3D Liquid Glass IT & Typing Portal",
  description: "Official Training, English Typing Exam & QR-Verified Certification Portal of Al Ghadeer Digital Services (SMC-PRIVATE) LIMITED.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased bg-[#f4f7f6] text-slate-900 dark:bg-[#070d12] dark:text-slate-100 transition-colors duration-300">{children}</body>
    </html>
  );
}
