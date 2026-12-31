"use client";

import Image from "next/image";
import { motion } from "framer-motion";

type Project = {
  number: string;
  title: string;
  category: string;
  description: string;
  tech: string[];
  image: string;
  link: string;
};

const PROJECTS: Project[] = [
  {
    number: "01",
    title: "PASA FullTech Ecommerce",
    category: "Full-Stack Platform",
    description:
      "An end-to-end ecommerce application featuring JWT authentication, category and brand filtering, cart management, and a PostgreSQL-backed Django REST API.",
    tech: ["React", "Django REST", "PostgreSQL", "JWT"],
    image: "/pasa-fulltech.png",
    link: "https://pasa-full-tech-ecommerce.vercel.app/",
  },
  {
    number: "02",
    title: "PASA Fitness Tracker",
    category: "Health & Analytics App",
    description:
      "A personal health tracker for monitoring daily calories, workouts, BMI, hydration, and weight trends with visual progress charts and secure user accounts.",
    tech: ["React", "Django REST", "PostgreSQL", "Chart.js"],
    image: "/pasa-fitness.png",
    link: "https://pasa-fitness.vercel.app",
  },
  {
    number: "03",
    title: "Benjamin Shrestha Portfolio",
    category: "Client Portfolio",
    description:
      "A tailored portfolio website designed and built for a video editor to showcase reels, creative work, and client services with a responsive layout.",
    tech: ["React", "Bootstrap", "JavaScript", "CSS"],
    image: "/benjaminshrestha-portfolio.png",
    link: "https://benjaminshrestha.com.np",
  },
  {
    number: "04",
    title: "Pasang Personal Website",
    category: "Design & Engineering",
    description:
      "My personal web presence exploring editorial typography, calm color systems, and fast static/SSR performance built with Next.js and Tailwind CSS.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    image: "/pasa-portfolio.png",
    link: "https://github.com/pasangt6721-cpu/Pasang-Portfolio",
  },
];

export default function Projects() {
  return (
    <section
      id="work"
      className="py-20 md:py-28 bg-[#E5DED0]/65 border-y border-[#171717]/10 scroll-mt-24"
    >
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14"
        >
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#A58B61] mb-3">
              02 / Selected Work
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#171717]">
              Recent Projects
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-base leading-relaxed text-[#524E47]">
            A focused selection of client work and full-stack applications built
            with attention to usability and clean architecture.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {PROJECTS.map((project, idx) => (
            <motion.article
              key={project.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: idx * 0.06 }}
              className="group flex flex-col bg-[#F3EFE6] border border-[#171717]/10 transition-colors duration-300 hover:border-[#A58B61]/70"
            >
              {/* Preview Image */}
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="relative aspect-[16/10] w-full overflow-hidden bg-[#E5DED0] border-b border-[#171717]/8 block"
              >
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </a>

              {/* Card Content */}
              <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                <div>
                  <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-[#A58B61] mb-3">
                    <span>{project.number}</span>
                    <span>{project.category}</span>
                  </div>

                  <h3 className="font-serif text-2xl font-normal text-[#171717] group-hover:text-[#A58B61] transition-colors duration-200">
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {project.title}
                    </a>
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#524E47]">
                    {project.description}
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-[#171717]/8 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((item) => (
                      <span
                        key={item}
                        className="text-[11px] px-2.5 py-1 bg-[#E5DED0] text-[#524E47] tracking-wide"
                      >
                        {item}
                      </span>
                    ))}
                  </div>

                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-medium uppercase tracking-[0.14em] text-[#171717] hover:text-[#A58B61] transition-colors inline-flex items-center gap-1.5"
                  >
                    Visit
                    <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
