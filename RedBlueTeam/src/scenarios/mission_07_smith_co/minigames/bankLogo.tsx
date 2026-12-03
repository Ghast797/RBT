// Logotyp banku rysowany z danych (`BankLogo`: nazwa, kolor, ikona). Gdy w danych jest `image`
// i plik leży w `assets/<group>/<name>.*` (folder misji), pokazuje grafikę zamiast rysunku.
// Używa go //EDYTOR STRON WWW (pula i pola szablonu). Nic nie zdradza, czy bank jest popularny.

import React from 'react';
import { Briefcase, Clover, Flag, Gem, House, Landmark, Leaf, Rocket, type LucideIcon } from 'lucide-react';
import type { BankLogo } from './types';

// Grafiki logotypów: glob jest per misja (izolacja paczek SCORM). Brak plików = pusty zbiór.
const rasterFiles = import.meta.glob<string>('../assets/*/*.{png,jpg,jpeg,webp}', {
  eager: true,
  query: { w: '1024', withoutEnlargement: 'true', format: 'webp' },
  import: 'default'
});
const otherFiles = import.meta.glob<string>('../assets/*/*.{gif,svg}', { eager: true, query: '?url', import: 'default' });
const assetUrls = new Map(
  Object.entries({ ...rasterFiles, ...otherFiles }).map(([path, url]) => {
    const [group, file] = path.split('/').slice(-2);
    return [`${group}/${file.replace(/\.[^.]+$/, '')}`, url] as const;
  })
);

export const bankLogoIcons: Record<string, LucideIcon> = {
  briefcase: Briefcase,
  clover: Clover,
  flag: Flag,
  gem: Gem,
  house: House,
  landmark: Landmark,
  leaf: Leaf,
  rocket: Rocket
};

const FALLBACK_COLOR = '#2563eb';

export const BankLogoView: React.FC<{ logo: BankLogo; className?: string }> = ({ logo, className = '' }) => {
  const url = logo.image ? assetUrls.get(`${logo.image.group}/${logo.image.name}`) : undefined;
  if (url) {
    return (
      <div className={`w-full h-full flex items-center justify-center bg-white rounded-md ${className}`}>
        <img src={url} alt={logo.name} draggable={false} className="max-w-full max-h-full object-contain" />
      </div>
    );
  }
  const Icon = (logo.icon && bankLogoIcons[logo.icon]) || Landmark;
  const color = logo.color ?? FALLBACK_COLOR;
  return (
    <div
      role="img"
      aria-label={logo.name}
      className={`w-full h-full min-h-0 flex items-center justify-center gap-2 px-2 rounded-md bg-white border-2 overflow-hidden ${className}`}
      style={{ borderColor: color }}
    >
      <span
        className="shrink-0 rounded-full flex items-center justify-center text-white w-8 h-8"
        style={{ backgroundColor: color }}
      >
        <Icon size={18} strokeWidth={2.5} />
      </span>
      <span className="font-sans font-black text-sm leading-tight text-center" style={{ color }}>
        {logo.name}
      </span>
    </div>
  );
};
