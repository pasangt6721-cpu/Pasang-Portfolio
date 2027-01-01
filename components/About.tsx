"use client";

import { useRef, MouseEvent } from "react";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useScroll,
  useMotionTemplate,
} from "framer-motion";

const HIGHLIGHTS = [
  {
    value: "10+",
    label: "Projects Shipped",
    detail: "Web apps & client sites",
  },
  {
    value: "Full-Stack",
    label: "Core Stack",
    detail: "React, Python & Django",
  },
  {
    value: "Available",
    label: "Collaboration",
    detail: "Freelance & remote roles",
  },
];

const FOCUS_AREAS = [
  "UI / UX Systems",
  "Premium Design",
  "React",
  "Python",
  "Django REST APIs",
  "PostgreSQL",
  "Mobile-First Web",
];

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Gentle scroll parallax
  const portraitScrollY = useTransform(scrollYProgress, [0, 1], [16, -16]);
  const accentScrollY = useTransform(scrollYProgress, [0, 1], [-12, 12]);

  // Interactive 3D tilt + spotlight springs
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const springConfig = { stiffness: 180, damping: 22, mass: 0.6 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const rotateX = useTransform(smoothY, [0, 1], [6, -6]);
  const rotateY = useTransform(smoothX, [0, 1], [-6, 6]);
  const portraitShiftX = useTransform(smoothX, [0, 1], [-7, 7]);
  const portraitShiftY = useTransform(smoothY, [0, 1], [-5, 5]);
  const glareX = useTransform(smoothX, [0, 1], ["0%", "100%"]);
  const glareY = useTransform(smoothY, [0, 1], ["0%", "100%"]);
  const glareBg = useMotionTemplate`radial-gradient(280px circle at ${glareX} ${glareY}, rgba(243,239,230,0.55), rgba(165,139,97,0.12) 45%, transparent 75%)`;

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
  };

  const handleMouseLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative w-full overflow-hidden bg-[#F3EFE6] py-20 sm:py-24 lg:py-32 scroll-mt-20"
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-12 lg:gap-16">
          {/* Left Column (Desktop) / Top Focal Visual (Mobile): Interactive Sculptural Arch Portrait */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex justify-center lg:justify-start"
            style={{ perspective: 1000 }}
          >
            <motion.div
              ref={cardRef}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              whileTap={{ scale: 0.985 }}
              style={{
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
              }}
              className="group relative w-full max-w-[310px] sm:max-w-[360px] lg:max-w-[400px] aspect-[4/5] cursor-pointer"
            >
              {/* Soft Ambient Ground Shadow underneath the Arch */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-5 inset-x-8 h-10 rounded-full bg-[#171717]/20 blur-2xl transition-all duration-500 group-hover:inset-x-5 group-hover:bg-[#171717]/28"
              />

              {/* Subtle scroll-drifting Muted Gold decorative offset arch */}
              <motion.div
                style={{ y: accentScrollY }}
                aria-hidden="true"
                className="pointer-events-none absolute -inset-3 rounded-t-[11rem] rounded-b-[2rem] border border-[#A58B61]/35 transition-all duration-500 group-hover:-inset-4 group-hover:border-[#A58B61]/70"
              />

              {/* Main Soft Beige Arched Portrait Card with layered editorial shadow */}
              <div className="relative h-full w-full overflow-hidden rounded-t-[10rem] rounded-b-[1.5rem] bg-[#E5DED0] border border-[#171717]/12 shadow-[0_24px_60px_-12px_rgba(23,23,23,0.18),0_8px_22px_-6px_rgba(165,139,97,0.18)] transition-shadow duration-500 group-hover:shadow-[0_34px_75px_-12px_rgba(23,23,23,0.26),0_12px_30px_-6px_rgba(165,139,97,0.25)]">
                {/* Subtle Warm Cream top radial light inside the arch */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_18%,rgba(243,239,230,0.6),transparent_68%)]"
                />

                {/* Interactive Warm Cursor Sheen */}
                <motion.div
                  aria-hidden="true"
                  style={{ background: glareBg }}
                  className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />

                {/* Transparent Warm-Graded Portrait with natural depth drop-shadow & subtle cursor parallax */}
                <motion.div
                  style={{
                    y: portraitScrollY,
                    x: portraitShiftX,
                  }}
                  className="relative h-full w-full"
                >
                  <motion.div
                    style={{ y: portraitShiftY }}
                    className="relative h-full w-full"
                  >
                    <Image
                      src="/about-portrait.png"
                      alt="Pasang Gole — Full Stack Developer"
                      fill
                      sizes="(max-width: 640px) 310px, (max-width: 1024px) 360px, 400px"
                      className="object-contain object-bottom scale-[1.03] drop-shadow-[0_18px_26px_rgba(23,23,23,0.24)] transition-transform duration-500 ease-out group-hover:scale-[1.07]"
                    />
                  </motion.div>
                </motion.div>

                {/* Crisp Location Badge with elevated shadow & hover reaction */}
                <div className="absolute bottom-4 left-4 z-20 inline-flex items-center gap-2 rounded-full border border-[#171717]/15 bg-[#F3EFE6]/95 px-3.5 py-1.5 backdrop-blur-sm shadow-[0_6px_18px_rgba(23,23,23,0.14)] transition-all duration-300 group-hover:translate-x-1 group-hover:border-[#A58B61]/60">
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-[#A58B61] transition-transform duration-300 group-hover:scale-125"
                    aria-hidden="true"
                  />
                  <span className="text-[11px] font-medium tracking-[0.12em] uppercase text-[#171717]">
                    Nepal · 27.7° N
                  </span>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column: Editorial Story, Stats & Focus */}
          <div className="lg:col-span-7">
            {/* Section Eyebrow */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5 }}
              className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#8C734B]"
            >
              About Me
            </motion.p>

            {/* Headline */}
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.55, delay: 0.06 }}
              className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold leading-[1.1] tracking-[-0.03em] text-[#171717]"
            >
              Turning ideas into clean, dependable web products
              <span className="text-[#A58B61]">.</span>
            </motion.h2>

            {/* Bio Copy */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.55, delay: 0.12 }}
              className="mt-5 sm:mt-6 space-y-4 text-sm sm:text-base leading-[1.8] text-[#524E47]"
            >
              <p className="text-[#171717]/85">
                I&apos;m{" "}
                <span className="font-medium text-[#171717]">Pasang Gole</span>{" "}
                <span className="text-[#524E47]">(Pasang Tamang)</span>, a
                full-stack web developer and premium web designer in Nepal. I
                enjoy crafting interfaces that feel calm and intuitive while
                engineering the backend systems that make them fast and
                reliable.
              </p>
              <p>
                From responsive React frontends and premium visual design to
                structured Python, Django REST APIs, and PostgreSQL databases, I
                focus on writing maintainable code, sweating the layout details,
                and shipping work that leaves a strong first impression without
                visual noise.
              </p>
            </motion.div>

            {/* 3 Animated Highlight Cards */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-3.5 sm:gap-4">
              {HIGHLIGHTS.map((item, idx) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.45, delay: 0.14 + idx * 0.08 }}
                  whileHover={{ y: -3 }}
                  className="group relative overflow-hidden rounded-2xl bg-[#E5DED0] border border-[#171717]/10 px-5 py-4 shadow-[0_8px_20px_-8px_rgba(23,23,23,0.1)] transition-all duration-300 hover:border-[#A58B61]/70 hover:shadow-[0_14px_28px_-8px_rgba(23,23,23,0.16)]"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-[#A58B61] transition-transform duration-300 group-hover:scale-x-100"
                  />
                  <p className="font-display text-xl sm:text-2xl font-bold tracking-[-0.03em] text-[#171717]">
                    {item.value}
                  </p>
                  <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.15em] text-[#8C734B]">
                    {item.label}
                  </p>
                  <p className="mt-0.5 text-xs text-[#524E47]">{item.detail}</p>
                </motion.div>
              ))}
            </div>

            {/* Focus Tags + CTA Row */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: 0.24 }}
              className="mt-7 pt-6 border-t border-[#171717]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-5"
            >
              <div className="flex flex-wrap gap-2">
                {FOCUS_AREAS.map((area) => (
                  <span
                    key={area}
                    className="rounded-full border border-[#171717]/12 bg-[#E5DED0]/60 px-3 py-1 text-xs font-medium text-[#171717]/80 transition-colors duration-200 hover:border-[#A58B61] hover:bg-[#E5DED0]"
                  >
                    {area}
                  </span>
                ))}
              </div>

              <a
                href="#contact"
                className="inline-flex shrink-0 items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#171717] hover:text-[#A58B61] transition-colors group"
              >
                <span>Let&apos;s Talk</span>
                <span
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-x-1"
                >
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
