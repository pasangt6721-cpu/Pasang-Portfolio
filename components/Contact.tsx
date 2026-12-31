"use client";

import { useState, ChangeEvent, FormEvent } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import {
  FaFacebookF,
  FaInstagram,
  FaWhatsapp,
  FaLinkedinIn,
  FaGithub,
} from "react-icons/fa";

type Status = "idle" | "sending" | "success" | "error";

const SOCIALS = [
  {
    label: "GitHub",
    href: "https://github.com/pasangt6721-cpu",
    icon: FaGithub,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/pasang-tamang-758869333/",
    icon: FaLinkedinIn,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/pasangt672/",
    icon: FaInstagram,
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/",
    icon: FaFacebookF,
  },
  {
    label: "WhatsApp",
    href: "#contact",
    icon: FaWhatsapp,
  },
];

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });
  const [status, setStatus] = useState<Status>("idle");

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;

    if (name === "phone") {
      const onlyNumbers = value.replace(/\D/g, "").slice(0, 10);
      setFormData((prev) => ({ ...prev, phone: onlyNumbers }));
      return;
    }

    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");

    try {
      await emailjs.send(
        "service_4cn3nzq",
        "template_ofvy6hf",
        {
          from_name: formData.name,
          from_email: formData.email,
          from_phone: formData.phone,
          selected_service: formData.service,
          message: formData.message,
        },
        "HYkTfDUBxoYmw2w9w"
      );

      setStatus("success");
      setFormData({
        name: "",
        email: "",
        phone: "",
        service: "",
        message: "",
      });
    } catch (err) {
      console.error("EmailJS error:", err);
      setStatus("error");
    }
  };

  return (
    <section
      id="contact"
      className="relative w-full bg-[#E5DED0]/65 border-t border-[#171717]/10 py-20 sm:py-24 lg:py-32 scroll-mt-20"
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Column: Warm Invitation & Direct Info */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5"
          >
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#8C734B]">
              Contact
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold leading-[1.08] tracking-[-0.03em] text-[#171717]">
              Let&apos;s build something great together
              <span className="text-[#A58B61]">.</span>
            </h2>
            <p className="mt-4 text-sm sm:text-base leading-[1.75] text-[#524E47]">
              Have a project in mind, need a clean redesign, or want a reliable
              full-stack developer on your team? Drop a message and I&apos;ll
              get back to you promptly.
            </p>

            {/* Quick Info Cards */}
            <div className="mt-8 space-y-3.5">
              <div className="flex items-center gap-4 rounded-2xl border border-[#171717]/10 bg-[#F3EFE6] px-5 py-4 shadow-[0_8px_22px_-10px_rgba(23,23,23,0.1)]">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#171717]/10 bg-[#E5DED0] text-[#171717]">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-5 h-5"
                  >
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#8C734B]">
                    Location
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-[#171717]">
                    Nepal · Working Worldwide
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 rounded-2xl border border-[#171717]/10 bg-[#F3EFE6] px-5 py-4 shadow-[0_8px_22px_-10px_rgba(23,23,23,0.1)]">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#171717]/10 bg-[#E5DED0] text-[#171717]">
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
                    <polyline points="12 7 12 12 15 15" />
                  </svg>
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#8C734B]">
                    Availability
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-[#171717]">
                    Open for freelance &amp; remote roles
                  </p>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="mt-8 pt-6 border-t border-[#171717]/10">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8C734B] mb-3.5">
                Connect Elsewhere
              </p>
              <div className="flex items-center gap-2.5">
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
                      className="flex h-11 w-11 items-center justify-center rounded-full border border-[#171717]/15 bg-[#F3EFE6] text-[#171717] transition-all duration-200 hover:border-[#171717] hover:bg-[#171717] hover:text-[#F3EFE6] active:scale-95"
                    >
                      <social.icon className="text-[16px]" />
                    </a>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Right Column: Elevated Warm Cream Form Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="lg:col-span-7 rounded-3xl bg-[#F3EFE6] border border-[#171717]/10 p-6 sm:p-9 lg:p-10 shadow-[0_18px_45px_-14px_rgba(23,23,23,0.12)]"
          >
            <div className="mb-7">
              <h3 className="font-display text-xl sm:text-2xl font-bold tracking-[-0.02em] text-[#171717]">
                Send a Message
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-[#524E47]">
                Tell me a bit about what you&apos;re building and I&apos;ll
                reply within 24 hours.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#524E47] mb-2"
                  >
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className="w-full rounded-xl bg-[#E5DED0]/45 border border-[#171717]/12 px-4 py-3.5 text-sm text-[#171717] placeholder:text-[#524E47]/60 focus:outline-none focus:border-[#A58B61] focus:bg-[#F3EFE6] transition-all"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#524E47] mb-2"
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="w-full rounded-xl bg-[#E5DED0]/45 border border-[#171717]/12 px-4 py-3.5 text-sm text-[#171717] placeholder:text-[#524E47]/60 focus:outline-none focus:border-[#A58B61] focus:bg-[#F3EFE6] transition-all"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="phone"
                    className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#524E47] mb-2"
                  >
                    WhatsApp / Phone
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    maxLength={10}
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="10-digit number"
                    className="w-full rounded-xl bg-[#E5DED0]/45 border border-[#171717]/12 px-4 py-3.5 text-sm text-[#171717] placeholder:text-[#524E47]/60 focus:outline-none focus:border-[#A58B61] focus:bg-[#F3EFE6] transition-all"
                  />
                </div>

                <div>
                  <label
                    htmlFor="service"
                    className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#524E47] mb-2"
                  >
                    What Do You Need?
                  </label>
                  <select
                    id="service"
                    name="service"
                    required
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full rounded-xl bg-[#E5DED0]/45 border border-[#171717]/12 px-4 py-3.5 text-sm text-[#171717] focus:outline-none focus:border-[#A58B61] focus:bg-[#F3EFE6] transition-all"
                  >
                    <option value="">Select a service</option>
                    <option value="Custom Software Development">
                      Custom Software Development
                    </option>
                    <option value="UI / UX Designing">UI / UX Designing</option>
                    <option value="Software Redesign">Software Redesign</option>
                    <option value="API Handling & Backend">
                      API Handling &amp; Backend
                    </option>
                    <option value="Performance Optimization">
                      Performance Optimization
                    </option>
                    <option value="DevOps & Quality Assurance">
                      DevOps &amp; Quality Assurance
                    </option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#524E47] mb-2"
                >
                  Project Details
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Share your idea, goals, or timeline..."
                  className="w-full resize-none rounded-xl bg-[#E5DED0]/45 border border-[#171717]/12 px-4 py-3.5 text-sm text-[#171717] placeholder:text-[#524E47]/60 focus:outline-none focus:border-[#A58B61] focus:bg-[#F3EFE6] transition-all"
                />
              </div>

              {status === "success" && (
                <p className="rounded-xl bg-[#E5DED0]/70 border-l-2 border-[#A58B61] px-4 py-3 text-sm text-[#171717]">
                  Thank you — your message has been sent. I&apos;ll be in touch
                  soon.
                </p>
              )}

              {status === "error" && (
                <p className="rounded-xl bg-red-50 border-l-2 border-red-700 px-4 py-3 text-sm text-red-900">
                  Something went wrong while sending your message. Please try
                  again.
                </p>
              )}

              <div className="pt-1">
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-3 rounded-full bg-[#171717] px-8 py-4 text-sm font-medium tracking-wide text-[#F3EFE6] border border-[#171717] shadow-[0_10px_24px_rgba(23,23,23,0.16)] transition-all duration-200 hover:bg-[#A58B61] hover:border-[#A58B61] active:scale-[0.98] disabled:opacity-60 cursor-pointer"
                >
                  <span>
                    {status === "sending" ? "Sending..." : "Send Message"}
                  </span>
                  {status !== "sending" && (
                    <span aria-hidden="true" className="text-base leading-none">
                      →
                    </span>
                  )}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
