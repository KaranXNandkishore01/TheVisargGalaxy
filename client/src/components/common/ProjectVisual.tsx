import type { ProjectItem } from '@/types';

interface ProjectVisualProps {
  project: ProjectItem;
  className?: string;
}

/**
 * Art-directed SVG visual composition for demo portfolio concepts.
 * Designed to be replaced seamlessly when live client imagery is supplied.
 */
export function ProjectVisual({ project, className = '' }: ProjectVisualProps) {
  const { primary, secondary, pattern } = project.visualTheme;

  return (
    <div
      className={`relative overflow-hidden bg-[#080D1B] ${className}`}
      style={{
        backgroundImage: `radial-gradient(circle at 80% 20%, ${primary}28, transparent 58%), radial-gradient(circle at 15% 85%, ${secondary}22, transparent 55%)`,
      }}
    >
      {project.imageUrl ? (
        <img
          src={project.imageUrl}
          alt={project.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
      ) : (
        <svg
        viewBox="0 0 600 400"
        fill="none"
        className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-105"
        aria-hidden="true"
      >
        {pattern === 'typographic' && (
          <>
            <rect x="48" y="48" width="504" height="304" stroke="rgba(255,255,255,0.08)" />
            <circle cx="220" cy="200" r="108" stroke={primary} strokeWidth="1.5" strokeOpacity="0.65" />
            <path d="M290 95L430 200L290 305" stroke={secondary} strokeWidth="1.5" />
            <circle cx="470" cy="160" r="10" fill={secondary} fillOpacity="0.7" />
            <circle cx="470" cy="240" r="10" fill={primary} fillOpacity="0.7" />
          </>
        )}
        {pattern === 'orbital' && (
          <>
            <ellipse cx="300" cy="200" rx="210" ry="92" stroke={primary} strokeOpacity="0.55" transform="rotate(-14 300 200)" />
            <ellipse cx="300" cy="200" rx="160" ry="64" stroke={secondary} strokeOpacity="0.45" transform="rotate(18 300 200)" />
            <circle cx="300" cy="200" r="46" fill={`${primary}18`} stroke="#FFFFFF" strokeOpacity="0.25" />
            <circle cx="456" cy="162" r="7" fill={primary} />
            <circle cx="152" cy="236" r="7" fill={secondary} />
          </>
        )}
        {pattern === 'grid' && (
          <>
            <path
              d="M60 100H540M60 165H540M60 230H540M60 295H540M150 60V340M300 60V340M450 60V340"
              stroke="rgba(255,255,255,0.07)"
            />
            <rect x="150" y="100" width="150" height="65" fill={`${primary}24`} stroke={primary} />
            <rect x="300" y="165" width="150" height="65" fill="rgba(6,187,217,0.16)" stroke="#06BBD9" />
            <rect x="150" y="230" width="300" height="65" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.16)" />
          </>
        )}
        {pattern === 'neural' && (
          <>
            <line x1="120" y1="200" x2="270" y2="110" stroke={primary} strokeOpacity="0.5" />
            <line x1="120" y1="200" x2="270" y2="290" stroke={secondary} strokeOpacity="0.5" />
            <line x1="270" y1="110" x2="460" y2="200" stroke={secondary} strokeOpacity="0.55" />
            <line x1="270" y1="290" x2="460" y2="200" stroke={primary} strokeOpacity="0.55" />
            <line x1="270" y1="110" x2="270" y2="290" stroke="rgba(255,255,255,0.18)" />
            <circle cx="120" cy="200" r="14" fill={primary} fillOpacity="0.85" />
            <circle cx="270" cy="110" r="12" fill={secondary} fillOpacity="0.85" />
            <circle cx="270" cy="290" r="12" fill={secondary} fillOpacity="0.85" />
            <circle cx="460" cy="200" r="16" fill={primary} stroke="#FFFFFF" strokeOpacity="0.45" />
          </>
        )}
      </svg>
      )}

      {project.isDemo && (
        <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-[#050505]/80 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#06BBD9] backdrop-blur-md">
          Demo Concept
        </span>
      )}
    </div>
  );
}
