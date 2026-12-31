"use client";

import { motion } from "framer-motion";

const HIGHLIGHTS = [
  { label: "Location", value: "Nepal (GMT+5:45)" },
  { label: "Discipline", value: "UI/UX & Full-Stack Web" },
  { label: "Status", value: "Open to freelance & roles" },
];

export default function About() {
  return (
    <section
      id="about"
      className="py-20 md:py-28 border-t border-[#171717]/10 scroll-mt-24"
    >
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left Header */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-4"
          >
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#A58B61] mb-3">
              01 / About
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-normal leading-tight text-[#171717]">
              Quiet design, solid engineering.
            </h2>
          </motion.div>

          {/* Right Bio & Details */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="lg:col-span-8 space-y-6"
          >
            <p className="text-base sm:text-lg leading-[1.8] text-[#171717]/85">
              I&apos;m Pasang Gole, a developer from Nepal focused on creating
              digital products that feel effortless to use. I care about
              structure, readable typography, and writing maintainable code that
              scales cleanly from idea to production.
            </p>

            <p className="text-base leading-[1.8] text-[#524E47]">
              Whether designing a focused portfolio or architecting a full-stack
              application with React, Next.js, and Django REST Framework, I aim
              for work that strips away visual noise and lets the product speak
              for itself.
            </p>

            {/* Key Facts */}
            <div className="pt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {HIGHLIGHTS.map((item) => (
                <div
                  key={item.label}
                  className="bg-[#E5DED0] border border-[#171717]/8 px-5 py-4"
                >
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[#A58B61] mb-1.5">
                    {item.label}
                  </p>
                  <p className="text-sm font-medium text-[#171717]">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
