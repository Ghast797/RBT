// Zastępczy plan miasta dla //MAPY (Misja 9), rysowany w układzie viewBox 0 0 160 100.
// Oddalony widok kilku dzielnic: rzeka, parki, główne aleje, siatka ulic i podpisy.
// Gdy właściciel dogra grafikę do assets/maps/, MapsApp pokazuje ją zamiast tego rysunku.

import React from 'react';

export const MAP_W = 160;
export const MAP_H = 100;

/** Ulice osiedlowe: lekko nieregularna siatka (każda linia to polilinia "x,y x,y ..."). */
const MINOR_STREETS: string[] = [
  // poziome
  '0,8 40,6 82,9 118,7 160,10',
  '0,18 30,17 64,19 100,17 160,20',
  '2,27 46,26 92,28 160,26',
  '0,38 38,37 60,39 100,38 160,40',
  '0,49 26,50 56,48 98,50 160,48',
  '0,60 44,61 88,59 124,62 160,61',
  '0,71 36,70 80,72 122,70 160,72',
  '0,81 48,82 96,80 160,83',
  '0,91 40,92 92,90 160,92',
  // pionowe
  '8,0 9,40 7,100',
  '18,0 17,52 19,100',
  '29,0 30,46 28,100',
  '38,0 37,58 39,100',
  '48,0 49,44 47,100',
  '58,0 57,62 59,100',
  '67,0 68,48 66,100',
  '79,0 78,56 80,100',
  '89,0 90,42 88,100',
  '99,0 98,64 100,100',
  '110,0 111,50 109,100',
  '121,0 120,58 122,100',
  '131,0 132,46 130,100',
  '142,0 141,60 143,100',
  '152,0 153,52 151,100'
];

/** Główne aleje i obwodnica (szersze). */
const MAJOR_STREETS: string[] = [
  '0,33 40,31 75,30 110,34 160,31',
  '0,66 50,64 100,67 160,63',
  '52,0 55,30 61,64 64,100',
  '104,0 102,34 106,67 112,100',
  // obwodnica śródmieścia
  'M 54 24 Q 74 18 94 26 Q 100 46 92 64 Q 72 70 56 62 Q 50 44 54 24 Z'
];

/** Parki (wielokąty). */
const PARKS: string[] = [
  '112,4 128,3 130,15 114,16',
  '10,72 26,71 27,86 11,87',
  '84,74 96,73 97,84 85,85',
  '138,40 152,39 153,52 139,53'
];

/** Podpisy ulic: tekst, pozycja, obrót. */
const STREET_LABELS: { text: string; x: number; y: number; rotate?: number }[] = [
  { text: 'UL. ZEGARMISTRZÓW', x: 106, y: 48.6 },
  { text: 'AL. KOLEJOWA', x: 20, y: 30.2, rotate: -2 },
  { text: 'AL. POŁUDNIOWA', x: 128, y: 62.4, rotate: -2 },
  { text: 'UL. KUPIECKA', x: 34, y: 59.6 },
  { text: 'UL. SZKOLNA', x: 124, y: 25.4 },
  { text: 'UL. MOSTOWA', x: 40, y: 80.6 }
];

/** Podpisy dzielnic. */
const DISTRICT_LABELS: { text: string; x: number; y: number }[] = [
  { text: 'ŚRÓDMIEŚCIE', x: 74, y: 22 },
  { text: 'STARE MIASTO', x: 26, y: 23 },
  { text: 'FABRYCZNA', x: 22, y: 45 },
  { text: 'KRZYKI', x: 40, y: 96 },
  { text: 'TARNOGAJ', x: 136, y: 96 },
  { text: 'PSIE POLE', x: 140, y: 34.6 }
];

export const CityMapSvg: React.FC = () => (
  <g aria-hidden="true">
    {/* Zabudowa (kwartały) */}
    <rect width={MAP_W} height={MAP_H} fill="#0d1a28" />

    {/* Parki */}
    {PARKS.map((pts) => (
      <polygon key={pts} points={pts} fill="#0f2c22" stroke="#174232" strokeWidth="0.3" />
    ))}

    {/* Rzeka */}
    <path
      d="M 0 12 C 30 16, 44 4, 70 9 S 110 18, 132 12 S 152 8, 160 14"
      fill="none"
      stroke="#0b2c48"
      strokeWidth="4.2"
      strokeLinecap="round"
    />
    <text x="96" y="15.6" fill="#2b6a9a" fontSize="1.9" fontStyle="italic" textAnchor="middle">
      RZEKA
    </text>

    {/* Ulice osiedlowe */}
    <g fill="none" stroke="#1a3048" strokeWidth="0.55" strokeLinejoin="round">
      {MINOR_STREETS.map((pts) => (
        <polyline key={pts} points={pts} />
      ))}
    </g>

    {/* Główne aleje */}
    <g fill="none" stroke="#2a4d6e" strokeWidth="1.3" strokeLinejoin="round" strokeLinecap="round">
      {MAJOR_STREETS.map((d) =>
        d.startsWith('M') ? <path key={d} d={d} /> : <polyline key={d} points={d} />
      )}
    </g>

    {/* Mosty */}
    <g stroke="#3b6488" strokeWidth="1.1">
      <line x1="55" y1="5" x2="55" y2="13" />
      <line x1="104" y1="9" x2="104" y2="18" />
    </g>

    {/* Podpisy dzielnic */}
    <g fill="#3d6180" fontSize="2.6" fontWeight="bold" textAnchor="middle" letterSpacing="0.4">
      {DISTRICT_LABELS.map((l) => (
        <text key={l.text} x={l.x} y={l.y}>
          {l.text}
        </text>
      ))}
    </g>

    {/* Podpisy ulic */}
    <g fill="#5b7d9c" fontSize="1.55" textAnchor="middle">
      {STREET_LABELS.map((l) => (
        <text key={l.text} x={l.x} y={l.y} transform={l.rotate ? `rotate(${l.rotate} ${l.x} ${l.y})` : undefined}>
          {l.text}
        </text>
      ))}
    </g>
  </g>
);
