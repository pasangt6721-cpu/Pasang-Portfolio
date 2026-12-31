"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { cn } from "@/lib/cn";

const NAV_ITEMS = [
  {
    name: "Home",
    href: "#top",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-[22px] h-[22px]"
      >
        <path d="M3 10.5L12 3l9 7.5" />
        <path d="M5.5 9.5V20a1 1 0 001 1h4v-6h3v6h4a1 1 0 001-1V9.5" />
      </svg>
    ),
  },
  {
    name: "About",
    href: "#about",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-[22px] h-[22px]"
      >
        <circle cx="12" cy="8" r="4" />
        <path d="M4.5 20a7.5 7.5 0 0115 0" />
      </svg>
    ),
  },
  {
    name: "Work",
    href: "#work",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-[22px] h-[22px]"
      >
        <rect x="3" y="7" width="18" height="13" rx="2" />
        <path d="M8.5 7V5a2 2 0 012-2h3a2 2 0 012 2v2" />
      </svg>
    ),
  },
  {
    name: "Tools",
    href: "#expertise",
    desktopOnly: true,
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-[22px] h-[22px]"
      >
        <polygon points="12 2 2 7 12 12 22 7 12 2" />
        <polyline points="2 17 12 22 22 17" />
        <polyline points="2 12 12 17 22 12" />
      </svg>
    ),
  },
  {
    name: "More",
    href: "#more",
    desktopOnly: true,
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-[22px] h-[22px]"
      >
        <circle cx="12" cy="12" r="9" />
        <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
      </svg>
    ),
  },
  {
    name: "Contact",
    href: "#contact",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-[22px] h-[22px]"
      >
        <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
      </svg>
    ),
  },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed top-4 inset-x-0 z-50 px-4 sm:px-6 pointer-events-none">
      <nav
        aria-label="Primary navigation"
        className={cn(
          "pointer-events-auto mx-auto flex w-full max-w-md md:max-w-3xl lg:max-w-4xl items-center justify-between rounded-full border px-5 sm:px-7 py-2.5 transition-all duration-300",
          scrolled
            ? "bg-[#F3EFE6]/95 backdrop-blur-md border-[#171717]/20 shadow-[0_6px_24px_rgba(23,23,23,0.08)]"
            : "bg-[#F3EFE6]/90 backdrop-blur-sm border-[#171717]/15 shadow-[0_2px_12px_rgba(23,23,23,0.04)]"
        )}
      >
        {/* Sharp P Logo — larger & crisp */}
        <a
          href="#top"
          aria-label="Pasang Gole Home"
          className="flex items-center pl-1 py-0.5 transition-opacity hover:opacity-75"
        >
          <Image
            src="/pasa-logo.png"
            alt="Pasang Gole logo"
            width={44}
            height={38}
            priority
            className="h-9 sm:h-10 w-auto object-contain"
          />
        </a>

        {/* Minimal Icon Navigation — larger icons */}
        <div className="flex items-center gap-1.5 sm:gap-2.5">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.name}
              href={item.href}
              aria-label={item.name}
              title={item.name}
              className={cn(
                "group items-center gap-2 rounded-full p-2.5 sm:px-3.5 text-[#171717] transition-colors duration-200 hover:bg-[#E5DED0] hover:text-[#171717]",
                item.desktopOnly ? "hidden md:flex" : "flex"
              )}
            >
              <span className="transition-colors duration-200 group-hover:text-[#A58B61]">
                {item.icon}
              </span>
              <span className="hidden md:inline text-sm font-medium tracking-wide text-[#524E47] group-hover:text-[#171717]">
                {item.name}
              </span>
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}
