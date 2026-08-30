"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

export default function NavigationBar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Fecha o menu ao mudar de rota
  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  const menuItems = [
    { name: "Início", href: "/" },
    { name: "Sobre", href: "/sobre" },
    { name: "Experiência", href: "/experiencia" },
    { name: "Contato", href: "/contato" },
    //{ name: "Currículo", href: "/curriculo" },
  ];

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header
      className={`fixed w-full z-50 transition-all duration-300 border-b border-foreground/10
                ${
                  isScrolled
                    ? "bg-background/80 shadow-lg backdrop-blur-lg"
                    : "bg-background/60 backdrop-blur-md"
                }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-32">
          {/* Logo */}
          <Link
            href="/"
            className="font-normal text-6xl font-bold tracking-tight hover:opacity-80 transition-opacity duration-200"
          >
            Dev <span className="text-blue-600 dark:text-blue-400">Rubens</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            {menuItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`relative text-lg font-medium px-3 py-2 rounded-lg transition-all duration-200
                                    ${
                                      isActive(item.href)
                                        ? "text-foreground bg-foreground/15"
                                        : "text-foreground/70 hover:text-foreground hover:bg-foreground/10"
                                    }`}
              >
                {item.name}
                {/* Underline indicator na página ativa */}
                {isActive(item.href) && (
                  <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-blue-600 dark:bg-blue-400" />
                )}
              </Link>
            ))}
          </nav>

          {/* Mobile Toggle */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden flex items-center justify-center w-9 h-9 rounded-lg text-foreground hover:bg-foreground/10 transition-colors duration-200"
            aria-label={isMenuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out
                        ${isMenuOpen ? "max-h-80 opacity-100 pb-4" : "max-h-0 opacity-0"}`}
        >
          <nav className="flex flex-col gap-1 pt-2">
            {menuItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`text-sm font-medium px-3 py-2.5 rounded-lg transition-all duration-200
                                    ${
                                      isActive(item.href)
                                        ? "text-foreground bg-foreground/15 border-l-2 border-blue-600 dark:border-blue-400"
                                        : "text-foreground/70 hover:text-foreground hover:bg-foreground/10"
                                    }`}
              >
                {item.name}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}
