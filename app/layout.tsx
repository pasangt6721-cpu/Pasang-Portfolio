import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://pasanggole.com.np"),
  title: {
    default: "Pasang Gole — Full Stack Developer",
    template: "%s | Pasang Gole",
  },
  description:
    "Portfolio of Pasang Gole (Pasang Tamang), a full-stack developer and UI/UX designer from Nepal building clean web applications with React, Next.js, and Django.",
  keywords: [
    "Pasang Tamang",
    "Pasang Gole",
    "Full Stack Developer",
    "Frontend Developer",
    "UI/UX Designer",
    "Nepal",
    "Django",
    "Next.js",
    "React",
  ],
  authors: [{ name: "Pasang Gole" }],
  creator: "Pasang Gole",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://pasanggole.com.np",
    title: "Pasang Gole — Full Stack Developer",
    description:
      "Portfolio of Pasang Gole, a full-stack developer from Nepal specializing in React, Next.js, and Django.",
    siteName: "Pasang Gole",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pasang Gole — Full Stack Developer",
    description: "Portfolio of Pasang Gole, a full-stack developer from Nepal.",
  },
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
  verification: {
    google: "rSrZooNu1m1tCZdl3Nu6NgQsi2dem3PIP91qnA6x3Bg",
  },
  icons: {
    icon: "/pasa-logo.png",
    apple: "/pasa-logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="min-h-screen bg-[#F3EFE6] font-sans text-[#171717] antialiased">
        {children}
      </body>
    </html>
  );
}
