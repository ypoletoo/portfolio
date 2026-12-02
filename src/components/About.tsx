import Image from "next/image";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { Mail } from "lucide-react";
import { imagePath } from "@/utils/imagePath";

export default function Hero() {
  return (
    <section
      id="about"
      className="flex min-h-screen items-center justify-center bg-primary"
    >
      <div className="relative mx-auto grid w-full max-w-6xl grid-cols-1 overflow-hidden md:min-h-120 md:grid-cols-2">
        <div className="relative z-20 flex flex-col justify-center px-8 pb-10 pt-20 md:px-12 md:py-20">
          <h1 className="relative w-full text-4xl font-bold leading-tight tracking-tight text-white md:w-162.5 md:text-5xl">
            Sou a Yasmin,
            <br />
            Desenvolvedora Full Stack
          </h1>

          <p className="mt-6 max-w-md text-base leading-7 text-white">
            Desenvolvedora Full Stack com experiência na criação e modernização
            de aplicações web, utilizando tecnologias como React, Next.js,
            Node.js e TypeScript.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-5">
            <a
              href="#contact"
              className="bg-white px-9 py-4 text-sm font-semibold text-primary transition hover:bg-background hover:text-primary"
            >
              Entre em contato comigo
            </a>
          </div>

          <div className="mt-10 flex items-center gap-8">
            <div>
              <p className="text-2xl font-bold text-white">4+</p>
              <span className="text-xs text-background">
                Anos de experiência
              </span>
            </div>

            <div>
              <p className="text-2xl font-bold text-white">Full Stack</p>
              <span className="text-xs text-background">
                Desenvolvimento web
              </span>
            </div>
          </div>

          {/* Redes sociais */}
          <div className="mt-8 flex items-center gap-5 text-white">
            <a
              href="https://github.com/ypoletoo"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="transition hover:text-accent"
            >
              <FaGithub size={22} />
            </a>

            <a
              href="https://linkedin.com/in/ypoleto"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="transition hover:text-accent"
            >
              <FaLinkedin size={22} />
            </a>

            <a
              href="mailto:ypoleto@gmail.com"
              aria-label="E-mail"
              className="transition hover:text-accent"
            >
              <Mail size={22} />
            </a>
          </div>
        </div>

        <div className="relative min-h-90 md:min-h-full">
          <Image
            src={imagePath("/img/yas.jpeg")}
            alt="Yasmin - Desenvolvedora Full Stack"
            fill
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover p-10"
          />
        </div>
      </div>
    </section>
  );
}
