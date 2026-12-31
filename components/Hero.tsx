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
            src="/hero-mobile-soft.jpg"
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
      className="hidden lg:block relative w-full overflow-hidden bg-[#F3EFE6] border-b border-[#171717]/15"
    >
      <div className="relative mx-auto w-full max-w-[1600px] h-screen min-h-[640px]">
        {/* Transparent PNG cutout (portrait + Soft Beige oval) over pure #F3EFE6 background — zero seam */}
        <div className="pointer-events-none select-none absolute inset-x-0 top-[76px] bottom-0 z-0 overflow-hidden">
          <Image
            src="/hero-laptop-cutout.png"
            alt="Pasang Gole — Full Stack Developer"
            fill
            priority
            sizes="100vw"
            className="object-contain object-right-bottom"
          />
        </div>

        {/* Left Editorial Typography — scaled for full laptop viewport */}
        <div className="relative z-10 mx-auto flex h-full w-full max-w-7xl flex-col justify-center px-12 xl:px-20 pt-20 pb-10">
          <div className="max-w-xl xl:max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="inline-flex items-center gap-3"
            >
              <span
                className="h-[1.5px] w-8 bg-[#A58B61]"
                aria-hidden="true"
              />
              <p className="text-xs xl:text-sm font-semibold uppercase tracking-[0.22em] text-[#8C734B]">
                Full Stack Developer · Nepal
              </p>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.05, ease: "easeOut" }}
              className="mt-4 font-display text-2xl xl:text-3xl font-normal tracking-[-0.015em] text-[#524E47]"
            >
              Hi, I&apos;m
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.55,
                delay: 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-1 font-display font-bold text-[#171717] select-none -ml-[0.04em]"
            >
              <span className="block text-[clamp(5.25rem,7.8vw,7.75rem)] leading-[0.86] tracking-[-0.045em]">
                Pasang
              </span>
              <span className="block text-[clamp(5.25rem,7.8vw,7.75rem)] leading-[0.9] tracking-[-0.045em]">
                Gole<span className="text-[#A58B61]">.</span>
              </span>
            </motion.h1>

            <motion.blockquote
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16, ease: "easeOut" }}
              className="mt-8 max-w-md xl:max-w-lg border-l-2 border-[#A58B61] pl-5 py-1"
            >
              <p className="text-base xl:text-[17px] leading-[1.65] text-[#171717]/85 italic">
                &ldquo;Experience is the child of thought, and thought is the
                child of action.&rdquo;
              </p>
              <footer className="mt-2 text-xs xl:text-sm font-medium tracking-[0.04em] text-[#524E47] not-italic">
                — Benjamin Disraeli
              </footer>
            </motion.blockquote>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.22, ease: "easeOut" }}
              className="mt-10 flex items-center gap-6"
            >
              <a
                href="#work"
                className="inline-flex items-center gap-3 rounded-full bg-[#171717] px-9 py-4 text-sm xl:text-[15px] font-medium tracking-wide text-[#F3EFE6] border border-[#171717] shadow-[0_12px_28px_rgba(23,23,23,0.14)] transition-all duration-200 hover:bg-[#A58B61] hover:border-[#A58B61] active:scale-[0.98]"
              >
                <span>View My Work</span>
                <span aria-hidden="true" className="text-base leading-none">
                  →
                </span>
              </a>

              <span
                className="h-6 w-px bg-[#171717]/15"
                aria-hidden="true"
              />

              <div className="flex items-center gap-3">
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
                      className="flex h-12 w-12 items-center justify-center rounded-full border border-[#171717]/20 bg-[#F3EFE6] text-[#171717] transition-all duration-200 hover:border-[#171717] hover:bg-[#171717] hover:text-[#F3EFE6] active:scale-95"
                    >
                      <social.icon className="text-[17px]" />
                    </a>
                  );
                })}
              </div>
            </motion.div>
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
