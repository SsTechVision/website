export default function BrandLogo({ showTagline = false, size = 'md', lightText = false }) {
  const iconSizes = {
    sm: 'h-9 w-9',
    md: 'h-10 w-10',
    lg: 'h-12 w-12',
  };

  return (
    <div className="inline-flex items-center gap-3 select-none group">
      {/* Custom Geometric TechVision Emblem */}
      <div
        className={`${iconSizes[size]} relative flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105`}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 48 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-full w-full drop-shadow-sm"
        >
          <defs>
            <linearGradient id="sstv-grad-1" x1="4" y1="4" x2="44" y2="44" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#14B8A6" />
              <stop offset="55%" stopColor="#0284C7" />
              <stop offset="100%" stopColor="#4F46E5" />
            </linearGradient>
            <linearGradient id="sstv-grad-2" x1="12" y1="10" x2="36" y2="38" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#CCFBF1" />
            </linearGradient>
          </defs>

          {/* Squircle Base */}
          <rect x="2" y="2" width="44" height="44" rx="13" fill="url(#sstv-grad-1)" />
          <rect
            x="3"
            y="3"
            width="42"
            height="42"
            rx="12"
            stroke="white"
            strokeOpacity="0.22"
            strokeWidth="1.5"
          />

          {/* Futuristic Dual-Layer Code & Vision Emblem */}
          {/* Left Angle Bracket / Upper S-Flow */}
          <path
            d="M19.5 14L11.5 22L17.5 28"
            stroke="url(#sstv-grad-2)"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Right Angle Bracket / Lower S-Flow */}
          <path
            d="M28.5 34L36.5 26L30.5 20"
            stroke="url(#sstv-grad-2)"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Central Vision Slash / Tech Pulse */}
          <path
            d="M27.5 13L20.5 35"
            stroke="#FFFFFF"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          {/* Accent Spark Dot */}
          <circle cx="35.5" cy="13.5" r="2.6" fill="#FDE68A" />
        </svg>
      </div>

      {/* Wordmark */}
      <div className="flex flex-col">
        <div className="flex items-baseline gap-1.5 leading-none">
          <span
            className={`font-extrabold text-lg sm:text-xl tracking-tight ${
              lightText ? 'text-white' : 'text-[var(--text-primary)]'
            }`}
          >
            SS
          </span>
          <span
            className={`font-bold text-lg sm:text-xl tracking-tight ${
              lightText ? 'text-slate-100' : 'text-[var(--text-primary)]'
            }`}
          >
            Tech<span className="gradient-text-brand">Vision</span>
          </span>
        </div>

        {showTagline ? (
          <span
            className={`text-[11px] font-medium tracking-wide mt-1 ${
              lightText ? 'text-slate-400' : 'text-[var(--text-muted)]'
            }`}
          >
            Turning Vision Into Technology.
          </span>
        ) : (
          <span
            className={`text-[10px] font-semibold uppercase tracking-[0.18em] mt-1 ${
              lightText ? 'text-slate-400' : 'text-[var(--text-muted)]'
            }`}
          >
            Web • App • Software
          </span>
        )}
      </div>
    </div>
  );
}
