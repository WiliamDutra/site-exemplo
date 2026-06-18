import React from "react";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "red" | "green" | "gray";
  className?: string;
}

export default function Badge({
  children,
  variant = "red",
  className = "",
}: BadgeProps) {
  const variants = {
    red: "bg-prodan-red/10 text-prodan-red",
    green: "bg-prodan-green/10 text-prodan-green",
    gray: "bg-prodan-gray-100 text-prodan-gray-600",
  };

  return (
    <span
      className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium font-heading ${variants[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
