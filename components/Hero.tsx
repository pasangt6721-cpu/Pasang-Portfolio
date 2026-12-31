"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  FaFacebookF,
  FaInstagram,
  FaWhatsapp,
  FaLinkedinIn,
} from "react-icons/fa";

const SOCIALS = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/",
    icon: FaFacebookF,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/pasangt672/",
    icon: FaInstagram,
  },
  {
    label: "WhatsApp",
    href: "#contact",
    icon: FaWhatsapp,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/pasang-tamang-758869333/",
    icon: FaLinkedinIn,
  },
];

function MobileHero() {
  return (
    <section
      id="top"
      className="relative w-full overflow-hidden bg-[#F2EEE5] border-b border-[#171717]/15 lg:hidden"
    >
      <div className="relative mx-auto w-full max-w-md h-[100svh] min-h-[660px] max-h-[860px]">
        {/* Mobile-Only Portrait Background — scaled up cleanly from bottom-right to fill upper gap */}
        <div className="pointer-events-none select-none absolute inset-0 z-0 overflow-hidden">
          <Image
            src="/hero-mobile-bg.jpg"
            alt="Pasang Gole — Full Stack Developer"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[76%_bottom] scale-[1.20] origin-[82%_100%]"
          />
        </div>

        {/* Mobile Foreground Content — Typography stacked directly above Quote, Icons & CTA */}
        <div className="relative z-10 flex h-full flex-col justify-end px-5 pt-28 pb-7">
          <div className="space-y-4">
            {/* Role + Greeting + Strictly Aligned Name directly above the Quote */}
            <div>
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="mb-2"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8C734B]">
                  Full Stack Developer
                </p>
                <p className="mt-1 font-display text-xl font-medium tracking-[-0.015em] text-[#171717]">
                  Hi, I&apos;m
                </p>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="font-display font-bold text-[#171717] select-none -ml-[0.04em]"
              >
                <span className="block text-[3.75rem] leading-[0.86] tracking-[-0.045em]">
                  Pasang
                </span>
                <span className="block text-[3.75rem] leading-[0.9] tracking-[-0.045em]">
                  Gole<span className="text-[#A58B61]">.</span>
                </span>
              </motion.h1>
            </div>

            {/* Crisp Editorial Quote Card */}
            <motion.blockquote
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.12, ease: "easeOut" }}
              className="bg-[#F2EEE5]/95 border border-[#171717]/12 border-l-2 border-l-[#A58B61] px-4 py-3.5"
            >
              <p className="text-[13px] leading-relaxed text-[#171717] italic">
                &ldquo;Experience is the child of thought, and thought is the
                child of action.&rdquo;
              </p>
              <footer className="mt-1.5 text-xs font-medium tracking-wide text-[#524E47] not-italic">
                — Benjamin Disraeli
              </footer>
            </motion.blockquote>

            {/* Larger Social Icons Row */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.16, ease: "easeOut" }}
              className="flex items-center gap-3 pt-0.5"
            >
              {SOCIALS.map((social) => {
                const isExternal = social.href.startsWith("http");
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    title={social.label}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noopener noreferrer" : undefined}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-[#171717]/20 bg-[#F2EEE5] text-[#171717] transition-colors duration-200 hover:border-[#171717] hover:bg-[#171717] hover:text-[#F3EFE6] active:scale-95"
                  >
                    <social.icon className="text-[17px]" />
                  </a>
                );
              })}
            </motion.div>

            {/* Larger Primary CTA Pill */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.22, ease: "easeOut" }}
              className="pt-0.5"
            >
              <a
                href="#work"
                className="inline-flex items-center gap-3 rounded-full bg-[#171717] px-7 py-3.5 text-sm font-medium tracking-wide text-[#F3EFE6] border border-[#171717] shadow-[0_10px_24px_rgba(23,23,23,0.16)] transition-colors duration-200 hover:bg-[#A58B61] hover:border-[#A58B61] active:scale-[0.98]"
              >
                <span>View My Work</span>
                <span aria-hidden="true" className="text-base leading-none">
                  →
                </span>
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

function DesktopHero() {
  return (
    <section
      id="top-desktop"
      className="hidden lg:block relative w-full overflow-hidden bg-[#F2EEE5] border-b border-[#171717]/15"
    >
      <div className="relative mx-auto w-full max-w-6xl h-[760px] px-12 pt-28 pb-14 flex items-end justify-between">
        <div className="pointer-events-none select-none absolute inset-0 z-0">
          <Image
            src="/hero-bg.jpg"
            alt="Pasang Gole — Full Stack Developer"
            fill
            priority
            sizes="1152px"
            className="object-contain object-right-bottom"
          />
        </div>

        <div className="relative z-10 max-w-lg">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A58B61]">
            Full Stack Developer
          </p>
          <p className="mt-1.5 font-display text-2xl font-medium text-[#171717]">
            Hi, I&apos;m
          </p>
          <h1 className="mt-2 font-display font-bold text-[#171717] -ml-[0.04em]">
            <span className="block text-[6.25rem] leading-[0.88] tracking-[-0.04em]">
              Pasang
            </span>
            <span className="block text-[6.25rem] leading-[0.9] tracking-[-0.04em]">
              Gole<span className="text-[#A58B61]">.</span>
            </span>
          </h1>

          <blockquote className="mt-6 max-w-sm border-l-2 border-[#A58B61] pl-3.5">
            <p className="text-sm leading-relaxed text-[#171717]/90 italic">
              &ldquo;Experience is the child of thought, and thought is the
              child of action.&rdquo;
            </p>
            <footer className="mt-1 text-xs font-medium text-[#524E47] not-italic">
              — Benjamin Disraeli
            </footer>
          </blockquote>

          <div className="mt-7 flex items-center gap-4">
            <a
              href="#work"
              className="inline-flex items-center gap-3 rounded-full bg-[#171717] px-8 py-4 text-sm font-medium tracking-wide text-[#F3EFE6] transition-colors duration-200 hover:bg-[#A58B61]"
            >
              <span>View My Work</span>
              <span aria-hidden="true">→</span>
            </a>

            <div className="flex items-center gap-2.5">
              {SOCIALS.map((social) => {
                const isExternal = social.href.startsWith("http");
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    title={social.label}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noopener noreferrer" : undefined}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-[#171717]/20 bg-[#F2EEE5] text-[#171717] transition-colors duration-200 hover:border-[#171717] hover:bg-[#171717] hover:text-[#F3EFE6]"
                  >
                    <social.icon className="text-base" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Hero() {
  return (
    <>
      <MobileHero />
      <DesktopHero />
    </>
  );
}
