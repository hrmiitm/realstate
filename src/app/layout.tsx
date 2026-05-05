import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from "@/components/theme-provider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Abhijeet Maurya | Real Estate Consultant",
  description: "Professional real estate consultant specializing in plots, flats, villas, and apartments. Ex-Money Tree with ₹10Cr+ successful executions. Find your dream property today.",
  keywords: ["Real Estate", "Plots", "Flats", "Villas", "Apartments", "Gurgaon", "Abhijeet Maurya", "Property"],
  authors: [{ name: "Abhijeet Maurya" }],
  icons: {
    icon: "/logo.svg",
  },
  openGraph: {
    title: "Abhijeet Maurya | Real Estate Consultant",
    description: "₹10Cr+ in successful property transactions. Your trusted real estate partner.",
    type: "website",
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
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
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
