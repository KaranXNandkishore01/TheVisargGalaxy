interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  className = '',
}: SectionHeaderProps) {
  const alignClasses = align === 'center' ? 'mx-auto text-center items-center' : 'items-start';

  return (
    <div className={`flex flex-col gap-4 ${alignClasses} ${className}`}>
      <div className="inline-flex items-center gap-3">
        <span className="h-[1px] w-7 bg-visarg-gradient" aria-hidden="true" />
        <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#06BBD9]">
          {eyebrow}
        </span>
      </div>
      <h2 className="font-display text-3xl font-semibold leading-[1.08] text-white sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {subtitle ? (
        <p className="max-w-2xl text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
