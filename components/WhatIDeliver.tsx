"use client";

import { motion } from "framer-motion";

const DELIVERABLES = [
  {
    title: "Custom Software Development",
    painPoint:
      "Struggling with off-the-shelf tools that don't fit your unique workflow or business model?",
    solution:
      "I engineer tailor-made full-stack web applications using React, Python, and Django — delivering clean, modular code built to scale alongside your product.",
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
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="5" />
        <circle cx="12" cy="12" r="1.5" fill="currentColor" />
      </svg>
    ),
  },
  {
    title: "DevOps & Quality Assurance",
    painPoint:
      "Tired of fragile deployments, unexpected regressions, or broken layouts after every release?",
    solution:
      "I set up reliable deployment workflows, clean environment configs, and thorough cross-device QA testing so every update ships predictably and stays stable.",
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
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <polyline points="9 12 11 14 15 10" />
      </svg>
    ),
  },
  {
    title: "Software Redesign",
    painPoint:
      "Losing trust because your existing website or app feels dated, cluttered, or awkward on mobile?",
    solution:
      "I transform legacy interfaces into calm, modern, mobile-first experiences with sharp typography and clear hierarchy that make a strong first impression.",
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
        <rect x="3" y="3" width="18" height="18" rx="3" />
        <path d="M3 9h18" />
        <path d="M9 21V9" />
      </svg>
    ),
  },
  {
    title: "Performance Optimization",
    painPoint:
      "Slow page loads and sluggish interactions quietly driving users away before they take action?",
    solution:
      "I track down bottlenecks, trim heavy assets and slow database queries, and tune rendering so your site loads fast and feels snappy on every device.",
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
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
      </svg>
    ),
  },
  {
    title: "API Handling",
    painPoint:
      "Dealing with messy endpoints, fragile third-party integrations, or inconsistent backend data?",
    solution:
      "I architect structured Django REST APIs, clean PostgreSQL models, secure JWT authentication, and dependable third-party integrations built for clarity.",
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
        <circle cx="6" cy="6" r="2.5" />
        <circle cx="18" cy="6" r="2.5" />
        <circle cx="12" cy="18" r="2.5" />
        <path d="M8.2 7.2L10.8 15.8" />
        <path d="M15.8 7.2L13.2 15.8" />
        <path d="M8.5 6h7" />
      </svg>
    ),
  },
  {
    title: "UI / UX Designing",
    painPoint:
      "Have a strong product idea, but unsure how to turn it into an interface users enjoy navigating?",
    solution:
      "I craft clean visual systems, thoughtful spacing, and responsive user flows that strip away visual noise and make your product intuitive from click one.",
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
        <path d="M12 19l7-7 3 3-7 7-3-3z" />
        <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" />
        <path d="M2 2l7.586 7.586" />
        <circle cx="11" cy="11" r="2" />
      </svg>
    ),
  },
];

export default function WhatIDeliver() {
  return (
    <section
      id="deliver"
      className="relative w-full bg-[#E5DED0]/65 border-y border-[#171717]/10 py-20 sm:py-24 lg:py-32 scroll-mt-20"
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
              What I Deliver
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold leading-[1.1] tracking-[-0.03em] text-[#171717]">
              Practical engineering, clean design
              <span className="text-[#A58B61]">.</span>
            </h2>
          </div>

          <p className="max-w-md text-sm sm:text-base leading-relaxed text-[#524E47]">
            Full-stack web development and premium web design services in Nepal
            — solving real problems with structured code, sharp interfaces, and
            dependable delivery.
          </p>
        </motion.div>

        {/* 6-Card Deliverables Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {DELIVERABLES.map((item, idx) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                duration: 0.45,
                delay: idx * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group relative flex flex-col overflow-hidden rounded-2xl bg-[#F3EFE6] border border-[#171717]/10 p-7 sm:p-8 shadow-[0_14px_34px_-12px_rgba(23,23,23,0.12)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#A58B61] hover:shadow-[0_24px_48px_-14px_rgba(23,23,23,0.18)]"
            >
              {/* Elevated Squircle Icon Badge */}
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl border border-[#171717]/10 bg-[#E5DED0] text-[#171717] shadow-[0_8px_18px_-4px_rgba(23,23,23,0.14)] transition-all duration-300 group-hover:border-[#171717] group-hover:bg-[#171717] group-hover:text-[#F3EFE6] group-hover:shadow-[0_10px_22px_-4px_rgba(23,23,23,0.25)]">
                {item.icon}
              </div>

              {/* Card Title */}
              <h3 className="font-display text-xl sm:text-[1.35rem] font-bold leading-snug tracking-[-0.02em] text-[#171717]">
                {item.title}
              </h3>

              {/* Pain Point Block */}
              <div className="mt-5">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#8C734B]">
                  Pain Point:
                </p>
                <p className="mt-1.5 text-sm leading-relaxed italic text-[#524E47]">
                  {item.painPoint}
                </p>
              </div>

              {/* Clean Hairline Divider */}
              <div
                aria-hidden="true"
                className="my-5 h-px w-full bg-[#171717]/10 transition-colors duration-300 group-hover:bg-[#A58B61]/35"
              />

              {/* Solution Copy */}
              <p className="text-sm leading-[1.75] text-[#171717]/85">
                {item.solution}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
