// Zaślepka minigry Misji 7 — zastąpi ją docelowa implementacja (kontrakt silnika: BlockProps<AiHackerConfig>).
import React from 'react';
import type { BlockProps } from '../../../engine/types/mission';
import type { AiHackerConfig } from './types';

export const AiHackerApp: React.FC<BlockProps<AiHackerConfig>> = ({ config }) => (
  <div className="p-6 font-mono text-green-400">
    <div className="text-lg">{config.title}</div>
    <div className="mt-2 opacity-70">W BUDOWIE</div>
  </div>
);
