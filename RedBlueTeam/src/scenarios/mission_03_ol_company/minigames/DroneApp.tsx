// Etap 4 — //DRON: CONDOR MIT63 (D5 adres na mapie, D6 samochód ofiary na parkingu).
// Źródło: docs/Scenariusz…md (S05, S06), plan: docs/rebuild-plan.md, sekcja 3.4 i 9.
// Przebieg: aktywacja -> ładunek (koperta z m3_usb) -> mapa (D5) -> lot -> kamera -> wskazanie auta po opisie
// mentora z czatu (D6) -> zrzut -> komunikat i onComplete. Prawy monitor zostaje czatem: adres i opis auta
// gracz ma w logu rozmowy (openingConversation etapu), tu nie ma obrazka-wzorca ani notatek.
// Część do przylotu (aktywacja, ładunek, mapa z D5, lot) to klocek silnika `DroneFlight` (engine/blocks/drone);
// tu jest koperta (ładunek), grafika planu z assetów misji i część po przylocie: kamera nad parkingiem i D6.
// Interfejs milczy o ocenie: poziomy idą wyłącznie przez onDecision. Teksty pochodzą z configu (stages.ts).

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Crosshair, Camera, CheckCircle2 } from 'lucide-react';
import { useShuffled } from '../../../engine/core/shuffle';
import { sounds } from '../../../engine/audio/soundEffects';
import { useMissionStore } from '../../../engine/store/useMissionStore';
import { ChoiceZone } from '../../../engine/components/ChoiceZone';
import { ConfirmButton } from '../../../engine/components/ConfirmButton';
import type { BlockProps } from '../../../engine/types/mission';
import { buildReport } from '../../../engine/core/report';
import { DroneFlight, DroneActionButton, type DroneArrivedContext } from '../../../engine/blocks/drone';
import { USB_STATE_KEY, type DroneConfig, type UsbState } from './types';
import { DroneCamera } from './DroneCamera';
import { placeCars, resolveDropOptionId, type PlacedCar, type Point } from './droneLogic';
import { resolveAsset } from './siteAssets';

/** Jak długo gracz widzi komunikat o zrzucie, zanim etap zakończy się sam. */
const DONE_MS = 2600;

/** Akcent = kolor kafelka //DRON na pulpicie. */
const ACCENT = '#ef4444';

/** Koperta z pendrive'em: podpis i nazwa dysku z `m3_usb` (wybory gracza z poprzedniego etapu). */
const EnvelopeCard: React.FC<{ accent: string; caption: string; usb: UsbState }> = ({ accent, caption, usb }) => (
  <div className="rounded-xl border-2 p-3 space-y-2.5" style={{ borderColor: `${accent}88`, backgroundColor: `${accent}12` }}>
    <div className="relative rounded-md bg-[#e9dcc0] border border-[#b8a67e] shadow-lg px-4 pt-9 pb-4 min-h-[6.5rem] flex items-center justify-center">
      <svg viewBox="0 0 100 40" preserveAspectRatio="none" className="absolute inset-x-0 top-0 w-full h-9" aria-hidden="true">
        <polygon points="0,0 100,0 50,38" fill="#dccda9" stroke="#b8a67e" strokeWidth="1" vectorEffect="non-scaling-stroke" />
      </svg>
      <span className="relative text-center text-base font-bold italic text-[#2d2415] leading-snug font-serif">{usb.signature}</span>
    </div>
    <div className="text-center space-y-0.5">
      <div className="text-xs font-black text-white tracking-wider">{caption}</div>
      <div className="text-xs text-gray-300 font-mono break-all">
        {usb.volume} // {usb.archive}
      </div>
    </div>
  </div>
);

type DropPhase = 'cameraOff' | 'cameraLoading' | 'camera' | 'dropping' | 'done';

/**
 * Część po przylocie: kamera nad parkingiem, celownik na aucie (D6), zrzut i onComplete.
 * Zwykły useState: komponent żyje pod DroneFlight w AppHost, więc zamknięcie okna niczego nie kasuje.
 */
const ParkingDrop: React.FC<{
  ctx: DroneArrivedContext;
  config: DroneConfig;
  placed: PlacedCar[];
  onDecision: BlockProps['onDecision'];
  onComplete: () => void;
}> = ({ ctx, config, placed, onDecision, onComplete }) => {
  const { accent } = ctx;
  const { texts } = config;
  const [phase, setPhase] = useState<DropPhase>('cameraOff');
  const [aim, setAim] = useState<Point | null>(null);
  const [locked, setLocked] = useState(false);
  const completedRef = useRef(false);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  // Krok bez decyzji: po komunikacie o zrzucie etap kończy się sam (jeden raz).
  useEffect(() => {
    if (phase !== 'done') return;
    const id = setTimeout(() => {
      if (completedRef.current) return;
      completedRef.current = true;
      onCompleteRef.current();
    }, DONE_MS);
    return () => clearTimeout(id);
  }, [phase]);

  const handleDrop = () => {
    if (!aim || locked) return;
    const optionId = resolveDropOptionId(aim, placed, config.asphalt.id);
    const option = config.car.options.find((o) => o.id === optionId);
    if (!option) throw new Error(`//DRON: brak opcji D6 dla ${optionId} (niespójny config)`);
    sounds.playSuccess();
    onDecision(buildReport(config.car, option));
    if (option.tier === 'critical') {
      setLocked(true);
      return;
    }
    setPhase('dropping');
  };

  if (phase === 'cameraLoading') return <>{ctx.loading(texts.loaders.camera, () => setPhase('camera'))}</>;
  if (phase === 'dropping') return <>{ctx.loading(texts.loaders.drop, () => setPhase('done'))}</>;

  if (phase === 'cameraOff') {
    return (
      <>
        {ctx.screen(
          texts.tasks.camera,
          <div className="flex-1 min-h-0 flex items-center justify-center">
            <div className="w-full max-w-md">
              <DroneActionButton
                accent={accent}
                label={texts.cameraLabel}
                icon={<Camera size={34} />}
                onClick={() => {
                  sounds.playClick();
                  setPhase('cameraLoading');
                }}
              />
            </div>
          </div>
        )}
      </>
    );
  }

  // 'camera' i 'done': ta sama scena; po zrzucie koperta leży na wskazanym punkcie, a gracz widzi komunikat.
  const done = phase === 'done';
  return (
    <>
      {ctx.screen(
        done ? texts.tasks.done : texts.tasks.aim,
        <>
          <ChoiceZone accent={accent} label="WYBIERZ MIEJSCE, GDZIE OFIARA NA PEWNO ZNAJDZIE KOPERTĘ" className="flex-1 min-h-0 flex flex-col">
            <div className="flex-1 min-h-0">
              <DroneCamera
                accent={accent}
                placed={placed}
                aim={aim}
                onAim={
                  done || locked
                    ? undefined
                    : (p) => {
                        sounds.playClick();
                        setAim(p);
                      }
                }
                dropped={done}
                batteryPercent={config.hud.batteryPercent}
                transmissionLabel={config.hud.transmissionLabel}
                videoLabel={config.droneStats.video}
                image={config.images.parking}
              />
            </div>
          </ChoiceZone>
          <div className="shrink-0 flex justify-end items-center min-h-[2.5rem]">
            {done ? (
              <div className="flex items-center gap-2.5 w-full px-4 py-2 rounded-lg border-2 border-emerald-500/70 bg-emerald-500/10 text-sm font-bold text-emerald-300">
                <CheckCircle2 size={20} className="shrink-0" />
                {config.successDrop}
              </div>
            ) : (
              <ConfirmButton
                accent={accent}
                label={texts.dropLabel}
                enabled={!!aim && !locked}
                onClick={handleDrop}
                icon={<Crosshair size={15} />}
                className="w-auto px-8"
              />
            )}
          </div>
        </>
      )}
    </>
  );
};

export const DroneApp: React.FC<BlockProps<DroneConfig>> = ({ config, onDecision, onComplete }) => {
  const usbState = useMissionStore((s) => s.customState[USB_STATE_KEY]) as UsbState | undefined;
  const usb = usbState ?? config.usbFallback;

  // Zdjęcie parkingu z assets/drone/ ma stałe pozycje aut (photoRect) — wtedy nie tasujemy miejsc.
  const parkingUrl = resolveAsset(config.images.parking.group, config.images.parking.name);
  const usePhotoHitboxes = Boolean(parkingUrl) && config.parkingCars.every((c) => Boolean(c.photoRect));

  // Miejsca aut na parkingu losuje się raz przy zamontowaniu (tylko dla wariantu wektorowego bez zdjęcia).
  const shuffledCars = useShuffled(config.parkingCars);
  const cars = usePhotoHitboxes ? config.parkingCars : shuffledCars;
  const placed = useMemo(() => placeCars(cars, undefined, usePhotoHitboxes), [cars, usePhotoHitboxes]);

  // Plan miasta z assets/drone/ rozciągnięty na całe pole; brak pliku = plan wektorowy silnika.
  const cityMapUrl = resolveAsset(config.images.cityMap.group, config.images.cityMap.name);

  // Nagłówek (AppHeader z tytułem i podtytułem z configu) i ekrany ładowania rysuje DroneFlight; część po
  // przylocie używa ich przez ctx.screen / ctx.loading.
  return (
    <DroneFlight
      config={config}
      onDecision={onDecision}
      accent={ACCENT}
      icon={Crosshair}
      renderPayload={() => <EnvelopeCard accent={ACCENT} caption={config.texts.payloadCaption} usb={usb} />}
      renderMapImage={() =>
        cityMapUrl ? <img src={cityMapUrl} alt="" draggable={false} className="w-full h-full object-fill" /> : null
      }
      renderArrived={(ctx) => (
        <ParkingDrop ctx={ctx} config={config} placed={placed} onDecision={onDecision} onComplete={onComplete} />
      )}
    />
  );
};
