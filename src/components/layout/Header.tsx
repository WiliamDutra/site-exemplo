"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { navigation } from "@/data/navigation";
import Button from "@/components/ui/Button";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setIsMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header
      id="header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/95 backdrop-blur-sm shadow-sm border-b border-prodan-gray-300/30"
          : "bg-white"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a
            href="#"
            className="flex items-center gap-2 group"
            aria-label="Prodan Software - Página inicial"
          >
            <div className="w-8 h-8 md:w-10 md:h-10 bg-prodan-red rounded-lg flex items-center justify-center transition-transform duration-200 group-hover:scale-105">
              <span className="text-white font-heading font-bold text-lg md:text-xl">
                P
              </span>
            </div>
            <span className="font-heading font-bold text-xl md:text-2xl text-prodan-dark">
              Prodan
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8" aria-label="Navegação principal">
            {navigation.map((item) => (
              <button
                key={item.href}
                onClick={() => handleNavClick(item.href)}
                className="text-prodan-gray-600 hover:text-prodan-dark font-medium text-sm transition-colors duration-200 cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:block">
            <Button
              variant="primary"
              size="sm"
              onClick={() => handleNavClick("#contato")}
            >
              Fale com um consultor
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-prodan-dark hover:text-prodan-red transition-colors cursor-pointer"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={isMobileMenuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          isMobileMenuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <nav
          className="bg-white border-t border-prodan-gray-300/30 px-4 pb-6 pt-2"
          aria-label="Navegação mobile"
        >
          {navigation.map((item) => (
            <button
              key={item.href}
              onClick={() => handleNavClick(item.href)}
              className="block w-full text-left py-3 text-prodan-gray-600 hover:text-prodan-dark font-medium transition-colors duration-200 border-b border-prodan-gray-100 last:border-b-0 cursor-pointer"
            >
              {item.label}
            </button>
          ))}
          <div className="mt-4">
            <Button
              variant="primary"
              size="md"
              className="w-full"
              onClick={() => handleNavClick("#contato")}
            >
              Fale com um consultor
            </Button>
          </div>
        </nav>
      </div>
    </header>
  );
}
