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
    default:
      "Pasang Gole (Pasang Tamang) — Full Stack Web Developer & Premium Web Designer in Nepal",
    template: "%s | Pasang Gole (Pasang Tamang)",
  },
  description:
    "Pasang Gole (Pasang Tamang) is a Full Stack Web Developer and Premium Web Designer in Nepal at Creative Kairos, building custom Django, Python, React, and Tailwind CSS web applications.",
  keywords: [
    "Pasang Gole",
    "Pasang Tamang",
    "Pasang Gole Tamang",
    "Web Developer in Nepal",
    "Full Stack Web Developer in Nepal",
    "Premium Web Designer in Nepal",
    "UI/UX Designer in Nepal",
    "Django Developer Nepal",
    "Python Web Developer Nepal",
    "React Developer Nepal",
    "Custom Software Development Nepal",
    "Creative Kairos",
    "Pasang Tamang Developer",
    "Pasang Gole Portfolio",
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
    title:
      "Pasang Gole (Pasang Tamang) — Full Stack Web Developer & Premium Web Designer in Nepal",
    description:
      "Full Stack Web Developer and Premium Web Designer in Nepal building custom software, ecommerce platforms, REST APIs, and modern UI/UX with Python, Django, React, and Tailwind CSS.",
    siteName: "Pasang Gole",
    images: [
      {
        url: "/hero-mobile-soft.jpg",
        width: 864,
        height: 1152,
        alt: "Pasang Gole (Pasang Tamang) — Full Stack Web Developer & Premium Web Designer in Nepal",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Pasang Gole (Pasang Tamang) — Full Stack Web Developer in Nepal",
    description:
      "Full Stack Web Developer & Premium Web Designer in Nepal building custom web apps with Python, Django, React, and Tailwind CSS.",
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
      jobTitle: "Full Stack Web Developer & Premium Web Designer",
      description:
        "Pasang Gole (also known as Pasang Tamang, as Gole is a Tamang clan surname in Nepal) is a Full Stack Web Developer and Premium Web Designer in Nepal working at Creative Kairos, specializing in Python, Django, React, Tailwind CSS, PostgreSQL, and custom ecommerce & web applications.",
      worksFor: {
        "@type": "Organization",
        name: "Creative Kairos",
        url: "https://creativekairos.com",
      },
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
        "Premium Web Design",
        "UI/UX Design",
        "Custom Software Development",
        "Software Redesign",
        "Performance Optimization",
        "API Handling",
        "DevOps & Quality Assurance",
        "Python",
        "Django",
        "Django REST Framework",
        "React",
        "JavaScript",
        "PostgreSQL",
        "Tailwind CSS",
      ],
      sameAs: [
        "https://github.com/pasangt6721-cpu",
        "https://www.linkedin.com/in/pasang-tamang-758869333/",
        "https://www.instagram.com/pasangt672/",
        "https://creativekairos.com",
      ],
    },
    {
      "@type": "ProfessionalService",
      "@id": "https://pasanggole.com.np/#service",
      name: "Pasang Gole (Pasang Tamang) — Web Development & Design in Nepal",
      url: "https://pasanggole.com.np",
      image: "https://pasanggole.com.np/hero-mobile-soft.jpg",
      provider: {
        "@id": "https://pasanggole.com.np/#person",
      },
      areaServed: [
        { "@type": "Country", name: "Nepal" },
        "Worldwide",
      ],
      serviceType: [
        "Full Stack Web Development",
        "Premium Web Design",
        "UI/UX Design",
        "Custom Software Development",
        "Software Redesign",
        "API Development",
        "Performance Optimization",
        "DevOps & Quality Assurance",
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Web Development & Design Services",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Custom Software Development",
              description:
                "Tailor-made full-stack web applications engineered with React, Python, Django, and PostgreSQL.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "UI / UX Designing & Premium Web Design",
              description:
                "Clean visual systems, editorial typography, and mobile-first responsive web interfaces.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Software Redesign",
              description:
                "Modernizing outdated websites and web applications into fast, mobile-first digital experiences.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "API Handling & Backend Engineering",
              description:
                "Structured Django REST APIs, database schemas, JWT authentication, and third-party integrations.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Performance Optimization",
              description:
                "Auditing bottlenecks, optimizing queries and assets for fast load times across devices.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "DevOps & Quality Assurance",
              description:
                "Reliable deployment pipelines, environment setup, and cross-device QA testing.",
            },
          },
        ],
      },
    },
    {
      "@type": "ItemList",
      "@id": "https://pasanggole.com.np/#projects",
      name: "Featured Web Development Projects by Pasang Gole (Pasang Tamang)",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "RudrakshaLok",
          url: "https://rudrakshalok.com/",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "GlowraNest",
          url: "https://www.glowranest.com/",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Kathmandu Forge",
          url: "https://www.kathmanduforge.com/",
        },
        {
          "@type": "ListItem",
          position: 4,
          name: "Kairos Consultancy Portal",
          url: "https://kairos-demo-consultancy.vercel.app/",
        },
        {
          "@type": "ListItem",
          position: 5,
          name: "Kairos Cafe",
          url: "https://kairos-demo-cafe.vercel.app/",
        },
        {
          "@type": "ListItem",
          position: 6,
          name: "Kairos Travel Nepal",
          url: "https://kairos-demo-travel.vercel.app/",
        },
        {
          "@type": "ListItem",
          position: 7,
          name: "PASA FullTech Ecommerce",
          url: "https://pasa-full-tech-ecommerce.vercel.app/",
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": "https://pasanggole.com.np/#faq",
      mainEntity: [
        {
          "@type": "Question",
          name: "Who is Pasang Gole (Pasang Tamang)?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Pasang Gole (also known as Pasang Tamang, as Gole is a Tamang clan surname in Nepal) is a Full Stack Web Developer and Premium Web Designer based in Nepal who works at Creative Kairos and builds custom Django, Python, React, and Tailwind CSS web applications.",
          },
        },
        {
          "@type": "Question",
          name: "What web development and design services does Pasang Gole offer in Nepal?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Pasang Gole offers Custom Software Development, Premium Web & UI/UX Design, Software Redesign, Django & REST API Handling, Performance Optimization, and DevOps & Quality Assurance for clients in Nepal and worldwide.",
          },
        },
        {
          "@type": "Question",
          name: "What live websites has Pasang Gole (Pasang Tamang) built?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "His shipped projects include RudrakshaLok (rudrakshalok.com), GlowraNest (glowranest.com), Kathmandu Forge (kathmanduforge.com), Kairos consultancy, travel, and cafe platforms, PASA FullTech Ecommerce, and PASA Fitness Tracker.",
          },
        },
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://pasanggole.com.np/#website",
      url: "https://pasanggole.com.np",
      name: "Pasang Gole (Pasang Tamang)",
      alternateName: [
        "Pasang Tamang",
        "Pasang Gole Portfolio",
        "Pasang Tamang Portfolio",
        "Web Developer in Nepal — Pasang Gole",
      ],
      description:
        "Official portfolio of Pasang Gole (Pasang Tamang), Full Stack Web Developer and Premium Web Designer in Nepal.",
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
