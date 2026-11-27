import type { Metadata } from "next";
import "./globals.css";
import { ProgressProvider } from "@/components/ProgressContext";
import { LogoIntroOverlay } from "@/components/LogoIntroOverlay";

export const metadata: Metadata = {
  title: "Beyond LeetCode — Four-Day Algorithmic Workshop",
  description:
    "Open self-paced reconstruction of the four-day Beyond LeetCode workshop: Two Pointers, Sliding Window, Running Totals, and Binary Search on the Answer.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark h-full antialiased">
      <body className="min-h-full flex flex-col bg-[#0b0d11] text-gray-100">
        <LogoIntroOverlay />
        <ProgressProvider>{children}</ProgressProvider>
      </body>
    </html>
  );
}
