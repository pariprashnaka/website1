/** Sutra: an original illustrated assistant figure (no background disc). Keeps the .v2-orb hook so the
 *  idle / think / talk animation states keep working. */
export default function SutraAvatar({ cls }: { cls: string }) {
  return (
    <span className={`v2-orb av ${cls}`} aria-hidden="true">
      <svg viewBox="0 0 100 120" focusable="false">
        <g transform="translate(0 6)">
          <path d="M21 54 Q14 8 50 7 Q86 8 79 54 Q82 84 68 96 L32 96 Q18 84 21 54Z" fill="#1c1210" />
        </g>
        <path d="M5 122 Q5 90 36 84 L64 84 Q95 90 95 122Z" fill="#232a4a" />
        <path d="M62 84 Q84 94 88 122 L72 122 Q68 102 52 92Z" fill="#f08a2e" />
        <path d="M30 100 Q34 94 40 90" fill="none" stroke="#3a4470" strokeWidth="2" strokeLinecap="round" />
        <rect x="43" y="70" width="14" height="18" rx="5" fill="#d9a077" />
        <path d="M39 84 L50 99 L61 84 Q50 89 39 84Z" fill="#f0bd94" />
        <g transform="translate(0 6)">
          <ellipse cx="50" cy="50" rx="17" ry="21" fill="#f0bd94" />
          <path d="M31 46 Q32 23 50 22 Q68 23 69 46 Q62 32 50 32 Q38 32 31 46Z" fill="#1c1210" />
          <path d="M28 49 Q27 27 50 26 Q73 27 72 49" fill="none" stroke="#3b4060" strokeWidth="3" strokeLinecap="round" />
          <rect x="24.5" y="46" width="6" height="11" rx="3" fill="#3b4060" />
          <rect x="69.5" y="46" width="6" height="11" rx="3" fill="#3b4060" />
          <path d="M28 56 Q30 70 44 69" fill="none" stroke="#3b4060" strokeWidth="2" strokeLinecap="round" />
          <circle cx="45.5" cy="69" r="2.6" fill="#3b4060" />
          <path d="M38 44 Q43 41.5 47 43.5 M53 43.5 Q57 41.5 62 44" fill="none" stroke="#1c1210" strokeWidth="1.8" strokeLinecap="round" />
          <ellipse className="av-eye" cx="43" cy="50" rx="2.1" ry="2.7" fill="#2a1a14" />
          <ellipse className="av-eye" cx="57" cy="50" rx="2.1" ry="2.7" fill="#2a1a14" />
          <circle cx="37" cy="57" r="3.6" fill="#e8736a" opacity="0.28" />
          <circle cx="63" cy="57" r="3.6" fill="#e8736a" opacity="0.28" />
          <circle cx="50" cy="39.5" r="1.4" fill="#c8281e" />
          <path className="av-mouth" d="M44.5 60 Q50 65.5 55.5 60 Q50 62.5 44.5 60Z" fill="#b4432e" stroke="#b4432e" strokeWidth="1.4" strokeLinejoin="round" />
        </g>
      </svg>
    </span>
  );
}
