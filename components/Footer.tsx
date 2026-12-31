export default function Footer() {
  return (
    <footer className="border-t border-[#171717]/10 bg-[#F3EFE6] py-10">
      <div className="max-w-6xl mx-auto px-6 md:px-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#524E47]">
        <p>© {new Date().getFullYear()} Pasang Gole. All rights reserved.</p>

        <div className="flex items-center gap-6">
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
          <a
            href="#"
            className="text-[#A58B61] hover:text-[#171717] transition-colors"
          >
            Top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
