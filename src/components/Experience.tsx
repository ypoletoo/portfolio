import { experiences } from "@/data/experiences";
import { BriefcaseBusiness, CalendarDays, ArrowUpRight } from "lucide-react";

export default function Experience() {
  return (
    <section id="experiences" className="min-h-screen bg-background px-6 py-24">
      <div className="mx-auto max-w-5xl">
        {/* Título */}
        <div className="mb-12 text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            Minha trajetória
          </span>

          <h1 className="mt-2 text-3xl font-bold text-gray-900">
            Experiências profissionais
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-gray-600">
            Minha trajetória profissional, experiências e conhecimentos
            desenvolvidos ao longo da carreira.
          </p>
        </div>

        {/* Experiências */}
        <div className="space-y-6">
          {experiences.map((experience, index) => (
            <article
              key={experience.name}
              className="group relative border border-secondary/60 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg md:p-8"
            >
              <div className="flex flex-col gap-5 md:flex-row">
                {/* Ícone */}
                <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-accent text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-white">
                  <BriefcaseBusiness size={23} strokeWidth={1.7} />
                </div>

                {/* Conteúdo */}
                <div className="min-w-0 flex-1">
                  <div className="flex flex-col justify-between gap-3 md:flex-row">
                    <div>
                      <h2 className="text-xl font-bold text-gray-900">
                        {experience.name}
                      </h2>

                      <span className="mt-1 inline-block text-sm font-semibold text-primary">
                        {experience.role}
                      </span>
                    </div>

                    {/* Período */}
                    <div className="flex h-fit shrink-0 items-center gap-2 text-sm text-gray-500">
                      <CalendarDays size={16} className="text-primary" />
                      <span>{experience.period}</span>
                    </div>
                  </div>

                  {/* Descrição */}
                  <p className="mt-5 max-w-3xl text-sm leading-7 text-gray-600">
                    {experience.description}
                  </p>

                  {/* Tecnologias e competências */}
                  <div className="mt-6 flex flex-wrap gap-2">
                    {experience.skills.map((skill) => (
                      <span
                        key={skill}
                        className="bg-accent px-3 py-1.5 text-xs font-medium text-primary transition-colors duration-300 group-hover:bg-accent/70"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Número decorativo */}
              <span className="pointer-events-none absolute bottom-4 right-6 text-4xl font-bold text-primary/10 transition-colors duration-300 group-hover:text-primary/20">
                {String(index + 1).padStart(2, "0")}
              </span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
