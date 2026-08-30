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

const contacts = [
  {
    id: "email",
    label: "E-mail",
    value: "grubens476@gmail.com",
    description: "Prefere escrever? Me manda um e-mail.",
    href: "mailto:grubens476@gmail.com",
    action: "Enviar e-mail",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect width="20" height="16" x="2" y="4" rx="2" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      </svg>
    ),
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    value: "rubens-gabriel-policeno-de-souza",
    description: "Quer conectar profissionalmente? Me encontra no LinkedIn.",
    href: "https://www.linkedin.com/in/rubens-gabriel-policeno-de-souza-59876b360",
    action: "Ver perfil",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect width="4" height="12" x="2" y="9" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
];

export default function Contato() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("grubens476@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="min-h-screen flex items-center pt-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-2xl">
        {/* Header */}
        <FadeIn delay={100}>
          <div className="mb-14">
            <span className="font-mono text-xs text-blue-600 dark:text-blue-400 tracking-widest uppercase">
              ./contato
            </span>
            <h1 className="font-mono text-4xl sm:text-5xl font-bold mt-3 leading-tight">
              Vamos conversar
              <span className="block text-foreground/60 text-xl font-normal mt-1">
                disponível para freelas, vagas e parcerias
              </span>
            </h1>
          </div>
        </FadeIn>

        {/* Intro */}
        <FadeIn delay={200}>
          <div className="mb-12 border-l-2 border-blue-600/50 dark:border-blue-400/50 pl-6">
            <p className="font-mono text-foreground/70 text-sm leading-relaxed">
              Tem um projeto em mente, quer bater um papo sobre tecnologia ou só trocar uma ideia?
              Me chama por qualquer um dos canais abaixo — costumo responder rápido.
            </p>
          </div>
        </FadeIn>

        {/* Contact cards */}
        <div className="flex flex-col gap-4 mb-14">
          {contacts.map((contact, i) => (
            <FadeIn key={contact.id} delay={300 + i * 100}>
              <div className="group p-6 rounded-xl border border-foreground/10 hover:border-blue-500/50 dark:hover:border-blue-400/40 transition-all duration-200">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className="mt-0.5 text-blue-600 dark:text-blue-400 shrink-0">{contact.icon}</div>
                    <div>
                      <p className="font-mono text-xs text-foreground/50 uppercase tracking-widest mb-1">
                        {contact.label}
                      </p>
                      <p className="font-mono text-foreground font-bold text-sm sm:text-base break-all">
                        {contact.value}
                      </p>
                      <p className="font-mono text-foreground/60 text-xs mt-1.5">
                        {contact.description}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex gap-2 mt-5 pl-9">
                  <a
                    href={contact.href}
                    target={contact.id === "linkedin" ? "_blank" : undefined}
                    rel={contact.id === "linkedin" ? "noopener noreferrer" : undefined}
                    className="font-mono text-xs px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 dark:bg-blue-500 dark:hover:bg-blue-400 text-white transition-colors duration-200"
                  >
                    {contact.action} ↗
                  </a>

                  {contact.id === "email" && (
                    <button
                      onClick={handleCopyEmail}
                      className="font-mono text-xs px-4 py-2 rounded-lg border border-foreground/20 hover:bg-foreground/10 text-foreground/70 hover:text-foreground transition-all duration-200"
                    >
                      {copied ? "✓ copiado!" : "copiar e-mail"}
                    </button>
                  )}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>

        {/* Footer note */}
        <FadeIn delay={550}>
          <div className="border-t border-foreground/10 pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <p className="font-mono text-xs text-foreground/50 leading-relaxed">
              Tempo médio de resposta: menos de 24h
            </p>
            <a
              href="https://github.com/nothnada"
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs text-foreground/60 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-200"
            >
              github.com/nothnada ↗
            </a>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
