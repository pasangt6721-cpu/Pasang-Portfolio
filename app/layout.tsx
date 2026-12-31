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
  alternates: {
    canonical: "https://pasanggole.com.np",
  },
  title: {
    default: "Pasang Gole (Pasang Tamang) — Full Stack Developer & UI/UX Designer",
    template: "%s | Pasang Gole (Pasang Tamang)",
  },
  description:
    "Official portfolio of Pasang Gole (also known as Pasang Tamang — Gole Tamang), a Full Stack Developer and UI/UX Designer from Nepal building custom web applications with Python, Django, React, and PostgreSQL.",
  keywords: [
    "Pasang Gole",
    "Pasang Tamang",
    "Pasang Gole Tamang",
    "Pasang Tamang Developer",
    "Pasang Gole Developer",
    "Pasang Tamang Nepal",
    "Pasang Gole Nepal",
    "Full Stack Developer Nepal",
    "UI/UX Designer Nepal",
    "Django Developer Nepal",
    "React Developer Nepal",
    "Python Developer Nepal",
    "PASA Portfolio",
  ],
  authors: [
    { name: "Pasang Gole", url: "https://pasanggole.com.np" },
    { name: "Pasang Tamang", url: "https://pasanggole.com.np" },
  ],
  creator: "Pasang Gole (Pasang Tamang)",
  publisher: "Pasang Gole",
  openGraph: {
    type: "profile",
    firstName: "Pasang",
    lastName: "Gole",
    username: "pasangt6721-cpu",
    locale: "en_US",
    url: "https://pasanggole.com.np",
    title: "Pasang Gole (Pasang Tamang) — Full Stack Developer & UI/UX Designer",
    description:
      "Portfolio of Pasang Gole (Pasang Tamang), a Full Stack Developer and UI/UX Designer from Nepal specializing in Python, Django, React, REST APIs, and PostgreSQL.",
    siteName: "Pasang Gole",
    images: [
      {
        url: "/hero-mobile-soft.jpg",
        width: 864,
        height: 1152,
        alt: "Pasang Gole (Pasang Tamang) — Full Stack Developer from Nepal",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pasang Gole (Pasang Tamang) — Full Stack Developer",
    description:
      "Portfolio of Pasang Gole (Pasang Tamang), a Full Stack Developer & UI/UX Designer from Nepal building web apps with Python, Django, and React.",
    images: ["/hero-mobile-soft.jpg"],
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
    icon: [
      { url: "/favicon-48x48.png", sizes: "48x48", type: "image/png" },
      { url: "/favicon.png", sizes: "512x512", type: "image/png" },
    ],
    shortcut: "/favicon-48x48.png",
    apple: "/favicon.png",
  },
};

const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://pasanggole.com.np/#person",
      name: "Pasang Gole",
      alternateName: [
        "Pasang Tamang",
        "Pasang Gole Tamang",
        "PASA",
      ],
      givenName: "Pasang",
      familyName: "Gole",
      url: "https://pasanggole.com.np",
      image: "https://pasanggole.com.np/about-portrait.png",
      jobTitle: "Full Stack Developer & UI/UX Designer",
      description:
        "Pasang Gole (also known as Pasang Tamang, as Gole is a Tamang clan surname in Nepal) is a Full Stack Developer and UI/UX Designer from Nepal specializing in Python, Django, Django REST Framework, React, JavaScript, Tailwind CSS, and PostgreSQL.",
      nationality: {
        "@type": "Country",
        name: "Nepal",
      },
      address: {
        "@type": "PostalAddress",
        addressCountry: "NP",
      },
      knowsAbout: [
        "Full Stack Web Development",
        "UI/UX Design",
        "Python",
        "Django",
        "Django REST Framework",
        "React",
        "JavaScript",
        "PostgreSQL",
        "Tailwind CSS",
        "REST API Architecture",
        "Web Performance Optimization",
      ],
      sameAs: [
        "https://github.com/pasangt6721-cpu",
        "https://www.linkedin.com/in/pasang-tamang-758869333/",
        "https://www.instagram.com/pasangt672/",
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://pasanggole.com.np/#website",
      url: "https://pasanggole.com.np",
      name: "Pasang Gole",
      alternateName: [
        "Pasang Tamang",
        "Pasang Gole Portfolio",
        "Pasang Tamang Portfolio",
      ],
      description:
        "Official portfolio website of Pasang Gole (Pasang Tamang), Full Stack Developer and UI/UX Designer from Nepal.",
      publisher: {
        "@id": "https://pasanggole.com.np/#person",
      },
      inLanguage: "en",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="min-h-screen bg-[#F3EFE6] font-sans text-[#171717] antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
        />
        {children}
      </body>
    </html>
  );
}
