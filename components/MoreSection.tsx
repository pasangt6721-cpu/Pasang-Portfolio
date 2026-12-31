"use client";

import { useState, useRef, useEffect } from "react";
import { motion, useInView } from "framer-motion";

const PERSONAL_CARDS = [
  {
    tag: "Continuous Learner",
    title: "Student",
    description:
      "Balancing formal studies with real-world software engineering — diving deep into computer science fundamentals, learning modern architectures, and turning classroom concepts into shipped products.",
    highlights: ["Self-Driven Learning", "Problem Solving", "Hands-On Building"],
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-5 h-5"
      >
        <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
        <path d="M6 12v5c3 3 9 3 12 0v-5" />
      </svg>
    ),
  },
  {
    tag: "Team & Initiative",
    title: "Leadership Capability",
    description:
      "Taking ownership from initial idea to final launch — coordinating tasks, communicating clearly across design and engineering, and guiding collaborative projects with calm accountability.",
    highlights: ["Project Ownership", "Clear Communication", "Team Collaboration"],
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-5 h-5"
      >
        <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 00-3-3.87" />
        <path d="M16 3.13a4 4 0 010 7.75" />
      </svg>
    ),
  },
];

const ANIME_TAGS = [
  "Anime",
  "Manga Reader",
  "Visual Storytelling",
  "Character & World-Building",
];

export default function MoreSection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const videoCardRef = useRef<HTMLDivElement>(null);
  const hasPlayedRef = useRef(false);
  const isCardInView = useInView(videoCardRef, { amount: 0.35 });
  const [sectionBg, setSectionBg] = useState<string>("#EEEDE6");

  useEffect(() => {
    if (!isCardInView || hasPlayedRef.current) return;

    const timer = setTimeout(() => {
      const video = videoRef.current;
      if (!video) return;
      hasPlayedRef.current = true;
      video.play().catch(() => {});
    }, 3000);

    return () => clearTimeout(timer);
  }, [isCardInView]);

  const syncBackgroundToVideo = () => {
    const video = videoRef.current;
    if (!video || video.videoWidth === 0) return;
    try {
      const canvas = document.createElement("canvas");
      canvas.width = 1;
      canvas.height = 1;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.drawImage(video, 8, 8, 1, 1, 0, 0, 1, 1);
      const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data;
      if (r > 200 && g > 200 && b > 190) {
        setSectionBg(`rgb(${r}, ${g}, ${b})`);
      }
    } catch {
      // Fallback to #F3EFE6
    }
  };

  return (
    <section
      id="more"
      style={{ backgroundColor: sectionBg }}
      className="relative w-full pt-20 sm:pt-24 lg:pt-32 pb-0 scroll-mt-20 transition-colors duration-300"
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8 md:px-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-12 sm:mb-16"
        >
          <div className="max-w-lg">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#8C734B]">
              More
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold leading-[1.1] tracking-[-0.03em] text-[#171717]">
              Beyond the Code<span className="text-[#A58B61]">.</span>
            </h2>
          </div>

          <p className="max-w-md text-sm sm:text-base leading-relaxed text-[#524E47]">
            The curiosity, leadership mindset, and creative worlds that shape
            how I think, collaborate, and design.
          </p>
        </motion.div>

        {/* Top Row: Student & Leadership Capability Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-7">
          {PERSONAL_CARDS.map((card, idx) => (
            <motion.article
              key={card.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                duration: 0.45,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group flex flex-col justify-between rounded-2xl bg-[#E5DED0]/75 border border-[#171717]/10 p-7 sm:p-8 shadow-[0_14px_34px_-12px_rgba(23,23,23,0.12)] transition-all duration-300 hover:-translate-y-1 hover:border-[#A58B61] hover:shadow-[0_24px_48px_-14px_rgba(23,23,23,0.18)]"
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-6">
                  {/* Elevated Squircle Icon Badge */}
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#171717]/10 bg-[#F3EFE6] text-[#171717] shadow-[0_8px_18px_-4px_rgba(23,23,23,0.12)] transition-all duration-300 group-hover:border-[#171717] group-hover:bg-[#171717] group-hover:text-[#F3EFE6]">
                    {card.icon}
                  </div>

                  <span className="rounded-full border border-[#171717]/10 bg-[#F3EFE6]/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8C734B]">
                    {card.tag}
                  </span>
                </div>

                <h3 className="font-display text-2xl font-bold tracking-[-0.02em] text-[#171717]">
                  {card.title}
                </h3>

                <p className="mt-3 text-sm sm:text-[15px] leading-[1.75] text-[#524E47]">
                  {card.description}
                </p>
              </div>

              <div className="mt-6 pt-5 border-t border-[#171717]/10 flex flex-wrap gap-2">
                {card.highlights.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-[#171717]/10 bg-[#F3EFE6] px-3 py-1 text-xs font-medium text-[#171717]/80"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>

        {/* Full-Width Section Card: Anime & Manga Enthusiast — exact matched video background */}
        <motion.div
          ref={videoCardRef}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          style={{ backgroundColor: sectionBg }}
          className="group relative mt-10 sm:mt-14 overflow-hidden min-h-[540px] sm:min-h-[600px] lg:min-h-[660px] flex flex-col justify-between pt-8 sm:pt-12 pb-6 sm:pb-8"
        >
          {/* Crystal-Clear Anime & Manga Background Video — exact #EEEDE6 match + subtle outer edge feather */}
          <video
            ref={videoRef}
            muted
            playsInline
            preload="auto"
            onLoadedData={syncBackgroundToVideo}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[72%_bottom] md:object-right"
            style={{
              WebkitMaskImage:
                "linear-gradient(to right, transparent, black 8%, black 94%, transparent)",
              maskImage:
                "linear-gradient(to right, transparent, black 8%, black 94%, transparent)",
            }}
          >
            <source src="/pasa-anime-video.mp4" type="video/mp4" />
          </video>

          {/* Top-Left: Large Bare Anime Icon + Anime Enthusiast Title directly below */}
          <div className="relative z-10 flex flex-col items-start text-left text-[#171717]">
            <svg
              viewBox="0 0 64 64"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="h-20 w-20 sm:h-24 sm:w-24"
              aria-hidden="true"
            >
              {/* Spiky anime hair outline */}
              <path
                d="M14 34L10 26L15 24L13 15L20 18L22 9L29 14L35 7L39 14L48 11L46 19L54 19L49 26L54 31L49 34"
                stroke="currentColor"
                strokeWidth="2.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Ears & rounded chin */}
              <path
                d="M16 36C12.5 36.5 11.5 40 13.5 42.5C14.5 43.7 15.8 44 17 44C18.5 51 24.5 55.5 32 55.5C39.5 55.5 45.5 51 47 44C48.2 44 49.5 43.7 50.5 42.5C52.5 40 51.5 36.5 48 36"
                stroke="currentColor"
                strokeWidth="2.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Sleek curved blindfold */}
              <path
                d="M14.5 33.5C21 29.5 43 29.5 49.5 33.5C50.5 37.5 49.5 42 46 43.5C41.5 45.2 36.5 44.5 32 42.8C27.5 44.5 22.5 45.2 18 43.5C14.5 42 13.5 37.5 14.5 33.5Z"
                fill="currentColor"
              />
              {/* Happy anime smile */}
              <path
                d="M27.5 47.5H36.5C36.2 50.8 34.4 52.5 32 52.5C29.6 52.5 27.8 50.8 27.5 47.5Z"
                stroke="currentColor"
                strokeWidth="2.3"
                strokeLinejoin="round"
              />
            </svg>

            <h3 className="mt-2 font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-[0.98] md:leading-[1.04] tracking-[-0.035em] text-[#171717]">
              <span className="block md:inline">Anime </span>
              <span className="block md:inline">
                Enthusiast<span className="text-[#A58B61]">.</span>
              </span>
            </h3>
          </div>

          {/* Bottom-Left Editorial Content — pure clear text, zero box/border */}
          <div className="relative z-10 mt-auto pt-28 sm:pt-36 md:pt-44 max-w-[220px] sm:max-w-[280px] md:max-w-xl">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#7A613B] mb-2.5 md:mb-3">
              Storytelling &amp; Visual Craft
            </p>

            <p className="max-w-lg text-sm sm:text-base lg:text-[17px] leading-[1.75] md:leading-[1.8] text-[#171717]/90">
              When I&apos;m not shipping code or refining layouts, you&apos;ll
              usually find me deep into a great anime series or flipping through
              manga panels. The bold framing, pacing, emotional storytelling,
              and obsessive attention to visual detail in manga and anime
              directly inspire how I approach composition and craft.
            </p>

            <div className="mt-6 md:mt-7 flex flex-wrap gap-2">
              {ANIME_TAGS.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-[#171717]/15 bg-[#E5DED0]/90 px-4 py-1.5 text-xs font-medium text-[#171717]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
