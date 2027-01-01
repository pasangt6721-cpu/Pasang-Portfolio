import Image from "next/image";
import {
  FaGithub,
  FaLinkedinIn,
  FaInstagram,
  FaFacebookF,
} from "react-icons/fa";

const QUICK_LINKS = [
  { name: "Home", href: "#top" },
  { name: "About", href: "#about" },
  { name: "What I Deliver", href: "#deliver" },
  { name: "Featured Work", href: "#work" },
  { name: "Tools & Stack", href: "#expertise" },
  { name: "More", href: "#more" },
];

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
];

export default function Footer() {
  return (
    <footer className="relative w-full overflow-hidden bg-[#171717] text-[#F3EFE6] pt-16 sm:pt-20 pb-8">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8 md:px-12">
        {/* Top Editorial Closing Quote */}
        <div className="pb-12 sm:pb-14 border-b border-[#F3EFE6]/10">
          <blockquote className="max-w-3xl">
            <p className="font-display text-2xl sm:text-3xl lg:text-4xl font-medium italic leading-[1.2] tracking-[-0.025em] text-[#F3EFE6]">
              &ldquo;Details are not the details. They make the design.&rdquo;
            </p>
            <footer className="mt-4 text-xs font-semibold uppercase tracking-[0.22em] text-[#A58B61]">
              — Charles Eames
            </footer>
          </blockquote>
        </div>

        {/* Middle Structured Columns */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 py-12 border-b border-[#F3EFE6]/10">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <a
              href="#top"
              className="inline-flex items-center gap-3.5 group"
              aria-label="Pasang Gole Home"
            >
              <Image
                src="/pasa-logo.png"
                alt="Pasang Gole logo"
                width={54}
                height={48}
                className="h-12 w-auto object-contain brightness-0 invert transition-opacity group-hover:opacity-80"
              />
              <span className="font-display text-2xl sm:text-[1.75rem] font-bold tracking-[-0.025em] text-[#F3EFE6]">
                Pasang Gole<span className="text-[#A58B61]">.</span>
              </span>
            </a>

            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#F3EFE6]/65">
              Pasang Gole (Pasang Tamang) — Full Stack Web Developer &amp;
              Premium Web Designer in Nepal building clean interfaces and
              dependable web applications.
            </p>

            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#F3EFE6]/12 bg-[#F3EFE6]/[0.04] px-3.5 py-1.5">
              <span
                className="h-1.5 w-1.5 rounded-full bg-[#A58B61]"
                aria-hidden="true"
              />
              <span className="text-[11px] font-medium tracking-[0.12em] uppercase text-[#F3EFE6]/80">
                Available for Projects
              </span>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A58B61] mb-4">
              Explore
            </p>
            <ul className="grid grid-cols-2 gap-y-3 gap-x-6 text-sm text-[#F3EFE6]/70">
              {QUICK_LINKS.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="hover:text-[#F3EFE6] transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect & Back to Top Column */}
          <div className="md:col-span-3 flex flex-col justify-between gap-7">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A58B61] mb-4">
                Connect
              </p>
              <div className="flex items-center gap-2.5">
                {SOCIALS.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    title={social.label}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F3EFE6]/15 bg-[#F3EFE6]/[0.04] text-[#F3EFE6] transition-all duration-200 hover:border-[#A58B61] hover:bg-[#A58B61] hover:text-[#171717] active:scale-95"
                  >
                    <social.icon className="text-[15px]" />
                  </a>
                ))}
              </div>
            </div>

            <div>
              <a
                href="#top"
                className="inline-flex items-center gap-2 rounded-full border border-[#F3EFE6]/15 px-4 py-2 text-xs font-medium text-[#F3EFE6]/80 transition-colors hover:border-[#A58B61] hover:text-[#F3EFE6]"
              >
                <span>Back to top</span>
                <span aria-hidden="true" className="text-[#A58B61]">
                  ↑
                </span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#F3EFE6]/50">
          <p>© {new Date().getFullYear()} Pasang Gole. All rights reserved.</p>
          <p>Designed &amp; built in Nepal.</p>
        </div>
      </div>
    </footer>
  );
}
