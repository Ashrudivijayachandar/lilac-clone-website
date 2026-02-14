import type { Metadata } from "next";
import { Poppins, Inter } from "next/font/google";
import "./globals.css";

const poppins = Poppins({ 
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-poppins"
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter"
});

export const metadata: Metadata = {
  title: "Dr. Maya Reynolds | Anxiety & Trauma Therapy Santa Monica",
  description: "Licensed clinical psychologist in Santa Monica offering therapy for anxiety, trauma, and burnout. CBT, EMDR, and mindfulness-based treatment.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${poppins.variable} ${inter.variable}`}>
      <body className={poppins.className}>{children}</body>
    </html>
  );
}
