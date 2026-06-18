"use client";

import { useEffect, useRef, useState } from "react";
import { clients, clientStats } from "@/data/clients";
import SectionHeader from "@/components/ui/SectionHeader";

export default function Clients() {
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
      id="clientes"
      ref={sectionRef}
      className="py-16 md:py-24 bg-prodan-gray-50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title={clientStats.headline}
          subtitle={clientStats.subheadline}
        />

        {/* Client logos grid */}
        <div
          className={`grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 mb-12 transition-all duration-700 ${
            isVisible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-8"
          }`}
        >
          {clients.map((client, index) => (
            <div
              key={client.id}
              className="bg-white rounded-lg border border-prodan-gray-300/40 p-4 flex flex-col items-center justify-center text-center min-h-[100px] transition-all duration-200 hover:border-prodan-gray-300 hover:shadow-sm"
              style={{ transitionDelay: `${index * 50}ms` }}
            >
              <div className="w-10 h-10 rounded-lg bg-prodan-gray-100 flex items-center justify-center mb-2">
                <span className="font-heading font-bold text-prodan-gray-600 text-sm">
                  {client.name
                    .split(" ")
                    .map((w) => w[0])
                    .slice(0, 2)
                    .join("")}
                </span>
              </div>
              <p className="font-medium text-prodan-dark text-xs leading-tight">
                {client.name}
              </p>
              <p className="text-prodan-gray-600 text-[10px] mt-0.5">
                {client.sector}
              </p>
            </div>
          ))}
        </div>

        {/* Map representation */}
        <div
          className={`max-w-md mx-auto text-center transition-all duration-700 delay-500 ${
            isVisible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-8"
          }`}
        >
          <div className="bg-white rounded-xl border border-prodan-gray-300/30 p-6 shadow-sm">
            <div className="flex items-center justify-center gap-2 mb-3">
              <div className="w-3 h-3 rounded-full bg-prodan-red" />
              <span className="font-heading font-semibold text-prodan-dark text-sm">
                Presença Nacional
              </span>
            </div>
            <p className="text-prodan-gray-600 text-sm leading-relaxed">
              Com sede em Ijuí, RS, a Prodan atende clientes em diversos
              estados brasileiros. Distância não é barreira quando o
              atendimento é de verdade.
            </p>
            <div className="mt-4 flex justify-center gap-2 flex-wrap">
              {["RS", "SC", "PR", "SP", "MT", "MS", "GO"].map(
                (state) => (
                  <span
                    key={state}
                    className="px-2 py-1 bg-prodan-gray-100 rounded text-xs font-medium text-prodan-gray-600"
                  >
                    {state}
                  </span>
                )
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
