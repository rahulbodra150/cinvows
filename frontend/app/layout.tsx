import type { Metadata } from "next";
import { Toaster } from "@/components/ui/sonner";
import "./globals.css";

export const metadata: Metadata = {
  title: "CineVows — Premium Wedding Photography & Cinematic Films",
  description:
    "CineVows specializes in cinematic wedding photography and videography. Capturing moments that last forever with fine art photography, drone videography, and cinematic wedding films.",
  keywords: [
    "wedding photography",
    "wedding videography",
    "cinematic wedding film",
    "pre-wedding shoot",
    "drone videography",
    "wedding photographer India",
  ],
  openGraph: {
    title: "CineVows — Premium Wedding Photography & Cinematic Films",
    description:
      "Your love story deserves to be told in the most timeless and elegant way.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
        <Toaster />
      </body>
    </html>
  );
}
