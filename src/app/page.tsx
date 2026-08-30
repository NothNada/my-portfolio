"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="min-h-screen flex items-center pt-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 items-center
            transition-all duration-700 ease-out
            ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          {/* Coluna esquerda — texto principal */}
          <div className="flex flex-col gap-6">
            <span className="font-mono text-sm text-blue-600 dark:text-blue-400 tracking-widest uppercase">
              {"<dev>"}
            </span>

            <h1 className="font-mono text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
              Rubens
              <span className="block text-foreground/60 text-2xl sm:text-3xl font-normal mt-1">
                Full-Stack Developer
              </span>
            </h1>

            <p className="font-mono text-foreground/70 text-base sm:text-lg leading-relaxed max-w-md">
              Construo aplicações web modernas do front ao back. Entrego com qualidade, no prazo —
              sempre.
            </p>

            <span className="font-mono text-sm text-blue-600 dark:text-blue-400 tracking-widest uppercase">
              {"</dev>"}
            </span>

            <div className="flex gap-4 mt-2">
              <a
                href="/contato"
                className="font-mono text-sm px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 dark:bg-blue-500 dark:hover:bg-blue-400 text-white transition-colors duration-200"
              >
                Entrar em contato
              </a>
              <a
                href="/sobre"
                className="font-mono text-sm px-5 py-2.5 rounded-lg border border-foreground/20 hover:bg-foreground/10 transition-colors duration-200"
              >
                Sobre mim →
              </a>
            </div>
          </div>

          {/* Coluna direita — stack / destaque visual */}
          <div
            className={`flex flex-col gap-4
              transition-all duration-700 delay-200 ease-out
              ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
          >
            {[
              { label: "Frontend", techs: "React · Next.js · TypeScript" },
              { label: "Backend", techs: "Node.js · Python · Golang" },
              { label: "DevOps", techs: "Docker · Git · CI/CD" },
            ].map((item) => (
              <div
                key={item.label}
                className="group flex items-center gap-4 p-4 rounded-xl border border-foreground/10 hover:border-blue-500/50 dark:hover:border-blue-400/40 hover:bg-foreground/5 transition-all duration-200"
              >
                <span className="font-mono text-xs text-blue-600 dark:text-blue-400 w-20 shrink-0">{item.label}</span>
                <span className="font-mono text-sm text-foreground/60 group-hover:text-foreground/80 transition-colors duration-200">
                  {item.techs}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
