"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";

const links = [
  { label: "Sobre", href: "#about" },
  { label: "Habilidades", href: "#skills" },
  { label: "Experiência", href: "#experiences" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header
      className={`fixed left-0 top-0 z-50 w-full transition-all duration-500 ${
        scrolled
          ? "border-b border-white/20 bg-primary/90 shadow-lg shadow-black/5 backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto grid max-w-360 grid-cols-3 items-center px-8 py-5">
        {/* Logo */}
        <div className="flex items-center">
          <a href="#about" className="group flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center bg-white text-lg font-bold text-primary transition-transform duration-300 group-hover:rotate-6">
              Y.
            </span>
          </a>
        </div>

        {/* Navegação */}
        <div className="flex items-center justify-center gap-9">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative py-2 text-sm font-medium text-white/85 transition-colors hover:text-white"
            >
              {link.label}

              <span className="absolute bottom-0 left-0 h-0.5 w-0 bg-accent transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </div>

        {/* Contato */}
        <div className="flex justify-end">
          <a
            href="#contact"
            className="group flex items-center gap-3 border border-white/60 px-5 py-3 text-sm font-semibold text-white transition-all duration-300 hover:border-white hover:bg-white hover:text-primary"
          >
            Vamos conversar
            <ArrowUpRight
              size={17}
              className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </a>
        </div>
      </nav>
    </header>
  );
}
