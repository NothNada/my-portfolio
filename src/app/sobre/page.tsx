"use client";

import { useEffect, useState } from "react";

const skills = [
  { category: "Frontend", items: ["React", "Next.js", "TypeScript", "TailwindCSS", "shadcn/ui"] },
  { category: "Backend", items: ["Node.js", "Express", "FastAPI", "Django", "Python", "Golang"] },
  { category: "Banco de dados", items: ["PostgreSQL", "MySQL", "SQLite"] },
  {
    category: "Outras",
    items: ["Docker", "Vercel", "Git", "GitHub", "Selenium", "Java"],
  },
];

const education = [
  {
    course: "Desenvolvimento de Sistemas",
    institution: "ETEC Prof. Camargo Aranha",
    period: "fev. 2024 — nov. 2026",
    location: "São Paulo, SP",
  },
];

function FadeIn({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setVisible(true), delay);
    return () => clearTimeout(t);
  }, [delay]);
  return (
    <div
      className={`transition-all duration-700 ease-out ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
    >
      {children}
    </div>
  );
}

export default function Sobre() {
  return (
    <section className="min-h-screen pt-28 pb-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
        {/* Header */}
        <FadeIn delay={100}>
          <div className="mb-14">
            <span className="font-mono text-xs text-blue-600 dark:text-blue-400 tracking-widest uppercase">
              ./sobre
            </span>
            <h1 className="font-mono text-4xl sm:text-5xl font-bold mt-3 leading-tight">
              Rubens Gabriel
              <span className="block text-foreground/60 text-xl font-normal mt-1">
                Full-Stack Developer — São Paulo, BR
              </span>
            </h1>
          </div>
        </FadeIn>

        {/* Bio */}
        <FadeIn delay={200}>
          <div className="mb-14 border-l-2 border-blue-600/50 dark:border-blue-400/50 pl-6">
            <p className="font-mono text-foreground/80 text-base leading-relaxed">
              Desenvolvedor Full-Stack apaixonado por transformar ideias em produtos reais. Trabalho
              do zero ao deploy — do banco de dados ao pixel na tela — com foco em código limpo, UX
              funcional e entrega dentro do prazo.
            </p>
            <p className="font-mono text-foreground/65 text-base leading-relaxed mt-4">
              Com mais de 5 anos construindo projetos freelance, já automatizei processos com bots,
              desenvolvi landing pages que convertem e integrei APIs de terceiros em sistemas que
              realmente funcionam. Atualmente estudando Desenvolvimento de Sistemas na ETEC e sempre
              explorando novas tecnologias no GitHub.
            </p>
          </div>
        </FadeIn>

        {/* Skills */}
        <FadeIn delay={300}>
          <div className="mb-14">
            <h2 className="font-mono text-xs text-blue-600 dark:text-blue-400 tracking-widest uppercase mb-6">
              // stack técnica
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {skills.map((group) => (
                <div
                  key={group.category}
                  className="p-4 rounded-xl border border-foreground/10 hover:border-blue-500/40 dark:hover:border-blue-400/30 transition-colors duration-200"
                >
                  <span className="font-mono text-xs text-blue-600 dark:text-blue-400 tracking-widest uppercase">
                    {group.category}
                  </span>
                  <div className="flex flex-wrap gap-2 mt-3">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="font-mono text-xs px-2.5 py-1 rounded-md bg-foreground/5 text-foreground/70 border border-foreground/10"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </FadeIn>

        {/* Education */}
        <FadeIn delay={500}>
          <div className="mb-14">
            <h2 className="font-mono text-xs text-blue-600 dark:text-blue-400 tracking-widest uppercase mb-6">
              // formação
            </h2>
            {education.map((edu) => (
              <div
                key={edu.course}
                className="p-5 rounded-xl border border-foreground/10 hover:border-blue-500/40 dark:hover:border-blue-400/30 transition-colors duration-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2"
              >
                <div>
                  <p className="font-mono font-bold text-foreground text-base">{edu.course}</p>
                  <p className="font-mono text-blue-600 dark:text-blue-400 text-sm">{edu.institution}</p>
                </div>
                <div className="text-left sm:text-right">
                  <p className="font-mono text-foreground/60 text-xs">{edu.period}</p>
                  <p className="font-mono text-foreground/50 text-xs">{edu.location}</p>
                </div>
              </div>
            ))}
          </div>
        </FadeIn>

        {/* Languages & CTA */}
        <FadeIn delay={600}>
          <div className="flex flex-col sm:flex-row gap-6 items-start sm:items-center justify-between border-t border-foreground/10 pt-10">
            <div>
              <h2 className="font-mono text-xs text-blue-600 dark:text-blue-400 tracking-widest uppercase mb-3">
                // idiomas
              </h2>
              <div className="flex gap-4">
                {[
                  { lang: "Português", level: "Nativo" },
                  { lang: "Inglês", level: "Intermediário" },
                ].map((l) => (
                  <div key={l.lang} className="flex flex-col">
                    <span className="font-mono text-sm text-foreground/80">{l.lang}</span>
                    <span className="font-mono text-xs text-foreground/50">{l.level}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex gap-3">
              <a
                href="/contato"
                className="font-mono text-sm px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 dark:bg-blue-500 dark:hover:bg-blue-400 text-white transition-colors duration-200"
              >
                Entrar em contato
              </a>
              <a
                href="/curriculo"
                className="font-mono text-sm px-5 py-2.5 rounded-lg border border-foreground/20 hover:bg-foreground/10 transition-colors duration-200"
              >
                Ver currículo →
              </a>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
