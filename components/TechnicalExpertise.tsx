"use client";

import { useRef, useState, PointerEvent } from "react";
import Image from "next/image";
import { motion, useAnimationFrame, useMotionValue } from "framer-motion";

const EXPERTISE_CARDS = [
  {
    title: "Languages & Frameworks",
    items: [
      "Python / Django",
      "JavaScript (ES6+)",
      "React",
      "Tailwind CSS & Bootstrap",
      "HTML5 & Modern CSS",
    ],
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
        <polyline points="8 6 2 12 8 18" />
        <polyline points="16 6 22 12 16 18" />
      </svg>
    ),
  },
  {
    title: "Backend & Databases",
    items: [
      "Django REST Framework",
      "PostgreSQL",
      "REST API Architecture",
      "JWT Authentication",
      "Database Schema Design",
    ],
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
        <ellipse cx="12" cy="5" rx="8" ry="3" />
        <path d="M4 5v14c0 1.66 3.58 3 8 3s8-1.34 8-3V5" />
        <path d="M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3" />
      </svg>
    ),
  },
  {
    title: "Design & Workflow",
    items: [
      "UI / UX & Premium Design",
      "Figma Prototyping",
      "Git & GitHub",
      "Vercel Deployments",
      "Mobile-First Optimization",
    ],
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
];

const TECHNOLOGIES = [
  { name: "React", logo: "/logos/react.svg" },
  { name: "Python", logo: "/logos/python.svg" },
  { name: "Django", logo: "/logos/django.svg" },
  { name: "JavaScript", logo: "/logos/javascript.svg" },
  { name: "Tailwind CSS", logo: "/logos/tailwind.svg" },
  { name: "PostgreSQL", logo: "/logos/postgresql.svg" },
  { name: "REST API", logo: "/logos/api.svg" },
  { name: "HTML5", logo: "/logos/html.svg" },
  { name: "CSS3", logo: "/logos/css.svg" },
  { name: "Bootstrap", logo: "/logos/bootstrap.svg" },
  { name: "Figma", logo: "/logos/figma.svg" },
  { name: "Git", logo: "/logos/git.svg" },
  { name: "GitHub", logo: "/logos/github.svg" },
  { name: "VS Code", logo: "/logos/vscode.svg" },
  { name: "Vercel", logo: "/logos/vercel.svg" },
];

function DraggableTechMarquee() {
  const trackRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const isDraggingRef = useRef(false);
  const isHoveredRef = useRef(false);
  const lastPointerX = useRef(0);
  const [grabbing, setGrabbing] = useState(false);

  const wrapX = (next: number) => {
    const track = trackRef.current;
    if (!track) return next;
    const halfWidth = track.scrollWidth / 2;
    if (halfWidth <= 0) return next;
    let wrapped = next;
    while (wrapped <= -halfWidth) wrapped += halfWidth;
    while (wrapped > 0) wrapped -= halfWidth;
    return wrapped;
  };

  useAnimationFrame((_, delta) => {
    if (isDraggingRef.current || isHoveredRef.current) return;
    // Calm continuous motion (px per second)
    const speed = 42;
    const next = x.get() - (speed * delta) / 1000;
    x.set(wrapX(next));
  });

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    isDraggingRef.current = true;
    lastPointerX.current = e.clientX;
    setGrabbing(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    const dx = e.clientX - lastPointerX.current;
    lastPointerX.current = e.clientX;
    x.set(wrapX(x.get() + dx));
  };

  const handlePointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    setGrabbing(false);
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  return (
    <div
      onMouseEnter={() => {
        isHoveredRef.current = true;
      }}
      onMouseLeave={() => {
        isHoveredRef.current = false;
      }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      className={`relative w-full overflow-hidden py-1 select-none touch-pan-y ${
        grabbing ? "cursor-grabbing" : "cursor-grab"
      }`}
      style={{
        WebkitMaskImage:
          "linear-gradient(to right, transparent, black 6%, black 94%, transparent)",
        maskImage:
          "linear-gradient(to right, transparent, black 6%, black 94%, transparent)",
      }}
    >
      <motion.div
        ref={trackRef}
        style={{ x }}
        className="flex w-max will-change-transform"
      >
        {[0, 1].map((copy) => (
          <div
            key={copy}
            aria-hidden={copy === 1}
            className="flex shrink-0 items-center gap-3 pr-3"
          >
            {TECHNOLOGIES.map((tech) => (
              <div
                key={`${copy}-${tech.name}`}
                className="group inline-flex shrink-0 items-center gap-2.5 rounded-xl border border-[#171717]/10 bg-[#E5DED0]/45 px-4 py-2.5 transition-colors duration-200 hover:border-[#A58B61] hover:bg-[#E5DED0]/85"
              >
                <Image
                  src={tech.logo}
                  alt={`${tech.name} logo`}
                  width={20}
                  height={20}
                  draggable={false}
                  className="pointer-events-none h-5 w-5 object-contain transition-transform duration-200 group-hover:scale-110"
                />
                <span className="text-xs sm:text-sm font-medium text-[#171717] whitespace-nowrap">
                  {tech.name}
                </span>
              </div>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  );
}

export default function TechnicalExpertise() {
  return (
    <section
      id="expertise"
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
              Technical Expertise
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold leading-[1.1] tracking-[-0.03em] text-[#171717]">
              Tools &amp; Stack<span className="text-[#A58B61]">.</span>
            </h2>
          </div>

          <p className="max-w-md text-sm sm:text-base leading-relaxed text-[#524E47]">
            The core languages, frameworks, and tools I use to design, build,
            and ship dependable web products.
          </p>
        </motion.div>

        {/* Top Row: 3 Categorized Expertise Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-7">
          {EXPERTISE_CARDS.map((card, idx) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                duration: 0.45,
                delay: idx * 0.07,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group flex flex-col rounded-2xl bg-[#F3EFE6] border border-[#171717]/10 p-7 sm:p-8 shadow-[0_14px_34px_-12px_rgba(23,23,23,0.12)] transition-all duration-300 hover:-translate-y-1 hover:border-[#A58B61] hover:shadow-[0_22px_44px_-14px_rgba(23,23,23,0.18)]"
            >
              {/* Elevated Squircle Icon Badge */}
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl border border-[#171717]/10 bg-[#E5DED0] text-[#171717] shadow-[0_8px_18px_-4px_rgba(23,23,23,0.12)] transition-all duration-300 group-hover:border-[#171717] group-hover:bg-[#171717] group-hover:text-[#F3EFE6]">
                {card.icon}
              </div>

              <h3 className="font-display text-xl font-bold tracking-[-0.02em] text-[#171717]">
                {card.title}
              </h3>

              <ul className="mt-5 space-y-3">
                {card.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 text-sm text-[#524E47]"
                  >
                    <span
                      className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#A58B61]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Bottom Full-Width Card: Draggable Technologies Marquee */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 sm:mt-7 rounded-2xl bg-[#F3EFE6] border border-[#171717]/10 p-6 sm:p-8 shadow-[0_14px_34px_-12px_rgba(23,23,23,0.12)]"
        >
          <div className="flex items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#171717]/10 bg-[#E5DED0] text-[#171717]">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-4 h-4"
                >
                  <polygon points="12 2 2 7 12 12 22 7 12 2" />
                  <polyline points="2 17 12 22 22 17" />
                  <polyline points="2 12 12 17 22 12" />
                </svg>
              </span>
              <h3 className="font-display text-lg sm:text-xl font-bold tracking-[-0.02em] text-[#171717]">
                Technologies I Work With
              </h3>
            </div>

            <span className="hidden sm:inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[#8C734B]">
              Drag ↔
            </span>
          </div>

          <DraggableTechMarquee />
        </motion.div>
      </div>
    </section>
  );
}
