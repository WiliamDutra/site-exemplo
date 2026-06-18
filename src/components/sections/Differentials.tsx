"use client";

import { useEffect, useRef, useState } from "react";
import {
  Users,
  HeartHandshake,
  Shield,
  GraduationCap,
  BookOpen,
  Handshake,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { differentials } from "@/data/differentials";
import SectionHeader from "@/components/ui/SectionHeader";

const iconMap: Record<string, LucideIcon> = {
  Users,
  HeartHandshake,
  Shield,
  GraduationCap,
  BookOpen,
  Handshake,
};

export default function Differentials() {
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
    <section
      id="diferenciais"
      ref={sectionRef}
      className="py-16 md:py-24 bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="Por que empresas escolhem a Prodan"
          subtitle="Não é só tecnologia. É a forma como nos relacionamos com cada cliente que faz a diferença."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {differentials.map((diff, index) => {
            const Icon = iconMap[diff.icon];
            return (
              <div
                key={diff.id}
                className={`flex gap-4 transition-all duration-700 ${
                  isVisible
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="shrink-0">
                  <div className="w-11 h-11 rounded-xl bg-prodan-red/10 flex items-center justify-center">
                    {Icon && (
                      <Icon size={20} className="text-prodan-red" />
                    )}
                  </div>
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-prodan-dark text-base mb-1">
                    {diff.title}
                  </h3>
                  <p className="text-prodan-gray-600 text-sm leading-relaxed">
                    {diff.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
