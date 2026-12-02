import { Mail, ArrowUpRight } from "lucide-react";

import { contacts } from "@/data/contacts";

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-primary px-6 py-24"
    >
      <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full border border-white/10" />
      <div className="pointer-events-none absolute -bottom-40 -left-20 h-96 w-96 rounded-full border border-white/10" />

      <div className="relative mx-auto max-w-5xl">
        <div className="grid gap-14 md:grid-cols-2 md:items-center">
          <div>
            <span className="text-sm font-semibold uppercase tracking-[0.2em] text-white/70">
              Vamos conversar?
            </span>

            <h2 className="mt-4 text-4xl font-bold leading-tight text-white md:text-5xl">
              Tem uma oportunidade interessante?
              <span className="text-accent"> Vamos conversar.</span>
            </h2>

            <p className="mt-6 max-w-md text-base leading-8 text-white/80">
              Estou aberta a novos desafios, oportunidades profissionais e
              projetos que me permitam aprender, colaborar e desenvolver
              soluções relevantes.
            </p>

            <a
              href="mailto:ypoleto@gmail.com"
              className="group mt-8 inline-flex items-center gap-3 bg-white px-7 py-4 text-sm font-bold text-primary transition-all duration-300 hover:-translate-y-1 hover:bg-background hover:shadow-lg"
            >
              <Mail size={18} />
              Entre em contato
              <ArrowUpRight
                size={18}
                className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </a>
          </div>

          <div className="flex flex-col gap-4">
            {contacts.map((contact) => {
              const Icon = contact.icon;

              return (
                <a
                  key={contact.name}
                  href={contact.href}
                  target={contact.name === "E-mail" ? undefined : "_blank"}
                  rel={
                    contact.name === "E-mail"
                      ? undefined
                      : "noopener noreferrer"
                  }
                  className="group flex items-center gap-5 border border-white/20 bg-white/10 p-5 backdrop-blur-sm transition-all duration-300 hover:-translate-x-2 hover:border-white/50 hover:bg-white/20"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-white text-primary transition-transform duration-300 group-hover:scale-105">
                    <Icon size={22} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="font-bold text-white">{contact.name}</h3>

                    <p className="mt-1 text-sm text-white/70">
                      {contact.description}
                    </p>

                    <span className="mt-2 block text-sm font-semibold text-accent">
                      {contact.value}
                    </span>
                  </div>

                  <ArrowUpRight
                    size={20}
                    className="shrink-0 text-white/70 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-white"
                  />
                </a>
              );
            })}
          </div>
        </div>

        <div className="mt-20 flex flex-col items-center justify-between gap-4 border-t border-white/20 pt-6 text-center sm:flex-row sm:text-left">
          <p className="text-sm text-white/70">Obrigada por chegar até aqui!</p>

          <a
            href="#about"
            className="text-sm font-semibold text-white transition-colors hover:text-accent"
          >
            Voltar ao início ↑
          </a>
        </div>
      </div>
    </section>
  );
}
