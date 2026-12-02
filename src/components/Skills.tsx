import { skills } from "@/data/skills";

export default function Skills() {
  return (
    <section id="skills" className="min-h-screen bg-accent px-6 py-24">
      <div className="mx-auto max-w-5xl">
        {/* Título */}
        <div className="mb-12 text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            Conhecimentos técnicos
          </span>

          <h1 className="mt-2 text-3xl font-bold text-gray-900">Habilidades</h1>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-gray-600">
            Tecnologias e ferramentas que utilizo no desenvolvimento de
            aplicações e soluções web.
          </p>
        </div>

        {/* Lista de habilidades */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {skills.map((skill, index) => {
            const Icon = skill.icon;

            return (
              <article
                key={skill.name}
                className="group relative flex gap-4 border border-secondary/60 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                {/* Ícone */}
                <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-accent text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                  <Icon size={23} strokeWidth={1.7} />
                </div>

                {/* Informações */}
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h2 className="font-bold text-gray-900">{skill.name}</h2>

                    {/* Nível */}
                    <div className="flex items-center gap-1.5">
                      {Array.from({ length: 5 }).map((_, index) => (
                        <span
                          key={index}
                          className={`h-2.5 w-2.5 rounded-full ${
                            index < skill.level ? "bg-primary" : "bg-secondary"
                          }`}
                        />
                      ))}
                    </div>
                  </div>

                  <p className="mt-2 text-sm leading-6 text-gray-600">
                    {skill.description}
                  </p>

                  <span className="mt-3 block text-xs font-medium text-primary">
                    Nível {skill.level}/5
                  </span>
                </div>

                {/* Número decorativo */}
                <span className="absolute bottom-3 right-4 text-3xl font-bold text-primary/10">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
