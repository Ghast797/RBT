// Grafiki minigier M9 (glob per misja, żeby paczki SCORM były izolowane).
// Właściciel wrzuca pliki do src/scenarios/mission_09_yourfuel/assets/<grupa>/ — nazwa pliku to `name`
// z AssetRef w stages.ts (rozszerzenie dowolne: png, jpg, jpeg, webp, gif, svg).

const raster = import.meta.glob<string>('../assets/*/*.{png,jpg,jpeg,webp}', {
  eager: true,
  query: { w: '1024', withoutEnlargement: 'true', format: 'webp' },
  import: 'default'
});
const other = import.meta.glob<string>('../assets/*/*.{gif,svg}', {
  eager: true,
  query: '?url',
  import: 'default'
});
const files = { ...raster, ...other };

const urlsByKey = new Map(
  Object.entries(files).map(([path, url]) => {
    const [group, file] = path.split('/').slice(-2);
    return [`${group}/${file.replace(/\.[^.]+$/, '')}`, url] as const;
  })
);

export const ASSETS_DIR = 'assets';

export const resolveAsset = (group: string, name: string): string | undefined => urlsByKey.get(`${group}/${name}`);

export const assetPath = (group: string, name: string): string => `${ASSETS_DIR}/${group}/${name}.png`;
