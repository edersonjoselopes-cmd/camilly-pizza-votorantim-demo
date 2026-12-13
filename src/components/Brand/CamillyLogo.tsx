interface CamillyLogoProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const SIZE_CLASSES = {
  sm: 'h-8 w-8 rounded-lg',
  md: 'h-10 w-10 rounded-xl',
  lg: 'h-12 w-12 rounded-2xl',
};

export function CamillyLogo({ size = 'md', className = '' }: CamillyLogoProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      role="img"
      aria-label="Logo Camilly Pizza Votorantim"
      className={`shrink-0 shadow-xs ${SIZE_CLASSES[size]} ${className}`}
    >
      <rect width="64" height="64" rx="16" fill="#C83223" />
      <circle
        cx="32"
        cy="32"
        r="24"
        fill="#FAF8F5"
        fillOpacity="0.12"
        stroke="#FAF8F5"
        strokeOpacity="0.35"
        strokeWidth="1.5"
      />
      <path
        d="M32 13L50 45C44.8 48.2 38.6 50 32 50C25.4 50 19.2 48.2 14 45L32 13Z"
        fill="#FAF8F5"
      />
      <path
        d="M16.2 41.2C21 44 26.3 45.5 32 45.5C37.7 45.5 43 44 47.8 41.2L49.8 44.8C44.6 48 38.5 49.8 32 49.8C25.5 49.8 19.4 48 14.2 44.8L16.2 41.2Z"
        fill="#D97706"
      />
      <circle cx="32" cy="28" r="3.2" fill="#C83223" />
      <circle cx="25.5" cy="36.5" r="2.8" fill="#C83223" />
      <circle cx="38.5" cy="36.5" r="2.8" fill="#C83223" />
      <path
        d="M34.5 21.5C36 20 38.5 19.8 40 21C38.5 22.8 36.2 23 34.5 21.5Z"
        fill="#15803D"
      />
    </svg>
  );
}
