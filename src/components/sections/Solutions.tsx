"use client";

import { useEffect, useRef, useState } from "react";
import {
  ShoppingCart,
  Wheat,
  FileText,
  Package,
  Monitor,
  Headphones,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { solutions } from "@/data/solutions";
import SectionHeader from "@/components/ui/SectionHeader";
import Card from "@/components/ui/Card";

const iconMap: Record<string, LucideIcon> = {
  ShoppingCart,
  Wheat,
  FileText,
  Package,
  Monitor,
  Headphones,
};

export default function Solutions() {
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
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="solucoes" ref={sectionRef} className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="Soluções que acompanham seu negócio"
          subtitle="Do controle de estoque à emissão fiscal, oferecemos sistemas completos e integrados para o comércio e o agronegócio."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {solutions.map((solution, index) => {
            const Icon = iconMap[solution.icon];
            return (
              <div
                key={solution.id}
                className={`transition-all duration-700 ${
                  isVisible
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <Card className="h-full">
                  <div className="w-12 h-12 rounded-xl bg-prodan-red/10 flex items-center justify-center mb-5">
                    {Icon && (
                      <Icon size={24} className="text-prodan-red" />
                    )}
                  </div>
                  <h3 className="font-heading font-semibold text-lg text-prodan-dark mb-2">
                    {solution.title}
                  </h3>
                  <p className="text-prodan-gray-600 text-sm leading-relaxed">
                    {solution.description}
                  </p>
                </Card>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
