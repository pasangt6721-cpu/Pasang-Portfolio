"use client";

import { useState, TouchEvent } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/cn";

type Project = {
  id: string;
  title: string;
  badge: string;
  description: string;
  tech: string[];
  image: string;
  link: string;
  ctaLabel: string;
};

const PROJECTS: Project[] = [
  {
    id: "kairos-consultancy-multipage",
    title: "Kairos Consultancy Portal",
    badge: "Multi-Page Consultancy",
    description:
      "A full multi-page study abroad consultancy platform covering destinations, test preparation, services, blogs, and student applications powered by a Django backend with HTML and Tailwind CSS.",
    tech: ["Django", "HTML", "Tailwind CSS", "Multi-Page"],
    image: "/kairos-consultancy-multipage.jpg",
    link: "https://kairos-demo-consultancy.vercel.app/",
    ctaLabel: "View Live",
  },
  {
    id: "kairos-cafe",
    title: "Kairos Cafe",
    badge: "Multi-Page Cafe Site",
    description:
      "A lively multi-page cafe website featuring an illustrated hero, menu browsing, gallery, light/dark mode toggle, and table reservations powered by React, Tailwind CSS, and EmailJS.",
    tech: ["React", "Tailwind CSS", "EmailJS", "Multi-Page"],
    image: "/kairos-cafe.jpg",
    link: "https://kairos-demo-cafe.vercel.app/",
    ctaLabel: "View Live",
  },
  {
    id: "kairos-travel",
    title: "Kairos Travel Nepal",
    badge: "Multi-Page Travel Site",
    description:
      "A multi-page Himalayan travel and trekking website showcasing Nepal tours, photo galleries, and custom trip planning built with Django, HTML, and Tailwind CSS.",
    tech: ["Django", "HTML", "Tailwind CSS", "Multi-Page"],
    image: "/kairos-travel.jpg",
    link: "https://kairos-demo-travel.vercel.app/",
    ctaLabel: "View Live",
  },
  {
    id: "kairos-consultancy",
    title: "Kairos Study Abroad",
    badge: "Consultancy Landing Page",
    description:
      "A clean single-page study abroad consultancy website featuring an interactive 3D destination globe, route previews from Kathmandu, counseling booking with EmailJS, and a responsive React & Tailwind CSS frontend.",
    tech: ["React", "Tailwind CSS", "EmailJS", "Frontend"],
    image: "/kairos-consultancy.jpg",
    link: "https://kairos-demo-consultancy-single-page.vercel.app/",
    ctaLabel: "View Live",
  },
  {
    id: "rudrakshalok",
    title: "RudrakshaLok",
    badge: "Full-Stack Ecommerce",
    description:
      "A live Nepali Rudraksha ecommerce platform featuring product search, currency switching, shopping cart, consultations, blogs, and a full Django admin panel connected to a live database.",
    tech: ["Django", "HTML", "Tailwind CSS", "Admin Panel", "Database"],
    image: "/rudrakshalok.jpg",
    link: "https://rudrakshalok.com/",
    ctaLabel: "View Live",
  },
  {
    id: "glowranest",
    title: "GlowraNest",
    badge: "Full-Stack Ecommerce",
    description:
      "A live Korean beauty and skincare ecommerce store featuring product search, categorized catalog, wishlist, blog, direct WhatsApp & Messenger support, and a database-backed Django admin panel.",
    tech: ["Django", "HTML", "Tailwind CSS", "Admin Panel", "Database"],
    image: "/glowranest.jpg",
    link: "https://www.glowranest.com/",
    ctaLabel: "View Live",
  },
  {
    id: "kathmandu-forge",
    title: "Kathmandu Forge",
    badge: "Full-Stack Ecommerce",
    description:
      "A handcrafted Nepali blades and forging-on-demand ecommerce platform featuring curated collections, custom blade requests, resources, blogs, wishlist, cart, and a database-connected Django admin panel.",
    tech: ["Django", "HTML", "Tailwind CSS", "Admin Panel", "Database"],
    image: "/kathmandu-forge.jpg",
    link: "https://www.kathmanduforge.com/",
    ctaLabel: "View Live",
  },
  {
    id: "pasa-fulltech",
    title: "PASA FullTech Ecommerce",
    badge: "Full-Stack Platform",
    description:
      "End-to-end ecommerce platform with JWT authentication, category & brand filtering, cart management, and a PostgreSQL-backed Django REST API.",
    tech: ["React", "Python", "Django REST", "PostgreSQL", "JWT"],
    image: "/pasa-fulltech.png",
    link: "https://pasa-full-tech-ecommerce.vercel.app/",
    ctaLabel: "View Live",
  },
  {
    id: "pasa-fitness",
    title: "PASA Fitness Tracker",
    badge: "Health & Analytics",
    description:
      "Full-stack fitness tracker for monitoring daily calories, workouts, BMI, hydration, and weight trends with visual progress charts and user accounts.",
    tech: ["React", "Python", "Django REST", "PostgreSQL", "Chart.js"],
    image: "/pasa-fitness.png",
    link: "https://pasa-fitness.vercel.app",
    ctaLabel: "View Live",
  },
];

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 48 : -48,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction > 0 ? -48 : 48,
    opacity: 0,
  }),
};

export default function Projects() {
  const [[activeIndex, direction], setSlide] = useState<[number, number]>([0, 1]);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  const paginate = (newDirection: number) => {
    setSlide(([prev]) => [
      (prev + newDirection + PROJECTS.length) % PROJECTS.length,
      newDirection,
    ]);
  };

  const goToIndex = (target: number) => {
    if (target === activeIndex) return;
    setSlide([target, target > activeIndex ? 1 : -1]);
  };

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    setTouchStartX(e.touches[0].clientX);
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    if (touchStartX === null) return;
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 45) {
      paginate(diff > 0 ? 1 : -1);
    }
    setTouchStartX(null);
  };

  const project = PROJECTS[activeIndex];
  const currentNum = String(activeIndex + 1).padStart(2, "0");
  const totalNum = String(PROJECTS.length).padStart(2, "0");

  return (
    <section
      id="work"
      className="relative w-full bg-[#F3EFE6] py-20 sm:py-24 lg:py-32 scroll-mt-20"
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8 md:px-12">
        {/* Section Header + Desktop Arrow Controls */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55 }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10 sm:mb-14"
        >
          <div className="max-w-lg">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#8C734B]">
              Projects
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold leading-[1.1] tracking-[-0.03em] text-[#171717]">
              Featured Work<span className="text-[#A58B61]">.</span>
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#524E47]">
              Client sites and full-stack applications engineered with clean
              interfaces and dependable backend architecture.
            </p>
          </div>

          {/* Counter & Side-by-Side Arrow Navigation */}
          <div className="flex items-center gap-4 self-start sm:self-end">
            <span className="font-display text-sm font-medium tracking-[0.14em] text-[#524E47] tabular-nums">
              <span className="text-[#171717] font-bold">{currentNum}</span>
              <span className="mx-1.5 text-[#A58B61]">/</span>
              <span>{totalNum}</span>
            </span>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => paginate(-1)}
                aria-label="Previous project"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#171717]/20 bg-[#E5DED0]/70 text-[#171717] transition-all duration-200 hover:border-[#171717] hover:bg-[#171717] hover:text-[#F3EFE6] active:scale-95 cursor-pointer"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-4 h-4"
                >
                  <line x1="19" y1="12" x2="5" y2="12" />
                  <polyline points="12 19 5 12 12 5" />
                </svg>
              </button>

              <button
                type="button"
                onClick={() => paginate(1)}
                aria-label="Next project"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#171717]/20 bg-[#E5DED0]/70 text-[#171717] transition-all duration-200 hover:border-[#171717] hover:bg-[#171717] hover:text-[#F3EFE6] active:scale-95 cursor-pointer"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-4 h-4"
                >
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </button>
            </div>
          </div>
        </motion.div>

        {/* Single-Project Side-by-Side Showcase */}
        <div
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="relative overflow-hidden rounded-3xl bg-[#E5DED0]/75 border border-[#171717]/10 shadow-[0_18px_45px_-16px_rgba(23,23,23,0.14)]"
        >
          <AnimatePresence mode="wait" custom={direction}>
            <motion.article
              key={project.id}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 lg:grid-cols-12 items-stretch"
            >
              {/* Left Side: Large Framed Preview */}
              <div className="lg:col-span-7 p-4 sm:p-5 lg:p-6">
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative block aspect-[16/10] w-full h-full overflow-hidden rounded-2xl border border-[#171717]/10 bg-[#F3EFE6]"
                >
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    priority={activeIndex === 0}
                    sizes="(max-width: 1024px) 100vw, 60vw"
                    className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </a>
              </div>

              {/* Right Side: Editorial Project Details */}
              <div className="lg:col-span-5 flex flex-col justify-between px-6 pb-7 pt-2 sm:px-8 sm:pb-8 lg:py-9 lg:pr-9 lg:pl-4">
                <div>
                  <div className="flex items-center justify-between gap-3 mb-3">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8C734B]">
                      Project {currentNum}
                    </p>
                    <span className="rounded-full border border-[#171717]/10 bg-[#F3EFE6] px-3 py-1 text-[11px] font-medium tracking-wide text-[#171717]">
                      {project.badge}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl sm:text-3xl font-bold leading-tight tracking-[-0.025em] text-[#171717]">
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#8C734B] transition-colors"
                    >
                      {project.title}
                    </a>
                  </h3>

                  <p className="mt-4 text-sm sm:text-[15px] leading-[1.75] text-[#524E47]">
                    {project.description}
                  </p>
                </div>

                <div className="mt-7">
                  <div
                    aria-hidden="true"
                    className="mb-5 h-px w-full bg-[#171717]/10"
                  />

                  {/* Tech Pills */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-[#171717]/10 bg-[#F3EFE6] px-3 py-1 text-xs font-medium text-[#171717]/85"
                      >
                        {item}
                      </span>
                    ))}
                  </div>

                  {/* Primary Action */}
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 rounded-full bg-[#171717] px-7 py-3.5 text-xs sm:text-sm font-medium tracking-wide text-[#F3EFE6] border border-[#171717] shadow-[0_10px_24px_rgba(23,23,23,0.14)] transition-all duration-200 hover:bg-[#A58B61] hover:border-[#A58B61] active:scale-[0.98]"
                  >
                    <span>{project.ctaLabel}</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </div>
            </motion.article>
          </AnimatePresence>
        </div>

        {/* Bottom Progress Indicators */}
        <div className="mt-7 flex items-center justify-center gap-2">
          {PROJECTS.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => goToIndex(idx)}
                aria-label={`View ${item.title}`}
                aria-current={isActive ? "true" : undefined}
                className={cn(
                  "h-2 rounded-full transition-all duration-300 cursor-pointer",
                  isActive
                    ? "w-8 bg-[#171717]"
                    : "w-2 bg-[#171717]/20 hover:bg-[#A58B61]"
                )}
              />
            );
          })}
        </div>

        {/* Creative Kairos Affiliation Label */}
        <div className="mt-8 flex justify-center">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-[#171717]/12 bg-[#E5DED0]/75 px-5 py-2.5 text-xs sm:text-sm text-[#524E47] shadow-[0_6px_18px_-8px_rgba(23,23,23,0.1)]">
            <span
              className="h-1.5 w-1.5 rounded-full bg-[#A58B61]"
              aria-hidden="true"
            />
            <span>
              I work at{" "}
              <a
                href="https://creativekairos.com"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#171717] underline underline-offset-4 decoration-[#A58B61] transition-colors hover:text-[#8C734B] inline-flex items-center gap-1"
              >
                <span>Creative Kairos</span>
                <span aria-hidden="true" className="text-xs text-[#A58B61]">
                  ↗
                </span>
              </a>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
