import type { VectorKind } from '../types';

interface HardwareIllustrationProps {
  kind: VectorKind;
  sku: string;
  brand: string;
}

/**
 * Refined minimal architectural hardware schematics rendered on the identical
 * #F3F4F6 studio backdrop for secondary catalog models beyond the 6-image
 * studio photography batch.
 */
export function HardwareIllustration({ kind, sku, brand }: HardwareIllustrationProps) {
  return (
    <div className="relative flex h-full w-full items-center justify-center bg-[#F3F4F6] p-6 select-none overflow-hidden">
      {/* Subtle architectural baseline grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #d1d5db 1px, transparent 1px), linear-gradient(to bottom, #d1d5db 1px, transparent 1px)',
          backgroundSize: '36px 36px',
        }}
      />

      <div className="relative z-10 flex w-full max-w-[260px] items-center justify-center">
        {kind === 'display' && (
          <svg viewBox="0 0 280 190" className="w-full h-auto drop-shadow-[0_12px_20px_rgba(17,19,24,0.12)]" aria-hidden="true">
            <rect x="18" y="18" width="244" height="142" rx="4" fill="#171A21" stroke="#2D333F" strokeWidth="2" />
            <rect x="24" y="24" width="232" height="130" rx="2" fill="url(#dispGrad)" />
            <defs>
              <linearGradient id="dispGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#0F172A" />
                <stop offset="55%" stopColor="#1E3A8A" />
                <stop offset="100%" stopColor="#0F1218" />
              </linearGradient>
            </defs>
            <path d="M24 128 L138 56 L256 112 L256 154 L24 154 Z" fill="#0071C1" fillOpacity="0.22" />
            <line x1="24" y1="128" x2="138" y2="56" stroke="#60A5FA" strokeOpacity="0.35" strokeWidth="1" />
            <rect x="128" y="160" width="24" height="14" fill="#374151" />
            <rect x="86" y="172" width="108" height="6" rx="2" fill="#1F2937" />
          </svg>
        )}

        {kind === 'signage-wide' && (
          <svg viewBox="0 0 280 190" className="w-full h-auto drop-shadow-[0_12px_20px_rgba(17,19,24,0.12)]" aria-hidden="true">
            <rect x="10" y="24" width="260" height="140" rx="4" fill="#111318" stroke="#374151" strokeWidth="2" />
            <rect x="16" y="30" width="248" height="128" rx="1.5" fill="#E5E9F0" />
            <rect x="28" y="44" width="136" height="100" rx="2" fill="#CBD5E1" />
            <rect x="174" y="44" width="78" height="46" rx="2" fill="#0071C1" fillOpacity="0.85" />
            <rect x="174" y="98" width="78" height="46" rx="2" fill="#94A3B8" fillOpacity="0.45" />
            <line x1="40" y1="122" x2="148" y2="74" stroke="#1E293B" strokeWidth="2" strokeOpacity="0.4" />
            <circle cx="140" cy="160" r="1.5" fill="#64748B" />
          </svg>
        )}

        {kind === 'interactive-board' && (
          <svg viewBox="0 0 280 190" className="w-full h-auto drop-shadow-[0_12px_20px_rgba(17,19,24,0.12)]" aria-hidden="true">
            <rect x="22" y="14" width="236" height="136" rx="4" fill="#1C2029" stroke="#374151" strokeWidth="2" />
            <rect x="28" y="20" width="224" height="124" rx="2" fill="#FFFFFF" />
            <line x1="48" y1="54" x2="152" y2="54" stroke="#0071C1" strokeWidth="3" strokeLinecap="round" />
            <line x1="48" y1="74" x2="122" y2="74" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
            <line x1="48" y1="88" x2="164" y2="88" stroke="#CBD5E1" strokeWidth="2" strokeLinecap="round" />
            <rect x="182" y="48" width="52" height="58" rx="3" fill="#F0F7FD" stroke="#0071C1" strokeOpacity="0.35" strokeWidth="1.5" />
            <rect x="86" y="150" width="108" height="6" rx="2" fill="#374151" />
            <rect x="114" y="152" width="26" height="2" rx="1" fill="#9CA3AF" />
            <rect x="133" y="156" width="14" height="26" fill="#1F2937" />
            <rect x="92" y="179" width="96" height="5" rx="2" fill="#111318" />
          </svg>
        )}

        {kind === 'projector' && (
          <svg viewBox="0 0 280 190" className="w-full h-auto drop-shadow-[0_14px_22px_rgba(17,19,24,0.14)]" aria-hidden="true">
            <rect x="34" y="54" width="212" height="82" rx="8" fill="#1F242E" stroke="#374151" strokeWidth="2" />
            <rect x="34" y="54" width="212" height="18" rx="6" fill="#2A303D" />
            <line x1="56" y1="72" x2="56" y2="136" stroke="#111318" strokeWidth="1.5" />
            {/* Vent slots */}
            {[68, 76, 84, 92, 100, 108].map((y) => (
              <line key={y} x1="176" y1={y} x2="228" y2={y} stroke="#111318" strokeWidth="2.5" strokeLinecap="round" />
            ))}
            {/* Lens barrel */}
            <circle cx="112" cy="98" r="30" fill="#111318" stroke="#4B5563" strokeWidth="3" />
            <circle cx="112" cy="98" r="21" fill="#1E293B" stroke="#64748B" strokeWidth="1.5" />
            <circle cx="112" cy="98" r="13" fill="#0F172A" />
            <path d="M104 90 A 11 11 0 0 1 120 92" stroke="#60A5FA" strokeWidth="2.5" fill="none" strokeOpacity="0.65" strokeLinecap="round" />
            <rect x="52" y="136" width="22" height="8" rx="2" fill="#111318" />
            <rect x="206" y="136" width="22" height="8" rx="2" fill="#111318" />
          </svg>
        )}

        {kind === 'ust-projector' && (
          <svg viewBox="0 0 280 190" className="w-full h-auto drop-shadow-[0_14px_22px_rgba(17,19,24,0.12)]" aria-hidden="true">
            <rect x="28" y="60" width="224" height="72" rx="7" fill="#E5E7EB" stroke="#9CA3AF" strokeWidth="2" />
            <rect x="28" y="114" width="224" height="18" rx="4" fill="#374151" />
            <circle cx="104" cy="92" r="24" fill="#1F2937" stroke="#6B7280" strokeWidth="2.5" />
            <circle cx="104" cy="92" r="14" fill="#0F172A" />
            <path d="M97 86 A 9 9 0 0 1 111 86" stroke="#0071C1" strokeWidth="2" fill="none" strokeOpacity="0.7" strokeLinecap="round" />
            {[74, 82, 90, 98, 106].map((y) => (
              <line key={y} x1="168" y1={y} x2="232" y2={y} stroke="#9CA3AF" strokeWidth="2.5" strokeLinecap="round" />
            ))}
            <rect x="48" y="132" width="24" height="7" rx="2" fill="#1F2937" />
            <rect x="208" y="132" width="24" height="7" rx="2" fill="#1F2937" />
          </svg>
        )}

        {kind === 'ust-bar' && (
          <svg viewBox="0 0 280 190" className="w-full h-auto drop-shadow-[0_14px_22px_rgba(17,19,24,0.14)]" aria-hidden="true">
            <rect x="20" y="96" width="240" height="46" rx="5" fill="#181C24" stroke="#374151" strokeWidth="2" />
            {/* Recessed top optical trough */}
            <rect x="78" y="92" width="124" height="14" rx="2" fill="#0F1218" stroke="#4B5563" strokeWidth="1" />
            <rect x="110" y="96" width="60" height="6" rx="1" fill="#0071C1" fillOpacity="0.6" />
            {/* Speaker grille texture */}
            <rect x="34" y="114" width="212" height="18" rx="2" fill="#111318" stroke="#2D333F" strokeWidth="1" />
            <line x1="34" y1="120" x2="246" y2="120" stroke="#374151" strokeWidth="1" strokeDasharray="3 3" />
            <line x1="34" y1="126" x2="246" y2="126" stroke="#374151" strokeWidth="1" strokeDasharray="3 3" />
            {/* Subtle upward projection beam */}
            <polygon points="110,96 170,96 226,28 54,28" fill="url(#beamGrad)" />
            <defs>
              <linearGradient id="beamGrad" x1="0" y1="1" x2="0" y2="0">
                <stop offset="0%" stopColor="#0071C1" stopOpacity="0.18" />
                <stop offset="100%" stopColor="#0071C1" stopOpacity="0" />
              </linearGradient>
            </defs>
          </svg>
        )}

        {kind === 'tv' && (
          <svg viewBox="0 0 280 190" className="w-full h-auto drop-shadow-[0_12px_20px_rgba(17,19,24,0.12)]" aria-hidden="true">
            <rect x="16" y="20" width="248" height="138" rx="3" fill="#0F1218" stroke="#374151" strokeWidth="2" />
            <rect x="21" y="25" width="238" height="128" rx="1" fill="url(#tvGrad)" />
            <defs>
              <linearGradient id="tvGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#0C192C" />
                <stop offset="50%" stopColor="#0071C1" />
                <stop offset="100%" stopColor="#0F172A" />
              </linearGradient>
            </defs>
            <circle cx="205" cy="64" r="28" fill="#FFFFFF" fillOpacity="0.1" />
            <path d="M21 124 Q 95 72 162 118 T 259 88 L259 153 L21 153 Z" fill="#0F1218" fillOpacity="0.45" />
            {/* Minimal slim dual blade feet */}
            <path d="M58 158 L46 174 L56 174 L68 158 Z" fill="#1F2937" />
            <path d="M222 158 L234 174 L224 174 L212 158 Z" fill="#1F2937" />
          </svg>
        )}

        {kind === 'screen' && (
          <svg viewBox="0 0 280 190" className="w-full h-auto drop-shadow-[0_12px_20px_rgba(17,19,24,0.10)]" aria-hidden="true">
            {/* Top housing cassette */}
            <rect x="18" y="20" width="244" height="18" rx="3" fill="#E5E7EB" stroke="#9CA3AF" strokeWidth="1.5" />
            <rect x="24" y="38" width="232" height="124" fill="#FFFFFF" stroke="#1F2937" strokeWidth="6" />
            <rect x="30" y="44" width="220" height="112" fill="#F8FAFC" />
            <line x1="24" y1="162" x2="256" y2="162" stroke="#0071C1" strokeWidth="3" />
            {/* Tensioned subtle gradient */}
            <rect x="44" y="58" width="192" height="84" fill="#0071C1" fillOpacity="0.06" stroke="#CBD5E1" strokeDasharray="4 4" strokeWidth="1" />
            <rect x="128" y="162" width="24" height="6" rx="2" fill="#374151" />
          </svg>
        )}

        {kind === 'audio-bar' && (
          <svg viewBox="0 0 280 190" className="w-full h-auto drop-shadow-[0_14px_20px_rgba(17,19,24,0.15)]" aria-hidden="true">
            {/* Main sleek soundbar */}
            <rect x="14" y="76" width="252" height="38" rx="6" fill="#141820" stroke="#374151" strokeWidth="2" />
            {/* Acoustic grille lines */}
            {[86, 92, 98, 104].map((y) => (
              <line key={y} x1="26" y1={y} x2="254" y2={y} stroke="#2D333F" strokeWidth="1.5" strokeDasharray="3 3" />
            ))}
            {/* Up-firing acoustic drivers */}
            <ellipse cx="64" cy="76" rx="18" ry="3.5" fill="#0071C1" fillOpacity="0.7" />
            <ellipse cx="216" cy="76" rx="18" ry="3.5" fill="#0071C1" fillOpacity="0.7" />
            {/* Center OLED indicator */}
            <rect x="126" y="92" width="28" height="6" rx="1.5" fill="#0071C1" fillOpacity="0.8" />
            {/* Subtle base shadows */}
            <rect x="34" y="114" width="22" height="4" rx="1" fill="#0F1218" />
            <rect x="224" y="114" width="22" height="4" rx="1" fill="#0F1218" />
          </svg>
        )}

        {kind === 'speaker' && (
          <svg viewBox="0 0 280 190" className="w-full h-auto drop-shadow-[0_14px_20px_rgba(17,19,24,0.14)]" aria-hidden="true">
            {/* Left cabinet */}
            <rect x="44" y="28" width="84" height="136" rx="6" fill="#181C24" stroke="#374151" strokeWidth="2" />
            <circle cx="86" cy="66" r="14" fill="#0F1218" stroke="#64748B" strokeWidth="2" />
            <circle cx="86" cy="66" r="5" fill="#0071C1" fillOpacity="0.75" />
            <circle cx="86" cy="122" r="24" fill="#0F1218" stroke="#64748B" strokeWidth="2" />
            <circle cx="86" cy="122" r="9" fill="#272D38" />
            {/* Right cabinet */}
            <rect x="152" y="28" width="84" height="136" rx="6" fill="#181C24" stroke="#374151" strokeWidth="2" />
            <circle cx="194" cy="66" r="14" fill="#0F1218" stroke="#64748B" strokeWidth="2" />
            <circle cx="194" cy="66" r="5" fill="#0071C1" fillOpacity="0.75" />
            <circle cx="194" cy="122" r="24" fill="#0F1218" stroke="#64748B" strokeWidth="2" />
            <circle cx="194" cy="122" r="9" fill="#272D38" />
          </svg>
        )}

        {kind === 'copier' && (
          <svg viewBox="0 0 280 190" className="w-full h-auto drop-shadow-[0_14px_22px_rgba(17,19,24,0.12)]" aria-hidden="true">
            {/* Top ADF scanner lid */}
            <rect x="68" y="18" width="144" height="22" rx="3" fill="#E5E7EB" stroke="#9CA3AF" strokeWidth="1.5" />
            <rect x="92" y="24" width="60" height="5" rx="1" fill="#9CA3AF" />
            {/* Main print engine body */}
            <rect x="62" y="42" width="156" height="50" rx="3" fill="#FFFFFF" stroke="#9CA3AF" strokeWidth="1.5" />
            <rect x="78" y="54" width="86" height="24" rx="2" fill="#1F242E" />
            {/* Control touch screen */}
            <rect x="176" y="48" width="32" height="20" rx="2" fill="#0F172A" stroke="#0071C1" strokeWidth="1.5" />
            <rect x="180" y="52" width="16" height="4" rx="1" fill="#0071C1" />
            {/* Dual lower paper trays */}
            <rect x="66" y="94" width="148" height="36" rx="2" fill="#F1F5F9" stroke="#9CA3AF" strokeWidth="1.5" />
            <rect x="66" y="132" width="148" height="36" rx="2" fill="#E2E8F0" stroke="#9CA3AF" strokeWidth="1.5" />
            <rect x="122" y="108" width="36" height="5" rx="2" fill="#64748B" />
            <rect x="122" y="146" width="36" height="5" rx="2" fill="#64748B" />
            {/* Stand casters */}
            <rect x="76" y="168" width="14" height="8" rx="2" fill="#1F2937" />
            <rect x="190" y="168" width="14" height="8" rx="2" fill="#1F2937" />
          </svg>
        )}

        {kind === 'printer' && (
          <svg viewBox="0 0 280 190" className="w-full h-auto drop-shadow-[0_14px_20px_rgba(17,19,24,0.12)]" aria-hidden="true">
            {/* Top paper feed */}
            <rect x="92" y="26" width="96" height="32" rx="2" fill="#FFFFFF" stroke="#9CA3AF" strokeWidth="1.5" />
            <line x1="106" y1="36" x2="174" y2="36" stroke="#CBD5E1" strokeWidth="1.5" />
            <line x1="106" y1="44" x2="158" y2="44" stroke="#CBD5E1" strokeWidth="1.5" />
            {/* Main desktop chassis */}
            <rect x="44" y="56" width="192" height="86" rx="6" fill="#F8FAFC" stroke="#6B7280" strokeWidth="2" />
            <rect x="44" y="56" width="192" height="22" rx="4" fill="#1F242E" />
            {/* Front panel screen */}
            <rect x="166" y="61" width="52" height="12" rx="2" fill="#0F172A" stroke="#0071C1" strokeWidth="1" />
            <rect x="171" y="65" width="22" height="4" rx="1" fill="#0071C1" />
            {/* Output tray & sheet */}
            <rect x="74" y="96" width="132" height="14" rx="2" fill="#1F2937" />
            <rect x="94" y="106" width="92" height="44" rx="1" fill="#FFFFFF" stroke="#9CA3AF" strokeWidth="1.5" />
            <line x1="108" y1="118" x2="170" y2="118" stroke="#0071C1" strokeOpacity="0.55" strokeWidth="2" />
            <line x1="108" y1="128" x2="164" y2="128" stroke="#CBD5E1" strokeWidth="2" />
            <line x1="108" y1="138" x2="152" y2="138" stroke="#CBD5E1" strokeWidth="2" />
            <rect x="54" y="142" width="172" height="6" rx="2" fill="#374151" />
          </svg>
        )}
      </div>

      {/* Quiet corner hardware specification caption */}
      <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-[11px] font-mono text-[#6B7280] tabular-nums">
        <span>{brand}</span>
        <span>{sku}</span>
      </div>
    </div>
  );
}
