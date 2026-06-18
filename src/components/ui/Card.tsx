import React from "react";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}

export default function Card({
  children,
  className = "",
  hover = true,
}: CardProps) {
  return (
    <div
      className={`bg-white rounded-xl border border-prodan-gray-300/50 p-6 md:p-8 ${
        hover
          ? "transition-all duration-200 hover:shadow-lg hover:border-prodan-gray-300 hover:-translate-y-0.5"
          : ""
      } ${className}`}
    >
      {children}
    </div>
  );
}
