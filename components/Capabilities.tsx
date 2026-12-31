"use client";

import { motion } from "framer-motion";

const CAPABILITIES = [
  {
    index: "01",
    title: "UI / UX Design",
    description:
      "Designing calm, structured layouts with clear hierarchy, thoughtful spacing, and responsive flows across desktop and mobile.",
    tools: ["Interface Design", "Wireframing", "Responsive Systems", "Prototyping"],
  },
  {
    index: "02",
    title: "Frontend Engineering",
    description:
      "Translating designs into fast, accessible interfaces using modern React architecture and clean component systems.",
    tools: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    index: "03",
    title: "Backend & APIs",
    description:
      "Building reliable server-side logic, relational data models, and secure REST APIs that power full-stack web applications.",
    tools: ["Python", "Django", "REST Framework", "PostgreSQL"],
  },
];

export default function Capabilities() {
  return (
    <section id="capabilities" className="py-20 md:py-28 scroll-mt-24">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55 }}
          className="mb-14"
        >
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#A58B61] mb-3">
            03 / Capabilities
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#171717]">
            What I Do &amp; Tools I Use
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {CAPABILITIES.map((cap, idx) => (
            <motion.div
              key={cap.index}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="bg-[#E5DED0] border border-[#171717]/10 p-7 sm:p-8 flex flex-col justify-between"
            >
              <div>
                <span className="text-xs font-mono tracking-[0.18em] text-[#A58B61]">
                  {cap.index}
                </span>
                <h3 className="mt-4 font-serif text-2xl font-normal text-[#171717]">
                  {cap.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#524E47]">
                  {cap.description}
                </p>
              </div>

              <ul className="mt-7 pt-5 border-t border-[#171717]/10 flex flex-wrap gap-2">
                {cap.tools.map((tool) => (
                  <li
                    key={tool}
                    className="text-xs px-2.5 py-1 bg-[#F3EFE6] text-[#171717]/80 border border-[#171717]/8"
                  >
                    {tool}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
