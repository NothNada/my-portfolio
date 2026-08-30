"use client";

import { useEffect, useState } from "react";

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

const projects = [
  {
    id: "tcc",
    tag: "Em desenvolvimento",
    tagColor:
      "text-yellow-700 border-yellow-600/30 bg-yellow-500/10 dark:text-yellow-400 dark:border-yellow-400/30 dark:bg-yellow-400/5",
    dotColor: "bg-yellow-600 dark:bg-yellow-400",
    title: "MonitorEdu — TCC",
    description:
      "Plataforma educacional desenvolvida como Trabalho de Conclusão de Curso na ETEC Prof. Camargo Aranha. Um sistema de monitoramento e apoio ao aprendizado, construído com arquitetura full-stack moderna.",
    techs: ["TypeScript", "React", "Go", "JavaScript", "CSS"],
    highlights: [
      "Arquitetura full-stack com React no frontend e Go no backend",
      "TypeScript em 83% da base de código para máxima tipagem e segurança",
      "Projeto acadêmico com documentação técnica completa (Diário de Bordo)",
      "Desenvolvido em colaboração com colegas da ETEC",
    ],
    github: "https://github.com/NothNada/TCC",
    stars: 2,
  },
  {
    id: "fotosocial",
    tag: "Concluído",
    tagColor:
      "text-green-700 border-green-600/30 bg-green-500/10 dark:text-green-400 dark:border-green-400/30 dark:bg-green-400/5",
    dotColor: "bg-green-600 dark:bg-green-400",
    title: "FotoSocial",
    description:
      "Rede social minimalista focada exclusivamente no compartilhamento de fotos. Usuários podem criar conta, fazer login e publicar imagens em uma galeria pessoal.",
    techs: ["PHP", "SQLite3", "JavaScript", "HTML", "CSS"],
    highlights: [
      "Sistema completo de autenticação (cadastro e login)",
      "Upload e exibição de fotos em galeria",
      "Backend em PHP com banco de dados SQLite3",
      "Servidor local via PHP built-in server",
    ],
    github: "https://github.com/NothNada/FotoSocial",
    stars: 0,
  },
  {
    id: "jogo-velha",
    tag: "Concluído",
    tagColor:
      "text-green-700 border-green-600/30 bg-green-500/10 dark:text-green-400 dark:border-green-400/30 dark:bg-green-400/5",
    dotColor: "bg-green-600 dark:bg-green-400",
    title: "Jogo da Velha — React",
    description:
      "Implementação clássica do Jogo da Velha construída com React.js. Um projeto de estudo para aprofundar componentização, estado e lógica de jogo no React.",
    techs: ["React", "JavaScript"],
    highlights: [
      "Lógica de vitória e detecção de empate",
      "Gerenciamento de estado com React hooks",
      "Componentização limpa e reutilizável",
    ],
    github: "https://github.com/NothNada/JogoDaVelhaReact",
    stars: 0,
  },
  {
    id: "diamond-finder",
    tag: "Concluído",
    tagColor:
      "text-green-700 border-green-600/30 bg-green-500/10 dark:text-green-400 dark:border-green-400/30 dark:bg-green-400/5",
    dotColor: "bg-green-600 dark:bg-green-400",
    title: "DiamondFinder",
    description:
      "Jogo desenvolvido em C++ onde o objetivo é encontrar diamantes espalhados pelo mapa. Projeto de estudo de programação de sistemas e lógica de games com linguagem de baixo nível.",
    techs: ["C++", "Makefile"],
    highlights: [
      "Lógica de jogo construída do zero em C++",
      "Build automatizado com Makefile",
      "Exploração de conceitos de programação de sistemas",
    ],
    github: "https://github.com/NothNada/DiamondFinder",
    stars: 1,
  },
  {
    id: "roleta-russa",
    tag: "Concluído",
    tagColor:
      "text-green-700 border-green-600/30 bg-green-500/10 dark:text-green-400 dark:border-green-400/30 dark:bg-green-400/5",
    dotColor: "bg-green-600 dark:bg-green-400",
    title: "RoletaRussa",
    description:
      "Jogo de Roleta Russa desenvolvido em Python com Pygame. Demonstra uso de biblioteca gráfica para criar experiências interativas com Python.",
    techs: ["Python", "Pygame"],
    highlights: [
      "Interface gráfica com Pygame",
      "Lógica de jogo com aleatoriedade controlada",
      "Estudo de game development com Python",
    ],
    github: "https://github.com/NothNada/RoletaRussa",
    stars: 0,
  },
];

const freelanceProjects = [
  {
    title: "Portfólio — Perito TJ-SP",
    period: "mai. — jun. 2025",
    description:
      "Landing page profissional para perito do Tribunal de Justiça de SP. Design moderno com componentes de shadcn/ui, publicado na Vercel.",
    techs: ["React.js", "TailwindCSS", "shadcn/ui", "Vercel"],
  },
  {
    title: "Site Institucional — Clínica de Podologia",
    period: "jan. — fev. 2024",
    description:
      "Aplicação web completa para clínica de saúde. Desenvolvida com React e Vite, publicada no GitHub Pages com foco em performance e clareza de informação.",
    techs: ["React.js", "Vite", "JavaScript", "GitHub Pages"],
  },
  {
    title: "Bot de Telegram — Gestão de Grupos",
    period: "2023",
    description:
      "Bot de automação para gerenciamento de grupos no Telegram. Resultado: +78% de renda para os criadores e +56% nas vendas pela facilidade de compra integrada.",
    techs: ["Python", "Telegram API", "FastAPI"],
  },
  {
    title: "Bot de Scraping — Coleta de Dados",
    period: "2022",
    description:
      "Sistema de scraping que coletava dados de clientes e armazenava em banco SQLite. Stack: Python, Requests, Selenium e FastAPI para exposição de endpoints.",
    techs: ["Python", "Selenium", "SQLite", "FastAPI", "Requests"],
  },
];

export default function Experiencia() {
  return (
    <section className="min-h-screen pt-28 pb-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
        {/* Header */}
        <FadeIn delay={100}>
          <div className="mb-14">
            <span className="font-mono text-xs text-blue-600 dark:text-blue-400 tracking-widest uppercase">
              ./experiencia
            </span>
            <h1 className="font-mono text-4xl sm:text-5xl font-bold mt-3 leading-tight">
              Projetos
              <span className="block text-foreground/60 text-xl font-normal mt-1">
                GitHub + Freelance — o que construí até aqui
              </span>
            </h1>
          </div>
        </FadeIn>

        {/* GitHub Projects */}
        <FadeIn delay={200}>
          <h2 className="font-mono text-xs text-blue-600 dark:text-blue-400 tracking-widest uppercase mb-6">
            // projetos pessoais — github.com/nothnada
          </h2>
        </FadeIn>

        <div className="flex flex-col gap-5 mb-16">
          {projects.map((project, i) => (
            <FadeIn key={project.id} delay={250 + i * 80}>
              <div className="group p-5 rounded-xl border border-foreground/10 hover:border-blue-500/40 dark:hover:border-blue-400/30 transition-all duration-200">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
                  <div className="flex items-start gap-3">
                    {/* status dot */}
                    <span
                      className={`mt-1.5 w-2 h-2 rounded-full shrink-0 ${project.dotColor} ${project.id === "tcc" ? "animate-pulse" : ""}`}
                    />
                    <div>
                      <h3 className="font-mono font-bold text-foreground text-base leading-tight">
                        {project.title}
                      </h3>
                      <span
                        className={`font-mono text-xs px-2 py-0.5 rounded-md border mt-1 inline-block ${project.tagColor}`}
                      >
                        {project.tag}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 sm:shrink-0">
                    {project.stars > 0 && (
                      <span className="font-mono text-xs text-foreground/50 flex items-center gap-1">
                        ★ {project.stars}
                      </span>
                    )}
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-xs px-3 py-1.5 rounded-lg border border-foreground/20 text-foreground/70 hover:text-foreground hover:border-blue-500/60 dark:hover:border-blue-400/50 transition-all duration-200"
                    >
                      ver no GitHub ↗
                    </a>
                  </div>
                </div>

                <p className="font-mono text-sm text-foreground/70 leading-relaxed mb-4 pl-5">
                  {project.description}
                </p>

                <ul className="flex flex-col gap-1.5 mb-4 pl-5">
                  {project.highlights.map((h, j) => (
                    <li key={j} className="font-mono text-xs text-foreground/60 flex gap-2">
                      <span className="text-blue-600 dark:text-blue-400 shrink-0">▸</span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2 pl-5">
                  {project.techs.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-xs px-2 py-0.5 rounded-md bg-foreground/5 text-foreground/60 border border-foreground/10"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>

        {/* Freelance Projects */}
        <FadeIn delay={700}>
          <h2 className="font-mono text-xs text-blue-600 dark:text-blue-400 tracking-widest uppercase mb-6">
            // projetos freelance — clientes reais
          </h2>
        </FadeIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-14">
          {freelanceProjects.map((proj, i) => (
            <FadeIn key={proj.title} delay={750 + i * 70}>
              <div className="h-full p-5 rounded-xl border border-foreground/10 hover:border-blue-500/40 dark:hover:border-blue-400/30 transition-all duration-200 flex flex-col gap-3">
                <div>
                  <p className="font-mono font-bold text-foreground text-sm">{proj.title}</p>
                  <p className="font-mono text-xs text-foreground/50 mt-0.5">{proj.period}</p>
                </div>
                <p className="font-mono text-xs text-foreground/70 leading-relaxed flex-1">
                  {proj.description}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {proj.techs.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-xs px-2 py-0.5 rounded-md bg-foreground/5 text-foreground/60 border border-foreground/10"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>

        {/* CTA */}
        <FadeIn delay={1000}>
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between border-t border-foreground/10 pt-10">
            <p className="font-mono text-sm text-foreground/60">
              Veja todos os repositórios no GitHub →
            </p>
            <div className="flex gap-3">
              <a
                href="https://github.com/nothnada"
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-sm px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 dark:bg-blue-500 dark:hover:bg-blue-400 text-white transition-colors duration-200"
              >
                github.com/nothnada ↗
              </a>
              <a
                href="/contato"
                className="font-mono text-sm px-5 py-2.5 rounded-lg border border-foreground/20 hover:bg-foreground/10 transition-colors duration-200"
              >
                Contato →
              </a>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
