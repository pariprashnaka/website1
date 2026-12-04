/** Sutra: an original illustrated assistant avatar. Sits inside the existing .v2-orb ring so the
 *  idle / think / talk animation states keep working. */
import { useId } from "react";

export default function SutraAvatar({ cls }: { cls: string }) {
  const uid = useId().replace(/:/g, "");
  const bg = `sa-bg-${uid}`, clip = `sa-clip-${uid}`;
  return (
    <span className={`v2-orb av ${cls}`} aria-hidden="true">
      <svg viewBox="0 0 100 100" focusable="false">
        <defs>
          <radialGradient id={bg} cx="35%" cy="25%" r="85%">
            <stop offset="0" stopColor="#ffd9ae" />
            <stop offset="0.55" stopColor="#f08a2e" />
            <stop offset="1" stopColor="#b9490a" />
          </radialGradient>
          <clipPath id={clip}><circle cx="50" cy="50" r="50" /></clipPath>
        </defs>
        <g clipPath={`url(#${clip})`}>
          <rect width="100" height="100" fill={`url(#${bg})`} />
          <path d="M24 52 Q18 16 50 14 Q82 16 76 52 Q77 74 66 82 L34 82 Q23 74 24 52Z" fill="#1c1210" />
          <path d="M8 104 Q10 76 50 72 Q90 76 92 104Z" fill="#232a4a" />
          <rect x="43" y="60" width="14" height="16" rx="5" fill="#d9a077" />
          <path d="M39 73 L50 88 L61 73 Q50 78 39 73Z" fill="#edb98f" />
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
