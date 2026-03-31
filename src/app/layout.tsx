import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFAB from "@/components/WhatsAppFAB";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: {
    default: "Best Dental Clinic in Mahabubnagar | Sri Vibha Dental Clinic",
    template: "%s | Sri Vibha Dental Clinic",
  },
  description:
    "Sri Vibha Dental Clinic in Rajendra Nagar, Mahabubnagar — expert dental care led by Dr. Raghu Vardhan. Rated 5.0★ by 314+ patients. Open Mon–Sun, 9 AM–9 PM. Call +91 63004 20769.",
  keywords: [
    "best dental clinic in mahabubnagar",
    "dentist mahabubnagar",
    "dental clinic rajendra nagar",
    "sri vibha dental",
  ],
  openGraph: {
    title: "Best Dental Clinic in Mahabubnagar | Sri Vibha Dental Clinic",
    description:
      "Expert dental care led by Dr. Raghu Vardhan. Rated 5.0★ by 314+ patients. Open Mon–Sun, 9 AM–9 PM.",
    type: "website",
    url: "https://srivibhadental.com/",
  },
  metadataBase: new URL("https://srivibhadental.com"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        className={`${plusJakarta.variable} ${inter.variable} bg-white font-body text-on-surface`}
      >
        <Navbar />
        <main>{children}</main>
        <Footer />
        <WhatsAppFAB />
      </body>
    </html>
  );
}
