// //TOR: PRZEGLĄDARKA (Misja 7, etap tor_search, bez oceny): wyszukiwarka POODLE.COM.
// Przeniesiona do klocka silnika `PoodleBrowser` (reguła dwóch: M7 + M9). Ten plik zostaje cienkim
// adapterem zachowującym nazwę i stałe eksportowane dla `mission7Apps` i testów M7.

import React from 'react';
import { PoodleBrowser, SEARCH_LOAD_MS, TYPE_MS } from '../../../engine/blocks/PoodleBrowser';
import type { BlockProps } from '../../../engine/types/mission';
import type { TorBrowserConfig } from './types';

export { TYPE_MS, SEARCH_LOAD_MS };

export const TorBrowserApp: React.FC<BlockProps<TorBrowserConfig>> = (props) => (
  <PoodleBrowser {...props} />
);
