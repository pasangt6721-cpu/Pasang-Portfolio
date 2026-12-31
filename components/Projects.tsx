"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/cn";

type Category = "All" | "Full-Stack" | "Frontend & UI";

type Project = {
  id: string;
  title: string;
  category: Exclude<Category, "All">;
  badge: string;
  description: string;
  tech: string[];
  image: string;
  link: string;
  ctaLabel: string;
};

const CATEGORIES: Category[] = ["All", "Full-Stack", "Frontend & UI"];

const PROJECTS: Project[] = [
  {
    id: "pasa-fulltech",
    title: "PASA FullTech Ecommerce",
    category: "Full-Stack",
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
    category: "Full-Stack",
    badge: "Health & Analytics",
    description:
      "Full-stack fitness tracker for monitoring daily calories, workouts, BMI, hydration, and weight trends with visual progress charts and user accounts.",
    tech: ["React", "Python", "Django REST", "PostgreSQL", "Chart.js"],
    image: "/pasa-fitness.png",
    link: "https://pasa-fitness.vercel.app",
    ctaLabel: "View Live",
  },
  {
    id: "benjamin-portfolio",
    title: "Benjamin Shrestha Portfolio",
    category: "Frontend & UI",
    badge: "Client Website",
    description:
      "Custom portfolio designed and built for a video editor to showcase reels, creative projects, and client services with a clean responsive layout.",
    tech: ["React", "JavaScript", "Bootstrap", "CSS"],
    image: "/benjaminshrestha-portfolio.png",
    link: "https://benjaminshrestha.com.np",
    ctaLabel: "View Live",
  },
  {
    id: "pasang-portfolio",
    title: "Pasang Personal Website",
    category: "Frontend & UI",
    badge: "Design & Engineering",
    description:
      "Personal portfolio exploring editorial typography, calm Warm Cream & Soft Beige surfaces, mobile-first layouting, and smooth interactive motion.",
    tech: ["React", "Tailwind CSS", "Framer Motion"],
    image: "/pasa-portfolio.png",
    link: "https://github.com/pasangt6721-cpu/Pasang-Portfolio",
    ctaLabel: "View Source",
  },
];

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState<Category>("All");

  const filteredProjects =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  return (
    <section
      id="work"
      className="relative w-full bg-[#F3EFE6] py-20 sm:py-24 lg:py-32 scroll-mt-20"
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8 md:px-12">
        {/* Section Header + Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-16"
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

          {/* Clean Pill Filter */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="inline-flex self-start lg:self-end items-center gap-1.5 rounded-full border border-[#171717]/12 bg-[#E5DED0]/70 p-1.5"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={cn(
                    "rounded-full px-4 py-2 text-xs font-medium tracking-wide transition-all duration-200 cursor-pointer",
                    isActive
                      ? "bg-[#171717] text-[#F3EFE6] shadow-[0_4px_12px_rgba(23,23,23,0.16)]"
                      : "text-[#524E47] hover:text-[#171717]"
                  )}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-7 sm:gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{
                  duration: 0.4,
                  delay: idx * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group flex flex-col overflow-hidden rounded-3xl bg-[#E5DED0]/75 border border-[#171717]/10 shadow-[0_14px_34px_-14px_rgba(23,23,23,0.12)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#A58B61] hover:shadow-[0_24px_48px_-14px_rgba(23,23,23,0.18)]"
              >
                {/* Inset Framed Project Preview */}
                <div className="p-3.5 sm:p-4 pb-0">
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative block aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#171717]/10 bg-[#F3EFE6]"
                  >
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />

                    {/* Subtle Floating Category Pill */}
                    <span className="absolute top-3 left-3 z-10 rounded-full border border-[#171717]/10 bg-[#F3EFE6]/92 px-3 py-1 text-[11px] font-medium tracking-wide text-[#171717] backdrop-blur-sm">
                      {project.badge}
                    </span>
                  </a>
                </div>

                {/* Card Details */}
                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div>
                    <h3 className="font-display text-xl sm:text-2xl font-bold tracking-[-0.02em] text-[#171717] transition-colors duration-200 group-hover:text-[#171717]">
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-[#8C734B] transition-colors"
                      >
                        {project.title}
                      </a>
                    </h3>

                    <p className="mt-2.5 text-sm leading-[1.7] text-[#524E47]">
                      {project.description}
                    </p>
                  </div>

                  <div>
                    <div
                      aria-hidden="true"
                      className="my-5 h-px w-full bg-[#171717]/10 transition-colors duration-300 group-hover:bg-[#A58B61]/35"
                    />

                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <div className="flex flex-wrap gap-1.5">
                        {project.tech.map((item) => (
                          <span
                            key={item}
                            className="rounded-full border border-[#171717]/10 bg-[#F3EFE6] px-2.5 py-1 text-[11px] font-medium text-[#171717]/80"
                          >
                            {item}
                          </span>
                        ))}
                      </div>

                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#171717] transition-colors duration-200 group-hover:text-[#8C734B]"
                      >
                        <span>{project.ctaLabel}</span>
                        <span aria-hidden="true">↗</span>
                      </a>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
