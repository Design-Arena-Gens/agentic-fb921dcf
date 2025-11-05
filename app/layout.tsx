import type { Metadata } from "next";
import "./globals.css";
import { Cairo } from "next/font/google";

const cairo = Cairo({ subsets: ["arabic", "latin"], weight: ["400", "600", "700", "800"], variable: "--font-cairo" });

export const metadata: Metadata = {
  title: "?????? ??? ???????",
  description: "???? 404 ???????? ?????? ??? ???????",
  metadataBase: new URL("https://agentic-fb921dcf.vercel.app"),
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className={cairo.variable}>
      <body>
        {children}
      </body>
    </html>
  );
}
