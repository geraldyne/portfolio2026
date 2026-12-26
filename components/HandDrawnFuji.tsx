export function HandDrawnFuji({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 260 180" className={className} aria-hidden="true">
      <defs>
        <filter id="rough" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="4" />
          <feDisplacementMap in="SourceGraphic" scale="2.5" />
        </filter>
      </defs>

      <g
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        filter="url(#rough)"
      >
        {/* Sol: círculo detrás de la montaña */}
        <circle cx="130" cy="72" r="52" stroke="#D9482B" strokeWidth="3" />

        {/* Silueta del cono con laderas largas y cima truncada */}
        <path
          d="M14 138 C 50 132, 80 112, 100 86 L 112 66 C 116 60, 122 58, 130 58 C 138 58, 144 60, 148 66 L 160 86 C 180 112, 210 132, 246 138"
          stroke="currentColor"
          strokeWidth="3"
        />

        {/* Borde de la nieve: dientes irregulares */}
        <path
          d="M104 80 L 114 92 L 120 76 L 130 96 L 138 78 L 146 92 L 156 80"
          stroke="currentColor"
          strokeWidth="2.4"
        />

        {/* Boca del cráter */}
        <path d="M118 62 C 124 66, 136 66, 142 62" stroke="currentColor" strokeWidth="2" />

        {/* Olas debajo */}
        <path
          d="M40 150 C 80 142, 110 158, 150 150 C 180 144, 205 152, 225 148"
          stroke="currentColor"
          strokeWidth="2.6"
        />
        <path
          d="M70 164 C 105 158, 135 168, 175 162"
          stroke="currentColor"
          strokeWidth="2.2"
        />
      </g>
    </svg>
  );
}