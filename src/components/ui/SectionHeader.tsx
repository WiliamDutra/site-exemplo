interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
  className?: string;
}

export default function SectionHeader({
  title,
  subtitle,
  centered = true,
  className = "",
}: SectionHeaderProps) {
  return (
    <div className={`mb-12 md:mb-16 ${centered ? "text-center" : ""} ${className}`}>
      <div
        className={`w-12 h-1 bg-prodan-red rounded-full mb-6 ${
          centered ? "mx-auto" : ""
        }`}
      />
      <h2 className="font-heading font-bold text-3xl md:text-4xl text-prodan-dark leading-tight">
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-4 text-lg text-prodan-gray-600 max-w-2xl leading-relaxed ${centered ? "mx-auto" : ""}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
