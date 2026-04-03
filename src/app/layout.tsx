import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import "@/styles/globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["400", "600", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Afghan Travel Guide | Discover Beautiful Afghanistan",
  description: "Explore the most beautiful destinations in Afghanistan. Discover natural wonders, historical sites, and cultural treasures across the country.",
  keywords: "Afghanistan travel, tourism, Band-e-Amir, Bamiyan, Panjshir Valley, Afghan destinations",
  openGraph: {
    title: "Afghan Travel Guide | Discover Beautiful Afghanistan",
    description: "Explore the most beautiful destinations in Afghanistan",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body className="font-sans antialiased">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}