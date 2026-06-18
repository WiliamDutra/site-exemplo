"use client";

import { useEffect, useRef, useState } from "react";
import {
  Search,
  Settings,
  GraduationCap,
  Headphones,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { steps } from "@/data/howItWorks";
import SectionHeader from "@/components/ui/SectionHeader";

const iconMap: Record<string, LucideIcon> = {
  Search,
  Settings,
  GraduationCap,
  Headphones,
};

export default function HowItWorks() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="como-funciona"
      ref={sectionRef}
      className="py-16 md:py-24 bg-prodan-gray-50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="Como funciona nossa parceria"
          subtitle="Você não fica sozinho. Nossa equipe está do seu lado em cada etapa, do primeiro contato ao suporte diário."
        />

        {/* Steps */}
        <div className="relative max-w-4xl mx-auto">
          {/* Connecting line - desktop */}
          <div className="hidden md:block absolute top-16 left-0 right-0 h-px bg-prodan-gray-300" />

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-6">
            {steps.map((step, index) => {
              const Icon = iconMap[step.icon];
              return (
                <div
                  key={step.id}
                  className={`relative text-center transition-all duration-700 ${
                    isVisible
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-8"
                  }`}
                  style={{ transitionDelay: `${index * 150}ms` }}
                >
                  {/* Step number & icon */}
                  <div className="relative z-10 mx-auto w-16 h-16 rounded-2xl bg-white border-2 border-prodan-red flex items-center justify-center shadow-sm mb-5">
                    {Icon && (
                      <Icon size={24} className="text-prodan-red" />
                    )}
                  </div>

                  {/* Step number badge */}
                  <div className="absolute top-0 right-1/2 translate-x-10 -translate-y-2 w-6 h-6 rounded-full bg-prodan-red text-white text-xs font-heading font-bold flex items-center justify-center z-20">
                    {step.id}
                  </div>

                  <h3 className="font-heading font-semibold text-prodan-dark text-lg mb-2">
                    {step.title}
                  </h3>
                  <p className="text-prodan-gray-600 text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom reinforcement */}
        <div
          className={`mt-12 text-center transition-all duration-700 delay-700 ${
            isVisible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-8"
          }`}
        >
          <p className="text-prodan-gray-600 text-base max-w-xl mx-auto">
            Do diagnóstico ao suporte diário, nossa equipe acompanha sua
            empresa. <strong className="text-prodan-dark">Essa é a nossa forma de trabalhar.</strong>
          </p>
        </div>
      </div>
    </section>
  );
}
