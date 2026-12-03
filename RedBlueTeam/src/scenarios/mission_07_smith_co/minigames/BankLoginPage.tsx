// Strona logowania banku w //SCAM, rysowana z danych banku (`ScamBankPage.skin`): kolory, wzór tła,
// nagłówek z logotypem i menu, duża ilustracja w tle. Ta sama strona stoi po lewej (fałszywa kopia,
// na której ofiara się zalogowała) i po prawej (prawdziwy bank) — gracz przełącza zakładki banków,
// aż prawa strona wygląda tak samo jak lewa (uwaga właściciela z ręcznego QA, 03.12.2026).
// Grafiki zastępcze (wzory SVG + ikony); docelowe grafiki banków mogą je zastąpić później.

import React from 'react';
import { Lock, type LucideIcon } from 'lucide-react';
import type { ScamBankPage, ScamBankSkin } from './types';

export interface BankVisual {
  color: string;
  Icon: LucideIcon;
  name: string;
}

/** Kafelek wzoru tła (SVG 48×48) w kolorach banku. */
function patternTile(pattern: ScamBankSkin['pattern'], color: string, accent: string): string {
  switch (pattern) {
    case 'clovers':
      return `<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48"><g fill="${color}" fill-opacity="0.45"><circle cx="20" cy="16" r="4"/><circle cx="28" cy="16" r="4"/><circle cx="20" cy="24" r="4"/><circle cx="28" cy="24" r="4"/></g><path d="M24 24 q2 8 6 12" stroke="${color}" stroke-opacity="0.45" stroke-width="1.5" fill="none"/><circle cx="6" cy="40" r="1.6" fill="${accent}" fill-opacity="0.6"/><circle cx="42" cy="4" r="1.2" fill="${accent}" fill-opacity="0.6"/></svg>`;
    case 'leaves':
      return `<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48"><g fill="none" stroke="${color}" stroke-opacity="0.5" stroke-width="1.5"><path d="M8 40 C8 24 20 12 36 8 C36 24 24 36 8 40 Z"/><path d="M8 40 L30 14"/></g><path d="M0 46 Q12 40 24 46 T48 46" stroke="${accent}" stroke-opacity="0.45" stroke-width="1.2" fill="none"/></svg>`;
    case 'diamonds':
      return `<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48"><g fill="none" stroke="${color}" stroke-opacity="0.55" stroke-width="1.4"><path d="M24 4 L44 24 L24 44 L4 24 Z"/><path d="M24 14 L34 24 L24 34 L14 24 Z" stroke="${accent}" stroke-opacity="0.5"/></g></svg>`;
  }
}

const patternUrl = (skin: ScamBankSkin, color: string) =>
  `url("data:image/svg+xml,${encodeURIComponent(patternTile(skin.pattern, color, skin.accent2))}")`;

interface BankLoginPageProps {
  bank: ScamBankPage;
  visual: BankVisual;
  /** Tytuł karty (np. przy logowaniu); bez tytułu karta pokazuje samą zawartość. */
  title?: string;
  /** Linki pod formularzem logowania (dekoracja strony, nieklikalne). */
  links?: string[];
  testId?: string;
  children: React.ReactNode;
}

export const BankLoginPage: React.FC<BankLoginPageProps> = ({ bank, visual, title, links, testId, children }) => {
  const { skin } = bank;
  const { color, Icon } = visual;
  return (
    <div
      data-testid={testId}
      data-bank-skin={bank.bankId}
      className="relative flex-1 min-h-0 rounded-lg overflow-hidden border flex flex-col"
      style={{
        borderColor: `${color}88`,
        backgroundImage: `${patternUrl(skin, color)}, linear-gradient(160deg, ${skin.background} 0%, #05090f 90%)`
      }}
    >
      {/* Ilustracja w osobnej, przyciętej warstwie — nie wystaje poza stronę, więc strona się nie przewija. */}
      <div aria-hidden className="absolute inset-0 overflow-hidden pointer-events-none">
        <Icon
          size={180}
          strokeWidth={1.1}
          className="absolute -right-8 -bottom-8"
          style={{ color: skin.accent2, opacity: 0.16 }}
        />
      </div>

      {/* Nagłówek strony banku: logotyp, hasło, menu (h-14 po obu stronach — pola stoją na tej samej wysokości) */}
      <div
        className="relative z-10 h-14 shrink-0 px-3 flex items-center gap-3"
        style={{ background: `linear-gradient(90deg, ${color} 0%, ${color}bb 100%)` }}
      >
        <span className="w-9 h-9 rounded-full bg-white flex items-center justify-center shrink-0" style={{ color }}>
          <Icon size={19} strokeWidth={2.6} />
        </span>
        <div className="min-w-0">
          <span data-testid={testId ? `${testId}-name` : undefined} className="font-sans text-sm font-black tracking-wide text-white block truncate">
            {visual.name}
          </span>
          <span className="font-sans text-[11px] font-bold block truncate" style={{ color: skin.accent2 }}>
            {skin.tagline}
          </span>
        </div>
        <nav aria-hidden className="ml-auto hidden xl:flex items-center gap-3 font-sans text-[10px] font-bold text-white/85">
          {skin.nav.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </nav>
      </div>
      <div className="h-1 shrink-0" style={{ backgroundColor: skin.accent2 }} />

      {/* Karta logowania / konta */}
      {/* Przewija się tylko treść karty; nagłówek strony zostaje na miejscu (pola lewa ↔ prawa na tej samej wysokości). */}
      <div className="relative flex-1 min-h-0 p-3 flex flex-col overflow-y-auto">
        <div
          className="rounded-lg border bg-[#05090f]/85 backdrop-blur-sm p-3 space-y-2 shadow-xl"
          style={{ borderColor: `${color}77` }}
        >
          {title && (
            <div className="min-h-[1.25rem] flex items-center gap-2 text-xs font-black tracking-widest" style={{ color: skin.accent2 }}>
              <Lock size={12} className="shrink-0" />
              <span className="truncate">{title}</span>
            </div>
          )}
          {children}
          {links && links.length > 0 && (
            <div aria-hidden className="pt-1 flex flex-wrap justify-between gap-2 font-sans text-[10px] font-bold text-gray-400 underline">
              {links.map((l) => (
                <span key={l}>{l}</span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
