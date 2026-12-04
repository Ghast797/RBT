// @vitest-environment jsdom
import React from 'react';
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { useMissionStore, __setBridgeDelayForTests } from '../src/engine/store/useMissionStore';
import { PoodleBrowser, type PoodleBrowserConfig } from '../src/engine/blocks/PoodleBrowser';
import { CodeAssembler } from '../src/engine/blocks/CodeAssembler';
import { SideMonitorProvider, SideMonitorSlot, ActiveAppProvider } from '../src/engine/components/SideMonitor';
import { mission8Definition } from '../src/scenarios/mission_08_vinci_pr';
import type { MissionDefinition } from '../src/engine/types/mission';

const st = () => useMissionStore.getState();

function buildTestMission(): MissionDefinition {
  return {
    ...mission8Definition,
    mission: {
      ...mission8Definition.mission,
      id: 'test-m9-engine',
      decisionCount: 1,
      idleHints: false
    },
    intro: {
      ...mission8Definition.intro,
      firstConversation: [
        { from: 'player', id: 'p1', label: 'POTRZEBUJĘ LOKALIZACJI' },
        { from: 'byte_master', text: 'ŚRÓDMIEŚCIE' },
        { from: 'player', id: 'p2', label: 'MAM, SZUKAM' }
      ],
      firstUnlock: {
        unlockIcons: ['app1_unlocked'],
        badges: { app1: 1 },
        highlightTile: 'app1'
      }
    },
    desktopApps: [
      { id: 'chat_shortcut', label: '//CHAT: BYTE_MASTER', color: '#00ff66', icon: 'MessageSquareCode', componentId: 'chat' },
      { id: 'app1', label: '//APP1', color: '#00ff66', icon: 'Map', componentId: 'choice_cards', unlockedOnly: true, requiredUnlockId: 'app1_unlocked' },
      { id: 'app2', label: '//APP2', color: '#00ff66', icon: 'Crosshair', componentId: 'choice_cards', unlockedOnly: true, requiredUnlockId: 'app2_unlocked' }
    ],
    stages: [
      {
        id: 'stage1',
        appId: 'app1',
        decisions: [1],
        completion: {
          closeActiveApp: 'after_bridge',
          conversation: [
            {
              from: 'player_choice',
              decisionNum: 1,
              question: 'WYBIERZ KOD:',
              options: [
                {
                  id: 'ok',
                  label: 'KOD 473 849',
                  reportAnswer: 'TAK — 473 849',
                  tier: 'ideal',
                  feedback: 'Poprawny kod.'
                },
                {
                  id: 'bad',
                  label: 'KOD 418 350',
                  reportAnswer: 'NIE — 418 350',
                  tier: 'suboptimal',
                  feedback: 'Zły kod.',
                  reject: { mentorLine: 'ZŁY SZYFR. WYBIERZ INACZEJ.' }
                }
              ]
            },
            { from: 'byte_master', text: 'KOD PRZYJĘTY.' },
            { from: 'player', id: 'p3', label: 'LECIMY' }
          ],
          unlockIcons: ['app2_unlocked'],
          highlightTile: 'app2'
        }
      }
    ],
    step6: {
      ...mission8Definition.step6,
      choices: [
        {
          num: 1,
          question: 'WYBIERZ KOD:',
          answer: 'TAK — 473 849',
          correct: true,
          details: 'Poprawny kod.'
        }
      ]
    }
  };
}

describe('Silnik: firstConversation, player_choice i closeActiveApp: after_bridge', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    __setBridgeDelayForTests(0);
    st().loadMission(buildTestMission());
  });

  afterEach(() => {
    cleanup();
    vi.useRealTimers();
    __setBridgeDelayForTests(2000);
  });

  it('firstConversation odblokowuje pierwszy kafelek dopiero po ostatniej kwestii gracza', () => {
    act(() => st().finishBiosBoot());
    vi.runAllTimers();
    expect(st().chatAvailableChoices.map((c) => c.id)).toEqual(['p1']);
    expect(st().unlockedIcons).not.toContain('app1_unlocked');

    act(() => st().chooseChatOption('p1'));
    vi.runAllTimers();
    expect(st().chatMessages.some((m) => m.text === 'ŚRÓDMIEŚCIE')).toBe(true);
    expect(st().chatAvailableChoices.map((c) => c.id)).toEqual(['p2']);
    expect(st().unlockedIcons).not.toContain('app1_unlocked');

    act(() => st().chooseChatOption('p2'));
    vi.runAllTimers();
    expect(st().unlockedIcons).toContain('app1_unlocked');
    expect(st().highlightedTileId).toBe('app1');
  });

  it('closeActiveApp: after_bridge trzyma aplikację otwartą w trakcie player_choice (z B2) i zamyka po końcu mostka', () => {
    act(() => st().finishBiosBoot());
    vi.runAllTimers();
    act(() => st().chooseChatOption('p1'));
    vi.runAllTimers();
    act(() => st().chooseChatOption('p2'));
    vi.runAllTimers();

    act(() => st().openApp('app1'));
    expect(st().activeApp).toBe('app1');

    act(() => st().completeStage('stage1'));
    vi.runAllTimers();
    // Aplikacja pozostaje otwarta, w czacie czekają tasowane opcje player_choice
    expect(st().activeApp).toBe('app1');
    expect(st().chatAvailableChoices.map((c) => c.id).sort()).toEqual(['bad', 'ok']);

    // B2: wybór 'bad' odrzucony — zostaje na czacie, opcja znika, kara naliczona
    act(() => st().chooseChatOption('bad'));
    vi.runAllTimers();
    expect(st().activeApp).toBe('app1');
    expect(st().decisionTiers[1]).toBeUndefined();
    expect(st().rejectedAttempts[1]?.[0].optionId).toBe('bad');
    expect(st().chatMessages.some((m) => m.text === 'ZŁY SZYFR. WYBIERZ INACZEJ.')).toBe(true);
    expect(st().chatAvailableChoices.map((c) => c.id)).toEqual(['ok']);
    expect(st().score).toBe(50);

    // Poprawny wybór zamyka decyzję i popycha mostek dalej
    act(() => st().chooseChatOption('ok'));
    vi.runAllTimers();
    expect(st().decisionTiers[1]).toBe('ideal');
    expect(st().decisionChoices[1]?.answer).toBe('TAK — 473 849');
    expect(st().chatMessages.some((m) => m.text === 'KOD PRZYJĘTY.')).toBe(true);
    expect(st().activeApp).toBe('app1');

    // Ostatnia kwestia gracza zamyka app1 i odblokowuje app2
    act(() => st().chooseChatOption('p3'));
    vi.runAllTimers();
    expect(st().activeApp).toBeNull();
    expect(st().unlockedIcons).toContain('app2_unlocked');
    expect(st().highlightedTileId).toBe('app2');
  });
});

describe('Silnik: PoodleBrowser (tryb zakupu i rebuy) oraz CodeAssembler', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    st().loadMission(buildTestMission());
    st().finishBiosBoot();
  });

  afterEach(() => {
    cleanup();
    vi.useRealTimers();
  });

  it('PoodleBrowser w trybie zakupu ocenia raz, a w trybie rebuy pokazuje KUPIONO bez ponownej oceny', () => {
    const cfg: PoodleBrowserConfig = {
      title: '//TOR: PRZEGLĄDARKA',
      subtitle: 'POODLE.COM',
      stageId: 'tor_buy',
      home: {
        brand: 'POODLE.COM',
        prompt: 'POSZUKAM LIST',
        searchLabel: 'SZUKAJ',
        task: 'ZNAJDŹ LISTĘ.'
      },
      query: 'LISTY',
      results: {
        task: 'KUP LISTĘ.',
        brand: 'POODLE.COM',
        heading: 'WYNIKI:',
        buyLabel: 'KUP ZA ₿',
        decision: {
          decisionNum: 1,
          question: 'KTÓRA LISTA?',
          options: [
            { id: 'srodmiescie', label: 'ŚRÓDMIEŚCIE', desc: 'opis 1', tier: 'ideal', feedback: '' },
            { id: 'tarnogaj', label: 'TARNOGAJ', desc: 'opis 2', tier: 'suboptimal', feedback: 'Inna dzielnica.' }
          ]
        }
      },
      purchased: {
        title: 'ZAKUPIONO LISTĘ KAMER',
        task: 'WRÓĆ DO ROZMOWY.',
        nextLabel: 'DALEJ'
      },
      rebuy: {
        stageId: 'tor_rebuy',
        task: 'DOKUP WŁAŚCIWĄ LISTĘ.',
        boughtLabel: 'KUPIONO'
      }
    };

    const onDecision = vi.fn((r) => st().reportDecision(r));
    const onComplete = vi.fn();

    const { rerender } = render(
      <PoodleBrowser config={cfg} onDecision={onDecision} onComplete={onComplete} stage={{ id: 'tor_buy', ready: true, completed: false }} />
    );
    fireEvent.click(screen.getByText('SZUKAJ'));
    for (let i = 0; i < 12; i++) act(() => { vi.advanceTimersByTime(100); });
    for (let i = 0; i < 20; i++) act(() => { vi.advanceTimersByTime(100); });

    const tarnogajCard = screen.getByTestId('tor-offer-tarnogaj');
    fireEvent.click(tarnogajCard.querySelector('button')!);
    expect(onDecision).toHaveBeenCalledTimes(1);
    expect(onDecision).toHaveBeenCalledWith(expect.objectContaining({ optionId: 'tarnogaj', tier: 'suboptimal' }));
    expect(screen.getByText('ZAKUPIONO LISTĘ KAMER')).toBeTruthy();

    fireEvent.click(screen.getByText('DALEJ'));
    expect(onComplete).toHaveBeenCalledTimes(1);

    // Powrót na rebuy: karta tarnogaj ma KUPIONO i jest zablokowana, zakup drugiej nie woła onDecision
    rerender(
      <PoodleBrowser config={cfg} onDecision={onDecision} onComplete={onComplete} stage={{ id: 'tor_rebuy', ready: true, completed: false }} />
    );
    expect(screen.getByText('DOKUP WŁAŚCIWĄ LISTĘ.')).toBeTruthy();
    const tarnogajBtn = screen.getByTestId('tor-offer-tarnogaj').querySelector('button')!;
    expect(tarnogajBtn.disabled).toBe(true);
    expect(tarnogajBtn.textContent).toContain('KUPIONO');

    fireEvent.click(screen.getByTestId('tor-offer-srodmiescie').querySelector('button')!);
    expect(onDecision).toHaveBeenCalledTimes(1);
    fireEvent.click(screen.getByText('DALEJ'));
    expect(onComplete).toHaveBeenCalledTimes(2);
  });

  it('CodeAssembler dodaje bloki kliknięciem i odblokowuje przycisk akcji po komplecie', () => {
    const Harness: React.FC<{ onAction: () => void }> = ({ onAction }) => {
      const [ids, setIds] = React.useState<string[]>([]);
      return (
        <SideMonitorProvider>
          <ActiveAppProvider value={true}>
            <CodeAssembler
              accent="#00ff66"
              panelHeading="BLOKI"
              panelSub="Dodaj bloki"
              zoneLabel="PRZECIĄGNIJ"
              actionLabel="ZAPISZ SKRYPT"
              editorHeading="EDYTOR"
              counterLabel="Dodane:"
              blocks={[
                { id: 'b1', code: 'A();' },
                { id: 'b2', code: 'B();' }
              ]}
              enabledIds={ids}
              onAddBlock={(id) => setIds((p) => (p.includes(id) ? p : [...p, id]))}
              onAction={onAction}
              renderCode={(enabled) => <div data-testid="code-preview">{enabled.join(',')}</div>}
            />
          </ActiveAppProvider>
          <SideMonitorSlot />
        </SideMonitorProvider>
      );
    };

    const onAction = vi.fn();
    render(<Harness onAction={onAction} />);
    const btn = screen.getByText('ZAPISZ SKRYPT').closest('button')!;
    expect(btn.disabled).toBe(true);

    // Klik (pointerDown + pointerUp bez ruchu) przez onTap w usePointerDrag
    const b1 = screen.getByTestId('code-block-b1');
    fireEvent.pointerDown(b1, { button: 0, clientX: 10, clientY: 10, pointerId: 1 });
    fireEvent.pointerUp(window, { clientX: 10, clientY: 10, pointerId: 1 });
    expect(screen.getByTestId('code-preview').textContent).toBe('b1');
    expect(btn.disabled).toBe(true);

    const b2 = screen.getByTestId('code-block-b2');
    fireEvent.pointerDown(b2, { button: 0, clientX: 10, clientY: 10, pointerId: 2 });
    fireEvent.pointerUp(window, { clientX: 10, clientY: 10, pointerId: 2 });
    expect(btn.disabled).toBe(false);

    fireEvent.click(btn);
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
