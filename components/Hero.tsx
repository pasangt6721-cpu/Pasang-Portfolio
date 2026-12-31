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

export default function Hero() {
  return (
    <section
      id="top"
      className="relative w-full overflow-hidden bg-[#F2EEE5] border-b border-[#171717]/15"
    >
      {/* Mobile-First Hero Canvas */}
      <div className="relative mx-auto w-full max-w-6xl h-[100svh] min-h-[640px] max-h-[840px] sm:h-[700px] lg:h-[760px]">
        {/* Crisp Full-Bleed Portrait Background (no blur or fade scrim) */}
        <div className="pointer-events-none select-none absolute inset-0 z-0 overflow-hidden">
          <Image
            src="/hero-bg.jpg"
            alt="Pasang Gole — Full Stack Developer"
            fill
            priority
            sizes="(max-width: 768px) 100vw, 1152px"
            className="object-cover object-[80%_100%] scale-[1.12] origin-bottom sm:scale-100 sm:object-contain sm:object-right-bottom"
          />
        </div>

        {/* Foreground Content */}
        <div className="relative z-10 flex h-full flex-col justify-between px-5 sm:px-8 md:px-12 pt-24 sm:pt-28 pb-9 sm:pb-12">
          {/* Upper-Left Greeting (sits cleanly beside the head) */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="pt-4 sm:pt-8 max-w-[200px] sm:max-w-xs"
          >
            <p className="text-xs sm:text-sm font-medium tracking-[0.04em] text-[#524E47]">
              Full Stack Developer
            </p>
            <p className="mt-2 font-display text-2xl sm:text-3xl md:text-4xl font-semibold tracking-[-0.02em] text-[#171717]">
              Hi, I&apos;m
            </p>
          </motion.div>

          {/* Lower Block: Overlaid Bold Name + Social Circles + CTA */}
          <div className="pb-1">
            {/* Stacked Bold Name overlaid across torso */}
            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="font-display font-bold text-[#171717] select-none"
            >
              <span className="block text-[clamp(3.6rem,17.5vw,7.25rem)] leading-[0.86] tracking-[-0.045em]">
                Pasang
              </span>
              <span className="block pl-8 sm:pl-14 md:pl-20 mt-1 text-[clamp(3.35rem,16vw,6.6rem)] leading-[0.88] tracking-[-0.04em]">
                Gole<span className="text-[#A58B61]">.</span>
              </span>
            </motion.h1>

            {/* Social Icon Row (Facebook, Instagram, WhatsApp, LinkedIn) */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.14, ease: "easeOut" }}
              className="mt-6 sm:mt-7 flex items-center gap-3"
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
                    className="flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full border border-[#171717]/20 bg-[#F3EFE6]/92 text-[#171717] transition-all duration-200 hover:border-[#171717] hover:bg-[#171717] hover:text-[#F3EFE6] active:scale-95"
                  >
                    <social.icon className="text-[15px] sm:text-base" />
                  </a>
                );
              })}
            </motion.div>

            {/* Primary CTA Pill */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.2, ease: "easeOut" }}
              className="mt-5 sm:mt-6"
            >
              <a
                href="#work"
                className="inline-flex items-center gap-3 rounded-full bg-[#171717] px-7 py-3.5 sm:px-8 sm:py-4 text-xs sm:text-sm font-medium tracking-wide text-[#F3EFE6] border border-[#171717] shadow-[0_10px_24px_rgba(23,23,23,0.16)] transition-all duration-300 hover:bg-[#A58B61] hover:border-[#A58B61] active:scale-[0.98]"
              >
                <span>View My Work</span>
                <span aria-hidden="true" className="text-sm leading-none">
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
