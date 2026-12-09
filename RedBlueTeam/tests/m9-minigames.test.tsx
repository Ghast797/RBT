// @vitest-environment jsdom
import React from 'react';
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { ActiveAppProvider, SideMonitorProvider, SideMonitorSlot } from '../src/engine/components/SideMonitor';
import { useMissionStore, __setBridgeDelayForTests } from '../src/engine/store/useMissionStore';
import { FLIGHT_MS } from '../src/engine/blocks/drone';
import { LOADER_MS } from '../src/engine/components/ModuleLoader';
import {
  mapsConfig,
  scriptBuilderConfig,
  jammerCodeConfig,
  parkDroneConfig,
  STAGE,
  OPTION
} from '../src/scenarios/mission_09_yourfuel/stages';
import { evaluateCameraSelection } from '../src/scenarios/mission_09_yourfuel/minigames/mapsLogic';
import {
  DRONE_START_POS,
  PARK_SCENE,
  resolveParkDrop,
  stepDronePosition
} from '../src/scenarios/mission_09_yourfuel/minigames/parkDroneLogic';
import { MapsApp } from '../src/scenarios/mission_09_yourfuel/minigames/MapsApp';
import { ScriptBuilderApp } from '../src/scenarios/mission_09_yourfuel/minigames/ScriptBuilderApp';
import { JammerCodeApp } from '../src/scenarios/mission_09_yourfuel/minigames/JammerCodeApp';
import { ParkDroneApp } from '../src/scenarios/mission_09_yourfuel/minigames/ParkDroneApp';

const st = () => useMissionStore.getState();

function tick(ms: number) {
  act(() => {
    vi.advanceTimersByTime(ms);
  });
}

let nextPid = 100;
function tapEl(el: HTMLElement) {
  const pid = ++nextPid;
  fireEvent.pointerDown(el, { button: 0, clientX: 10, clientY: 10, pointerId: pid });
  fireEvent.pointerUp(window, { clientX: 10, clientY: 10, pointerId: pid });
}

function finishLoader(ms = LOADER_MS) {
  tick(ms);
  tick(250);
}

describe('M9 czysta logika: mapsLogic i parkDroneLogic', () => {
  it('evaluateCameraSelection akceptuje dokładnie 9 kamer z klastra i odrzuca braki/nadmiar', () => {
    const ok = evaluateCameraSelection(mapsConfig.srodmiesciePoints, { x1: 58, y1: 31, x2: 88, y2: 61 });
    expect(ok.ok).toBe(true);
    expect(ok.selectedIds).toHaveLength(9);

    const tooSmall = evaluateCameraSelection(mapsConfig.srodmiesciePoints, { x1: 66, y1: 40, x2: 80, y2: 55 });
    expect(tooSmall.ok).toBe(false);

    const tooLarge = evaluateCameraSelection(mapsConfig.srodmiesciePoints, { x1: 40, y1: 20, x2: 100, y2: 70 });
    expect(tooLarge.ok).toBe(false);
  });

  it('klaster to dokładnie 9 kamer najbliżej adresu BM i da się go obrysować z zapasem', () => {
    const { marker, srodmiesciePoints: pts } = mapsConfig;
    const dist = (p: { x: number; y: number }) => Math.hypot(p.x - marker.x, p.y - marker.y);
    const nearest9 = [...pts].sort((a, b) => dist(a) - dist(b)).slice(0, 9).map((p) => p.id).sort();
    expect(nearest9).toEqual(pts.filter((p) => p.inCluster).map((p) => p.id).sort());
    const cluster = pts.filter((p) => p.inCluster);
    const box = {
      left: Math.min(...cluster.map((p) => p.x)),
      right: Math.max(...cluster.map((p) => p.x)),
      top: Math.min(...cluster.map((p) => p.y)),
      bottom: Math.max(...cluster.map((p) => p.y))
    };
    // Kamery spoza klastra co najmniej 6 jednostek od prostokąta klastra (miejsce na niedokładne obrysowanie).
    for (const p of pts.filter((q) => !q.inCluster)) {
      const gap = Math.max(box.left - p.x, p.x - box.right, box.top - p.y, p.y - box.bottom);
      expect(gap, p.id).toBeGreaterThanOrEqual(6);
    }
  });

  it('parkDroneLogic: ruch ogranicza granice sceny, resolveParkDrop rozróżnia czerwoną ławkę, inną ławkę i trawę', () => {
    const moved = stepDronePosition(DRONE_START_POS, { right: true, up: true }, 0.5);
    expect(moved.x).toBeGreaterThan(DRONE_START_POS.x);
    expect(moved.y).toBeLessThan(DRONE_START_POS.y);

    const clamped = stepDronePosition({ x: PARK_SCENE.width, y: 0 }, { right: true, up: true }, 2);
    expect(clamped.x).toBeLessThan(PARK_SCENE.width);
    expect(clamped.y).toBeGreaterThan(0);

    const red = parkDroneConfig.benches.find((b) => b.isTarget)!;
    const other = parkDroneConfig.benches.find((b) => !b.isTarget)!;
    expect(resolveParkDrop({ x: red.x, y: red.y }, parkDroneConfig.benches)).toBe('red_bench');
    expect(resolveParkDrop({ x: other.x, y: other.y }, parkDroneConfig.benches)).toBe('other_bench');
    expect(resolveParkDrop({ x: 50, y: 50 }, parkDroneConfig.benches)).toBe('ground');
  });
});

describe('M9 minigry (UI i kontrakt)', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    __setBridgeDelayForTests(0);
    st().loadMission('mission-9-yourfuel');
    st().finishBiosBoot();
  });

  afterEach(() => {
    cleanup();
    vi.useRealTimers();
    __setBridgeDelayForTests(2000);
  });

  it('//MAPY: wczytanie -> obrysowanie -> 9 kamer z powtarzanymi hasłami -> wysyłka 3 podglądów', () => {
    const onComplete = vi.fn();
    render(
      <SideMonitorProvider>
        <ActiveAppProvider value={true}>
          <MapsApp
            config={mapsConfig}
            onDecision={vi.fn()}
            onComplete={onComplete}
            stage={{ id: STAGE.mapsCameras, ready: true, completed: false }}
          />
        </ActiveAppProvider>
        <SideMonitorSlot />
      </SideMonitorProvider>
    );

    fireEvent.click(screen.getByText(mapsConfig.texts.loadButton));
    tick(1200);

    const canvas = screen.getByTestId('maps-canvas') as unknown as SVGSVGElement;
    // jsdom nie liczy geometrii SVG: 1 px ekranu = 1 jednostka planu miasta.
    (canvas as unknown as { getScreenCTM: () => unknown }).getScreenCTM = () => ({
      inverse: () => ({ a: 1, b: 0, c: 0, d: 1, e: 0, f: 0 })
    });

    // Za mały prostokąt -> błąd
    fireEvent.pointerDown(canvas, { button: 0, clientX: 68, clientY: 42, pointerId: 1 });
    fireEvent.pointerMove(canvas, { clientX: 80, clientY: 54, pointerId: 1 });
    fireEvent.pointerUp(canvas, { clientX: 80, clientY: 54, pointerId: 1 });
    expect(screen.getByTestId('maps-area-error')).toBeTruthy();

    // Poprawny prostokąt obejmujący 9 kamer w klastrze (35..65)
    fireEvent.pointerDown(canvas, { button: 0, clientX: 58, clientY: 31, pointerId: 2 });
    fireEvent.pointerMove(canvas, { clientX: 88, clientY: 61, pointerId: 2 });
    fireEvent.pointerUp(canvas, { clientX: 88, clientY: 61, pointerId: 2 });
    tick(1300);

    // Złe hasło na pierwszą kamerę -> ostrzeżenie bez kary
    tapEl(screen.getByTestId('vendor-tile-v_bird'));
    fireEvent.click(screen.getByTestId('camera-card-cam_1'));
    expect(screen.getByTestId('maps-password-warning')).toBeTruthy();

    // Właściwe hasła na 9 kamer (DARAGSON x3, DAHIL x2, HOVIS x2, BESTVISION, NOVA)
    const vendorByName = new Map(mapsConfig.vendorPasswords.map((v) => [v.vendor, v.id]));
    for (const cam of mapsConfig.cameras) {
      tapEl(screen.getByTestId(`vendor-tile-${vendorByName.get(cam.vendor)!}`));
      fireEvent.click(screen.getByTestId(`camera-card-${cam.id}`));
    }

    // 3 kamery mają komunikat o zmienionym haśle
    expect(screen.getAllByText(mapsConfig.texts.changedPassword)).toHaveLength(3);

    tick(500);
    expect(onComplete).toHaveBeenCalledTimes(1);

    // Po odblokowaniu maps_send pokazują się przyciski WYŚLIJ NA CZAT
    act(() => {
      st().unlockIcon(STAGE.mapsSend);
    });
    // Zła kamera (cam_2) -> komunikat BYTE_MASTER PROSIŁ O INNE KAMERY
    fireEvent.click(screen.getByTestId('send-cam-cam_2'));
    expect(screen.getByTestId('maps-wrong-camera')).toBeTruthy();

    // 3 właściwe kamery
    fireEvent.click(screen.getByTestId('send-cam-cam_1'));
    fireEvent.click(screen.getByTestId('send-cam-cam_5'));
    fireEvent.click(screen.getByTestId('send-cam-cam_8'));
    // Wynik czeka na DALEJ — bez automatycznego zamknięcia
    tick(3000);
    expect(onComplete).toHaveBeenCalledTimes(1);
    expect(screen.getByText(mapsConfig.texts.completedTitle)).toBeTruthy();
    fireEvent.click(within(screen.getByTestId('maps-send-done')).getByText(mapsConfig.texts.nextLabel));
    expect(onComplete).toHaveBeenCalledTimes(2);
  });

  it('//MAPY wariant Tarnogaj: po D1 = tarnogaj pokazuje brak kamer, zalicza maps_tarnogaj i resetuje po tor_rebuy', () => {
    act(() => {
      st().reportDecision({
        num: 1,
        question: 'Q1',
        answer: 'LISTA KAMER TARNOGAJ',
        optionId: OPTION.tarnogaj,
        tier: 'suboptimal',
        feedback: ''
      });
    });

    render(
      <MapsApp
        config={mapsConfig}
        onDecision={vi.fn()}
        onComplete={vi.fn()}
        stage={{ id: STAGE.mapsCameras, ready: true, completed: false }}
      />
    );
    fireEvent.click(screen.getByText(mapsConfig.texts.loadButton));
    tick(1200);
    expect(screen.getByTestId('tarnogaj-warning')).toBeTruthy();
    expect(st().completedStages).toContain(STAGE.mapsTarnogaj);

    // Po zaliczeniu tor_rebuy mapa wraca do przycisku WCZYTAJ LOKALIZACJE KAMER
    act(() => {
      st().completeStage(STAGE.torRebuy);
    });
    expect(screen.getByText(mapsConfig.texts.loadButton)).toBeTruthy();
  });

  it('//BAZA_WIRUSÓW: MALWARE = critical; NIESTANDARDOWY -> 5 bloków -> hasło -> onComplete', () => {
    const onDecision = vi.fn();
    const onComplete = vi.fn();
    const { rerender } = render(
      <ScriptBuilderApp
        config={scriptBuilderConfig}
        onDecision={onDecision}
        onComplete={onComplete}
        stage={{ id: STAGE.virusScript, ready: true, completed: false }}
      />
    );

    // MALWARE -> critical
    fireEvent.click(screen.getByText('MALWARE'));
    fireEvent.click(screen.getByText('DALEJ'));
    expect(onDecision).toHaveBeenCalledWith(expect.objectContaining({ num: 2, tier: 'critical' }));

    // Świeży render -> NIESTANDARDOWY
    cleanup();
    const onDecision2 = vi.fn();
    const onComplete2 = vi.fn();
    render(
      <SideMonitorProvider>
        <ActiveAppProvider value={true}>
          <ScriptBuilderApp
            config={scriptBuilderConfig}
            onDecision={onDecision2}
            onComplete={onComplete2}
            stage={{ id: STAGE.virusScript, ready: true, completed: false }}
          />
        </ActiveAppProvider>
        <SideMonitorSlot />
      </SideMonitorProvider>
    );

    fireEvent.click(screen.getByText('NIESTANDARDOWY'));
    fireEvent.click(screen.getByText('DALEJ'));
    expect(onDecision2).toHaveBeenCalledWith(expect.objectContaining({ num: 2, tier: 'ideal' }));

    // Dodaj 5 części skryptu kliknięciem (onTap)
    scriptBuilderConfig.assembler.blocks.forEach((b, idx) => {
      const el = screen.getByTestId(`code-block-${b.id}`);
      fireEvent.pointerDown(el, { button: 0, clientX: 10, clientY: 10, pointerId: idx + 1 });
      fireEvent.pointerUp(window, { clientX: 10, clientY: 10, pointerId: idx + 1 });
    });

    expect(screen.getByText(/PUBLIC CLASS DESTROYER/)).toBeTruthy();
    fireEvent.click(screen.getByText(scriptBuilderConfig.assembler.actionLabel));
    finishLoader();

    // Hasło widoczne w polu — gracz je poznaje
    const input = screen.getByLabelText(scriptBuilderConfig.passwordStep.label) as HTMLInputElement;
    expect(input.type).toBe('text');
    expect(input.value).toBe(scriptBuilderConfig.passwordStep.value);
    fireEvent.click(screen.getByText(scriptBuilderConfig.passwordStep.confirmLabel));
    finishLoader();

    expect(screen.getByText(scriptBuilderConfig.done.message)).toBeTruthy();
    fireEvent.click(screen.getByText(scriptBuilderConfig.done.nextLabel));
    expect(onComplete2).toHaveBeenCalledTimes(1);
    void rerender;
  });

  it('//ZAKŁÓCACZ: SUN-03 pokazuje kod 473 849 po położeniu obudowy i woła onComplete', () => {
    const onComplete = vi.fn();
    render(
      <JammerCodeApp
        config={jammerCodeConfig}
        onDecision={vi.fn()}
        onComplete={onComplete}
        stage={{ id: STAGE.jammerCode, ready: true, completed: false }}
      />
    );
    fireEvent.click(screen.getByTestId('sun03-drop-zone'));
    tick(1000);
    expect(screen.getByTestId('sun03-display').textContent).toContain('473 849');
    expect(onComplete).toHaveBeenCalledTimes(1);
    expect(screen.getByText(jammerCodeConfig.tasks.sendCode)).toBeTruthy();

    // Po rozstrzygnięciu D3 na czacie ZADANIE nie każe już wysyłać kodu
    act(() => {
      st().reportDecision({ num: 3, question: 'Q3', answer: 'TAK — 473 849', optionId: 'code_473849', tier: 'ideal', feedback: '' });
    });
    expect(screen.getByText(jammerCodeConfig.tasks.codeSent)).toBeTruthy();
  });

  it('//DRON: CONDOR MIT63: brak DEZAKTYWUJ, Park Południowy -> sterowanie (tylko przy aktywnym oknie) -> zrzut D5 -> onComplete', () => {
    const onDecision = vi.fn();
    const onComplete = vi.fn();
    const { rerender } = render(
      <ActiveAppProvider value={true}>
        <ParkDroneApp
          config={parkDroneConfig}
          onDecision={onDecision}
          onComplete={onComplete}
          stage={{ id: STAGE.droneDrop, ready: true, completed: false }}
        />
      </ActiveAppProvider>
    );

    expect(screen.queryByText(/DEZAKTYWUJ/i)).toBeNull();
    fireEvent.click(screen.getByText('AKTYWUJ'));
    finishLoader();
    fireEvent.click(screen.getByText('PRZYGOTUJ DO WYLOTU'));
    tapEl(screen.getByText(parkDroneConfig.diskTitle));
    finishLoader();

    fireEvent.click(screen.getByText('4 PARK POŁUDNIOWY'));
    fireEvent.click(screen.getByText('ZATWIERDŹ'));
    expect(onDecision).toHaveBeenCalledWith(expect.objectContaining({ num: 4, tier: 'ideal', answer: 'PARK POŁUDNIOWY' }));

    tick(FLIGHT_MS + 200);
    fireEvent.click(screen.getByText('URUCHOM KAMERĘ'));
    finishLoader();

    const beforePos = screen.getByTestId('park-drone-reticle').getAttribute('transform');

    // Przy ukrytej aplikacji klawiatura NIE porusza drona
    rerender(
      <ActiveAppProvider value={false}>
        <ParkDroneApp
          config={parkDroneConfig}
          onDecision={onDecision}
          onComplete={onComplete}
          stage={{ id: STAGE.droneDrop, ready: true, completed: false }}
        />
      </ActiveAppProvider>
    );
    fireEvent.keyDown(window, { key: 'ArrowRight' });
    tick(300);
    fireEvent.keyUp(window, { key: 'ArrowRight' });
    expect(screen.getByTestId('park-drone-reticle').getAttribute('transform')).toBe(beforePos);

    // Przy aktywnej aplikacji strzałki przesuwają drona
    rerender(
      <ActiveAppProvider value={true}>
        <ParkDroneApp
          config={parkDroneConfig}
          onDecision={onDecision}
          onComplete={onComplete}
          stage={{ id: STAGE.droneDrop, ready: true, completed: false }}
        />
      </ActiveAppProvider>
    );
    // Start (140, 490) -> czerwona ławka (575, 227): w prawo ~1.89s, w górę ~1.14s
    fireEvent.keyDown(window, { key: 'd' });
    tick(1890);
    fireEvent.keyUp(window, { key: 'd' });
    fireEvent.keyDown(window, { key: 'w' });
    tick(1140);
    fireEvent.keyUp(window, { key: 'w' });

    const afterPos = screen.getByTestId('park-drone-reticle').getAttribute('transform');
    expect(afterPos).not.toBe(beforePos);

    fireEvent.click(screen.getByText('ZRZUĆ ŁADUNEK'));
    expect(onDecision).toHaveBeenCalledWith(expect.objectContaining({ num: 5, tier: 'ideal' }));
    finishLoader();
    expect(screen.getByTestId('park-drop-result').textContent).toContain(parkDroneConfig.messages.droppedIdeal);

    fireEvent.click(screen.getByText('WYŁĄCZ APLIKACJĘ DRONA'));
    expect(onComplete).toHaveBeenCalledTimes(1);
  });
});
