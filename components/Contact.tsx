"use client";

import { useState, ChangeEvent, FormEvent } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";

type Status = "idle" | "sending" | "success" | "error";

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
      className="py-20 md:py-28 border-t border-[#171717]/10 scroll-mt-24"
    >
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5"
          >
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#A58B61] mb-3">
              04 / Contact
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-normal leading-tight text-[#171717]">
              Let&apos;s build something thoughtful together.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#524E47]">
              Have a project in mind, need a clean website, or looking for a
              developer to collaborate with? Send a note and I&apos;ll get back
              to you promptly.
            </p>

            <div className="mt-10 pt-8 border-t border-[#171717]/10 space-y-4 text-sm">
              <div>
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#A58B61] mb-1">
                  Based In
                </p>
                <p className="text-[#171717]">Nepal · Available Worldwide</p>
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#A58B61] mb-1">
                  Social
                </p>
                <div className="flex items-center gap-5 text-[#524E47]">
                  <a
                    href="https://github.com/pasangt6721-cpu"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#171717] transition-colors"
                  >
                    GitHub
                  </a>
                  <a
                    href="https://www.linkedin.com/in/pasang-tamang-758869333/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#171717] transition-colors"
                  >
                    LinkedIn
                  </a>
                  <a
                    href="https://www.instagram.com/pasangt672/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#171717] transition-colors"
                  >
                    Instagram
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Clean Form */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="lg:col-span-7 bg-[#E5DED0] border border-[#171717]/10 p-7 sm:p-10"
          >
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-[11px] uppercase tracking-[0.18em] text-[#524E47] mb-2"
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
                    className="w-full bg-[#F3EFE6] border border-[#171717]/15 px-4 py-3 text-sm text-[#171717] placeholder:text-[#524E47]/60 focus:outline-none focus:border-[#A58B61] transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-[11px] uppercase tracking-[0.18em] text-[#524E47] mb-2"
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
                    className="w-full bg-[#F3EFE6] border border-[#171717]/15 px-4 py-3 text-sm text-[#171717] placeholder:text-[#524E47]/60 focus:outline-none focus:border-[#A58B61] transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="phone"
                    className="block text-[11px] uppercase tracking-[0.18em] text-[#524E47] mb-2"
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
                    className="w-full bg-[#F3EFE6] border border-[#171717]/15 px-4 py-3 text-sm text-[#171717] placeholder:text-[#524E47]/60 focus:outline-none focus:border-[#A58B61] transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="service"
                    className="block text-[11px] uppercase tracking-[0.18em] text-[#524E47] mb-2"
                  >
                    Service
                  </label>
                  <select
                    id="service"
                    name="service"
                    required
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full bg-[#F3EFE6] border border-[#171717]/15 px-4 py-3 text-sm text-[#171717] focus:outline-none focus:border-[#A58B61] transition-colors"
                  >
                    <option value="">Select a service</option>
                    <option value="UI/UX Design">UI/UX Design</option>
                    <option value="Frontend Development">
                      Frontend Development
                    </option>
                    <option value="Backend / Full-Stack Development">
                      Backend / Full-Stack Development
                    </option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-[11px] uppercase tracking-[0.18em] text-[#524E47] mb-2"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me a bit about your project, timeline, and goals..."
                  className="w-full resize-none bg-[#F3EFE6] border border-[#171717]/15 px-4 py-3 text-sm text-[#171717] placeholder:text-[#524E47]/60 focus:outline-none focus:border-[#A58B61] transition-colors"
                />
              </div>

              {status === "success" && (
                <p className="text-sm text-[#171717] bg-[#F3EFE6] border-l-2 border-[#A58B61] px-4 py-3">
                  Thank you — your message has been sent. I&apos;ll be in touch
                  soon.
                </p>
              )}

              {status === "error" && (
                <p className="text-sm text-red-900 bg-red-50 border-l-2 border-red-700 px-4 py-3">
                  Something went wrong while sending your message. Please try
                  again.
                </p>
              )}

              <button
                type="submit"
                disabled={status === "sending"}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-[#171717] px-8 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-[#F3EFE6] transition-colors duration-300 hover:bg-[#A58B61] disabled:opacity-60 cursor-pointer"
              >
                {status === "sending" ? "Sending..." : "Send Message"}
                {status !== "sending" && <span aria-hidden="true">→</span>}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
