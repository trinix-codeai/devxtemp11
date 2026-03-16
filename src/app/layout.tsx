import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://trinix-estates.example"),
  title: {
    default: "TRINIX Estates",
    template: "%s | TRINIX Estates",
  },
  description:
    "Modern real estate platform with property discovery, agent CRM workflows, transaction management, and analytics dashboards.",
  applicationName: "TRINIX Estates",
  keywords: [
    "real estate",
    "property listings",
    "broker CRM",
    "agent portal",
    "real estate analytics",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${manrope.variable} ${cormorant.variable} antialiased`}>{children}</body>
    </html>
  );
}
