import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from "@/components/theme-provider";
import StructuredData from "@/components/sections/structured-data";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const SITE_URL = "https://abhijeetmaurya.com";

export const metadata: Metadata = {
  title: "Abhijeet Maurya - Trusted Real Estate Consultant | ₹10Cr+ Deals",
  description:
    "Professional real estate consultant specializing in plots, flats, villas, and apartments across Gurgaon, Noida, Faridabad & Delhi NCR. Ex-Money Tree with ₹10Cr+ successful transactions. Find your dream property today.",
  keywords: [
    "Real Estate",
    "Plots",
    "Flats",
    "Villas",
    "Apartments",
    "Commercial Property",
    "Gurgaon",
    "Noida",
    "Faridabad",
    "Delhi NCR",
    "Abhijeet Maurya",
    "Property Consultant",
    "RERA Verified",
    "Luxury Homes",
    "Investment Property",
  ],
  authors: [{ name: "Abhijeet Maurya", url: SITE_URL }],
  creator: "Abhijeet Maurya",
  publisher: "Abhijeet Maurya",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/logo.svg",
  },
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Abhijeet Maurya - Trusted Real Estate Consultant | ₹10Cr+ Deals",
    description:
      "₹10Cr+ in successful property transactions. Your trusted real estate partner for plots, flats, villas & apartments across Gurgaon, Noida, Faridabad & Delhi NCR. RERA verified properties.",
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: "Abhijeet Maurya Real Estate",
    images: [
      {
        url: `${SITE_URL}/logo.svg`,
        width: 1200,
        height: 630,
        alt: "Abhijeet Maurya - Real Estate Consultant",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Abhijeet Maurya - Trusted Real Estate Consultant | ₹10Cr+ Deals",
    description:
      "₹10Cr+ in successful property transactions. Your trusted real estate partner for plots, flats, villas & apartments across Delhi NCR.",
    images: [`${SITE_URL}/logo.svg`],
  },
  other: {
    "author": "Abhijeet Maurya",
    "geo.region": "IN-HR",
    "geo.placename": "Gurgaon",
    "geo.position": "28.4595;77.0266",
    "ICBM": "28.4595, 77.0266",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground overflow-x-hidden`}
      >
        <StructuredData />
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
