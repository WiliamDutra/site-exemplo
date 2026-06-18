"use client";

import { useEffect, useRef, useState } from "react";
import SectionHeader from "@/components/ui/SectionHeader";

interface StatItem {
  value: string;
  label: string;
}

const stats: StatItem[] = [
  { value: "1986", label: "Ano de fundação" },
  { value: "+300", label: "Clientes ativos" },
  { value: "+38", label: "Anos de mercado" },
  { value: "Diversos", label: "Estados atendidos" },
];

const milestones = [
  {
    year: "1986",
    text: "Fundação da Prodan em Ijuí, RS, com foco em soluções de gestão para o comércio local.",
  },
  {
    year: "1990s",
    text: "Expansão para o setor de agronegócio, atendendo cooperativas e empresas rurais da região.",
  },
  {
    year: "2000s",
    text: "Modernização dos sistemas, adoção de novas tecnologias e crescimento da base de clientes.",
  },
  {
    year: "Hoje",
    text: "Mais de 300 clientes ativos em diversos estados, com equipe dedicada e atendimento próximo.",
  },
];

export default function About() {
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
      id="sobre"
      ref={sectionRef}
      className="py-16 md:py-24 bg-prodan-gray-50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="Uma história construída com confiança"
          subtitle="Desde 1986, a Prodan desenvolve tecnologia com um propósito claro: estar ao lado de quem faz o comércio e o agronegócio brasileiro acontecerem."
        />

        {/* Stats Grid */}
        <div
          className={`grid grid-cols-2 md:grid-cols-4 gap-6 mb-16 transition-all duration-700 ${
            isVisible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-8"
          }`}
        >
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className="bg-white rounded-xl p-6 text-center border border-prodan-gray-300/30 shadow-sm"
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <p className="font-heading font-bold text-3xl md:text-4xl text-prodan-red">
                {stat.value}
              </p>
              <p className="mt-2 text-sm text-prodan-gray-600">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* Timeline / Milestones */}
        <div className="max-w-3xl mx-auto">
          <div className="space-y-0">
            {milestones.map((milestone, index) => (
              <div
                key={milestone.year}
                className={`flex gap-6 transition-all duration-700 ${
                  isVisible
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${(index + 4) * 100}ms` }}
              >
                {/* Timeline line */}
                <div className="flex flex-col items-center">
                  <div className="w-3 h-3 rounded-full bg-prodan-red shrink-0 mt-1.5" />
                  {index < milestones.length - 1 && (
                    <div className="w-px flex-1 bg-prodan-gray-300 my-1" />
                  )}
                </div>

                {/* Content */}
                <div className="pb-8">
                  <p className="font-heading font-bold text-prodan-dark text-lg">
                    {milestone.year}
                  </p>
                  <p className="mt-1 text-prodan-gray-600 leading-relaxed">
                    {milestone.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Mission text */}
        <div
          className={`mt-12 max-w-2xl mx-auto text-center transition-all duration-700 delay-700 ${
            isVisible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-8"
          }`}
        >
          <p className="text-prodan-gray-600 leading-relaxed">
            Nossa missão é simples: entregar tecnologia que funciona, com
            pessoas que se importam. Acreditamos que software de gestão não é
            apenas uma ferramenta — é um compromisso de longo prazo entre quem
            desenvolve e quem usa.
          </p>
        </div>
      </div>
    </section>
  );
}
