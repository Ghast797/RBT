// Wspólne elementy interfejsu minigier M9 (ImageSlot + rysunek obudowy dysku).

import React from 'react';
import { HardDrive, Image as ImageIcon } from 'lucide-react';
import { resolveAsset, assetPath } from './siteAssets';
import type { AssetRef } from './types';

export const ImageSlot: React.FC<{
  asset: AssetRef;
  label: string;
  fit?: 'cover' | 'contain';
  className?: string;
}> = ({ asset, label, fit = 'cover', className = '' }) => {
  const url = resolveAsset(asset.group, asset.name);
  if (url) {
    return (
      <img
        src={url}
        alt={label}
        draggable={false}
        className={`w-full h-full ${fit === 'cover' ? 'object-cover' : 'object-contain'} ${className}`}
      />
    );
  }
  return (
    <div className={`w-full h-full bg-black/40 flex flex-col items-center justify-center text-center p-2 space-y-1 ${className}`}>
      <ImageIcon size={22} className="text-gray-500" />
      {import.meta.env.DEV && (
        <>
          <span className="text-[0.625rem] font-bold text-gray-400 uppercase tracking-wider leading-tight">{`GRAFIKA: ${label}`}</span>
          <span className="text-[0.5625rem] text-gray-500 break-all">{assetPath(asset.group, asset.name)}</span>
        </>
      )}
    </div>
  );
};

/** Niebiesko-czerwona obudowa samoniszczącego się dysku zewnętrznego (używana w SUN-03 i jako ładunek drona). */
export const DiskEnclosureArt: React.FC<{
  asset?: AssetRef;
  title: string;
  subtitle?: string;
  accent?: string;
  compact?: boolean;
}> = ({ asset, title, subtitle, accent = '#00f0ff', compact = false }) => {
  const customUrl = asset ? resolveAsset(asset.group, asset.name) : undefined;
  return (
    <div
      className={`rounded-xl border-2 flex flex-col items-center justify-center text-center ${
        compact ? 'p-3 gap-2' : 'p-4 gap-3'
      }`}
      style={{ borderColor: `${accent}88`, backgroundColor: `${accent}12` }}
    >
      {customUrl ? (
        <img src={customUrl} alt={title} draggable={false} className="w-28 h-20 object-contain" />
      ) : (
        <div className="relative w-32 h-20 rounded-lg border-2 border-[#38bdf8] bg-gradient-to-br from-[#0c2d48] via-[#13293d] to-[#4c0519] shadow-lg flex items-center justify-center overflow-hidden">
          <div className="absolute inset-x-0 top-0 h-2 bg-gradient-to-r from-[#38bdf8] via-[#ef4444] to-[#38bdf8]" />
          <div className="absolute bottom-1.5 right-2 flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
            <span className="w-2 h-2 rounded-full bg-cyan-400" />
          </div>
          <HardDrive size={30} className="text-sky-200" />
        </div>
      )}
      <div className="space-y-0.5">
        <div className="text-xs font-black tracking-wider text-white">{title}</div>
        {subtitle && <div className="text-[0.6875rem] text-gray-300 leading-snug">{subtitle}</div>}
      </div>
    </div>
  );
};
