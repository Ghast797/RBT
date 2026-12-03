// Zaślepka minigry Misji 7 — zastąpi ją docelowa implementacja (kontrakt silnika: BlockProps<TorBrowserConfig>).
import React from 'react';
import type { BlockProps } from '../../../engine/types/mission';
import type { TorBrowserConfig } from './types';

export const TorBrowserApp: React.FC<BlockProps<TorBrowserConfig>> = ({ config }) => (
  <div className="p-6 font-mono text-green-400">
    <div className="text-lg">{config.title}</div>
    <div className="mt-2 opacity-70">W BUDOWIE</div>
  </div>
);
