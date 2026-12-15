import type { Metadata } from "next";
import { Bricolage_Grotesque } from "next/font/google";
import { BUSINESS_NAME } from "@/lib/options";
import "./globals.css";

const font = Bricolage_Grotesque({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: BUSINESS_NAME,
  description: "Pick your style and request an appointment.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={font.className}>{children}</body>
    </html>
  );
}
