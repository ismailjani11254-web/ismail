import type { Metadata } from "next";
import { Exo_2, Orbitron, Poppins } from "next/font/google";
import "./globals.css";
import "locomotive-scroll/dist/locomotive-scroll.css";

import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";

const orbitron = Orbitron({
  variable: "--font-orbitron",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const exo2 = Exo_2({
  variable: "--font-exo2",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const description =
  "ISA is a future-forward creative framework for immersive web, 3D, and motion-led experiences.";

export const metadata: Metadata = {
  title: {
    default: "ISA",
    template: "%s — ISA",
  },
  description,
  openGraph: {
    title: "ISA",
    description,
    type: "website",
    siteName: "ISA",
  },
  twitter: {
    card: "summary_large_image",
    title: "ISA",
    description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${orbitron.variable} ${poppins.variable} ${exo2.variable} antialiased`}
      >
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
