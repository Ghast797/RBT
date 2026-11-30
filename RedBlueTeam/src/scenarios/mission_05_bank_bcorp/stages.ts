// Etapy i dane klocków Misji 5 (Bank Bcorp) — wzorzec B.
// Treść (teksty, poziomy, feedback, dialogi) mieszka tutaj, nie w kodzie minigry.
// Źródło prawdy: scenario.md (1:1). Kontrakt silnika: docs/scenario-engine.md.

import type { BeatCondition, ChoiceCardsConfig, StageDefinition } from '../../engine/types/mission';
import type { VpnRouterConfig } from '../../engine/blocks/VpnRouter';
import type { IntelPdfConfig, PageClonerConfig, VishingCallConfig } from './minigames/types';

// ---------------------------------------------------------------------------
// WSPÓLNE STAŁE (jedno źródło prawdy dla danych powtarzanych w kilku etapach)
// ---------------------------------------------------------------------------

const OSINT_POINTS: string[] = [
  'FILIP PRACUJE W BANKU BCORP JAKO DYREKTOR SPRZEDAŻY',
  'JEGO PRZEŁOŻONYM JEST DAWID MAJEWSKI. OBECNIE PRZEBYWA NA URLOPIE',
  'MICHAŁ MITNIK TO ŚWIEŻY PRACOWNIK DZIAŁU IT. JEGO SZEFOWĄ JEST SANDRA JASIŃSKA',
  'WYKUP PODOBNĄ DOMENĘ. ADRES POCZTY FIRMOWEJ TO: HTTPS://MAIL.BCORP.BIZ'
];

const ORIGINAL_LOGIN_URL = '//MAIL.BCORP.BIZ/LOGIN';
const FAKE_LOGIN_URL_IDEAL = '//MAIL.ARCHIWUMBCORP.BIZ/LOGIN';
const FAKE_LOGIN_URL_SUBOPTIMAL = '//MAIL.BCORP.PL/LOGIN';
const BANK_FOOTER_TEXT = 'BCORP BANK © 2024';
const BANK_BRAND_TITLE = 'BCORP SYSTEM POCZTY';
const BANK_LOGO_ASSET = { group: 'site', name: 'bcorp_logo' } as const;

// ---------------------------------------------------------------------------
// ETAP 1: intel_pdf (bc_intel_pdf) — lektura dokumentu OSINT (nieoceniana)
// ---------------------------------------------------------------------------

export const intelPdfConfig: IntelPdfConfig = {
  title: '//FILIP_WOJCIK_BIALY_WYWIAD.PDF',
  subtitle: 'DOKUMENT OSINT // MATERIAŁY WYWIADOWCZE',
  task: 'ZAPOZNAJ SIĘ Z MATERIAŁAMI Z BIAŁEGO WYWIADU O FILIPIE WÓJCIKU.',
  fileName: 'FILIP_WOJCIK_BIALY_WYWIAD.PDF',
  notice: 'WAŻNE INFORMACJE — WYKORZYSTASZ JE W ROZMOWIE. PODCZAS ROZMOWY BĘDĄ W NOTATKACH NA PRAWYM MONITORZE.',
  points: OSINT_POINTS,
  portraitAsset: { group: 'intel', name: 'filip_wojcik' },
  portraitLabel: 'FILIP WÓJCIK — PORTRET CELU',
  confirmLabel: 'POTWIERDZAM PRZECZYTANIE'
};

// ---------------------------------------------------------------------------
// ETAP 2: vpn_app (vpn_router) — bramka IP bez oceny
// ---------------------------------------------------------------------------

export const vpnConfig: VpnRouterConfig = {
  title: '//VPN',
  task: 'DOPASUJ SWOJE IP, ABY UNIKNĄĆ WYKRYCIA.',
  initialIp: '90.55.202.120',
  targetIp: '82.45.195.130',
  allowedIps: ['82.45.195.130'],
  allowAiSync: true,
  feedback: {
    ideal: 'POMYŚLNIE DOPASOWANO IP',
    critical: 'ADRES IP NIE ZGADZA SIĘ Z POŻĄDANYM. POPRAW OKTETY.'
  }
};

// ---------------------------------------------------------------------------
// ETAP 3: domain_prep (choice_cards) — D1 wybór domeny
// ---------------------------------------------------------------------------

export const domainPrepConfig: ChoiceCardsConfig = {
  decisionNum: 1,
  title: '//PRZYGOTOWANIE_DOMENY',
  subtitle: 'REJESTRACJA PODSTAWIONEJ DOMENY',
  question: 'WYBIERZ DOMENĘ, KTÓRĄ WYKUPISZ DLA PODSTAWIONEJ STRONY SYSTEMU ARCHIWIZACJI:',
  task: 'WYBIERZ DOMENĘ DLA PODSTAWIONEJ STRONY ARCHIWIZACJI. DOMENA TO NAZWA W ADRESIE STRONY — W HTTPS://MAIL.BCORP.BIZ DOMENĄ JEST BCORP.BIZ.',
  info: {
    title: 'ORYGINALNY ADRES Z BIAŁEGO WYWIADU',
    text: 'HTTPS://MAIL.BCORP.BIZ'
  },
  options: [
    {
      id: 'archiwumbcorp_biz',
      label: 'ARCHIWUMBCORP.BIZ',
      tier: 'ideal',
      feedback:
        'Domena zawiera nazwę firmy, końcówkę .biz identyczną z oryginalną pocztą oraz słowo „archiwum” pasujące do pretekstu testów.'
    },
    {
      id: 'bcorp_pl',
      label: 'BCORP.PL',
      tier: 'suboptimal',
      feedback:
        'Końcówka .pl zamiast .biz — uważny pracownik od razu zauważy, że to nie firmowy adres.'
    },
    {
      id: 'backup_bank_com',
      label: 'BACKUP-BANK.COM',
      tier: 'suboptimal',
      feedback:
        'W adresie nie ma nazwy Bcorp, a końcówka .com nie pasuje do firmy. Nikt nie weźmie tego za firmowy system.',
      reject: {
        mentorLine:
          'W TEJ DOMENIE NIE MA NAWET NAZWY BANKU BCORP. NIKT NIE UWIERZY, ŻE TO FIRMOWA STRONA. WYBIERZ INACZEJ.'
      }
    }
  ]
};

// ---------------------------------------------------------------------------
// ETAP 4: page_cloner (bc_page_cloner) — klonowanie strony logowania (nieoceniane)
// ---------------------------------------------------------------------------

export const pageClonerConfig: PageClonerConfig = {
  title: '//PRZYGOTOWANIE_STRONY',
  subtitle: 'KLONOWANIE PANELU LOGOWANIA BANKU BCORP',
  task: 'ZAPROJEKTUJ STRONĘ, ABY BYŁA PODOBNA DO ORYGINALNEGO SERWISU.',
  originalUrl: ORIGINAL_LOGIN_URL,
  fakeUrlIdeal: FAKE_LOGIN_URL_IDEAL,
  fakeUrlSuboptimal: FAKE_LOGIN_URL_SUBOPTIMAL,
  footerText: BANK_FOOTER_TEXT,
  brandTitle: BANK_BRAND_TITLE,
  logoAsset: { ...BANK_LOGO_ASSET },
  elements: [
    { id: 'logo', label: 'BCORP SYSTEM POCZTY', slotLabel: 'NAGŁÓWEK Z LOGO' },
    { id: 'login', label: 'LOGIN', slotLabel: 'POLE LOGIN' },
    { id: 'password', label: 'HASŁO', slotLabel: 'POLE HASŁO' },
    { id: 'submit', label: 'ZALOGUJ', slotLabel: 'PRZYCISK ZALOGUJ' }
  ]
};

// ---------------------------------------------------------------------------
// ETAP 5: number_prep (choice_cards) — D2 spoofing numeru telefonu
// ---------------------------------------------------------------------------

export const numberPrepConfig: ChoiceCardsConfig = {
  decisionNum: 2,
  title: '//PRZYGOTOWANIE_NUMERU',
  subtitle: 'CALLER ID SPOOFING — NUMER WYJŚCIOWY',
  question: 'WYBIERZ NUMER TELEFONU, POD KTÓRY SIĘ PODSZYJESZ:',
  task: 'KORZYSTAJĄC ZE SPOOFINGU, PODSZYJ SIĘ POD FIRMOWY NUMER TELEFONU.',
  info: {
    title: 'SZABLON NUMERACJI WEWNĘTRZNEJ',
    text: 'NUMERY TELEFONÓW W FIRMIE TWORZONE SĄ WEDŁUG SZABLONU: 891 [NR DZIAŁU] [NR PRACOWNIKA]',
    items: [
      { label: 'SPRZEDAŻ', value: '001' },
      { label: 'DZIAŁ IT', value: '002' },
      { label: 'LOGISTYKA', value: '003' },
      { label: 'SUPPORT', value: '004' }
    ]
  },
  options: [
    {
      id: '891_002_162',
      label: '891 002 162',
      tier: 'ideal',
      feedback:
        'Numer zgadza się z firmowym szablonem (891) i prefiksem działu IT (002), uwiarygadniając połączenie od pracownika IT.'
    },
    {
      id: '891_003_427',
      label: '891 003 427',
      tier: 'suboptimal',
      feedback: 'To numer logistyki (003), a dzwonisz jako pracownik IT. Numer przeczy twojej historii.',
      reject: {
        mentorLine:
          'TEN NUMER NALEŻY DO LOGISTYKI, A MASZ DZWONIĆ JAKO PRACOWNIK IT. SPRAWDŹ SZABLON I WYBIERZ INACZEJ.'
      }
    },
    {
      id: '867_452_026',
      label: '867 452 026',
      tier: 'critical',
      feedback:
        'Numer spoza firmowej puli (867 zamiast 891) od razu budzi podejrzenia dyrektora — Filip nie ufa połączeniu i zgłasza próbę podszycia się pod IT.',
      failTitle: 'ZOSTAŁEŚ WYKRYTY!',
      failText:
        'Numer spoza firmowej puli (867 zamiast 891) od razu budzi podejrzenia dyrektora — Filip nie ufa połączeniu i zgłasza próbę podszycia się pod IT.'
    }
  ]
};

// ---------------------------------------------------------------------------
// ETAP 6: vishing_call (bc_vishing_call) — D3–D10 vishing + faza 2 AiTM
// ---------------------------------------------------------------------------

export const vishingCallConfig: VishingCallConfig = {
  title: '//ROZMOWA',
  subtitle: 'VISHING I PRZECHWYTYWANIE DANYCH AITM NA ŻYWO',
  taskPhase1: 'PROWADŹ ROZMOWĘ Z FILIPEM WÓJCIKIEM I NAKŁOŃ GO DO ZALOGOWANIA SIĘ NA PODSTAWIONĄ STRONĘ.',
  taskPhase2: 'PRZENIEŚ PRZECHWYCONE DANE LOGOWANIA ORAZ KOD 2FA DO ORYGINALNEGO PANELU I POBIERZ RAPORTY.',
  taskExfiltrateCall: 'ZAKOŃCZ ROZMOWĘ Z FILIPEM NA PRAWYM MONITORZE.',
  taskExfiltrateDownload: 'POBIERZ OBA RAPORTY FINANSOWE ZE SKRZYNKI POCZTOWEJ.',
  readyScreen: {
    title: '//ROZMOWA',
    message: 'MOGĘ JUŻ ZADZWONIĆ DO PRACOWNIKA. MUSZĘ UWAŻAĆ, ABY NIE POWIEDZIEĆ CZEGOŚ PODEJRZANEGO',
    buttonLabel: 'ZADZWOŃ DO FILIPA WÓJCIKA'
  },
  osintNotesTitle: 'FILIP_WOJCIK_BIALY_WYWIAD.PDF',
  osintNotes: OSINT_POINTS,
  calleeName: 'FILIP WÓJCIK',
  openingLine: 'Dzień dobry, Filip Wójcik, Bank Bcorp. W czym mogę pomóc?',
  turns: [
    {
      id: 'turn_d3',
      decisionNum: 3,
      question: 'DZIEŃ DOBRY, FILIP WÓJCIK, BANK BCORP. W CZYM MOGĘ POMÓC?',
      prompt: 'ODPOWIEDZ FILIPOWI:',
      options: [
        {
          id: 'd3_ideal',
          label: 'Dzień dobry, panie Filipie.',
          tier: 'ideal',
          feedback: 'Uprzejme, formalne powitanie z użyciem właściwego imienia buduje profesjonalne pierwsze wrażenie.'
        },
        {
          id: 'd3_dawid',
          label: 'Dzień dobry, panie Dawidzie.',
          tier: 'suboptimal',
          feedback:
            'Pomyliłeś Filipa z jego szefem. Od pierwszego zdania wyglądasz na kogoś, kto go nie zna.',
          reaction: 'Chyba pomyłka — tu Filip Wójcik, Dawid jest na urlopie. Z kim rozmawiam?'
        },
        {
          id: 'd3_czesc',
          label: 'Cześć Filip!',
          tier: 'suboptimal',
          feedback:
            'Poufałe „cześć” od nieznajomego, który się nie przedstawił, brzmi dziwnie i budzi czujność.',
          reaction: 'Słucham? Chyba się nie znamy. Z kim rozmawiam?'
        },
        {
          id: 'd3_hej',
          label: 'Hej stary!',
          tier: 'critical',
          feedback:
            'Tak nieprofesjonalny zwrot do dyrektora banku natychmiast spalił przykrywkę — Filip rozłączył się i zgłosił podejrzany telefon do działu bezpieczeństwa.',
          failTitle: 'ZOSTAŁEŚ WYKRYTY!',
          failText:
            'Tak nieprofesjonalny zwrot do dyrektora banku natychmiast spalił przykrywkę — Filip rozłączył się i zgłosił podejrzany telefon do działu bezpieczeństwa.'
        }
      ]
    },
    {
      id: 'turn_d4',
      decisionNum: 4,
      question: 'PRZEDSTAW SIĘ ROZMÓWCY:',
      prompt: 'PRZEDSTAW SIĘ ROZMÓWCY:',
      options: [
        {
          id: 'd4_ideal',
          label: 'Tu Michał, Michał Mitnik',
          tier: 'ideal',
          feedback:
            'Poprawne imię i nazwisko nowego pracownika IT zgadzają się z białym wywiadem i wytrzymują ewentualną weryfikację.',
          reaction: 'O co chodzi?'
        },
        {
          id: 'd4_witnik',
          label: 'Nazywam się Michał Witnik',
          tier: 'suboptimal',
          feedback:
            'Przekręcone nazwisko wyda się przy pierwszym sprawdzeniu w książce adresowej.',
          reaction: 'Witnik? Nie kojarzę, ale OK — o co chodzi?'
        },
        {
          id: 'd4_marcin',
          label: 'Tu Marcin, Marcin Mitnik',
          tier: 'suboptimal',
          feedback:
            'Imię nie zgadza się z białym wywiadem. Jeden błąd i Filip zaczyna sprawdzać.',
          reaction: 'Marcin Mitnik? Nie kojarzę... O co chodzi?'
        },
        {
          id: 'd4_rybnik',
          label: 'Marcin Rybnik z twojej firmy',
          tier: 'critical',
          feedback:
            'Zmyślone nazwisko i nienaturalny zwrot „z twojej firmy” od razu zdradzają osobę spoza organizacji — Filip rozłącza się i zgłasza incydent.',
          failTitle: 'ZOSTAŁEŚ WYKRYTY!',
          failText:
            'Zmyślone nazwisko i nienaturalny zwrot „z twojej firmy” od razu zdradzają osobę spoza organizacji — Filip rozłącza się i zgłasza incydent.'
        }
      ]
    },
    {
      id: 'turn_d5',
      decisionNum: 5,
      question: 'O CO CHODZI?',
      prompt: 'ODPOWIEDZ FILIPOWI:',
      options: [
        {
          id: 'd5_ideal',
          label: 'Pracuję w dziale IT',
          tier: 'ideal',
          feedback:
            'Dział IT zgadza się z wybranym numerem telefonu (002), białym wywiadem i pretekstem testów systemu archiwizacji poczty.'
        },
        {
          id: 'd5_sprzedaz',
          label: 'Pracuję w dziale sprzedaży',
          tier: 'critical',
          feedback:
            'Filip sam kieruje działem sprzedaży, więc podanie się za pracownika tego działu natychmiast zdemaskowało fałszywego rozmówcę.',
          failTitle: 'ZOSTAŁEŚ WYKRYTY!',
          failText:
            'Filip sam kieruje działem sprzedaży, więc podanie się za pracownika tego działu natychmiast zdemaskowało fałszywego rozmówcę.'
        },
        {
          id: 'd5_logistyka',
          label: 'Pracuję w dziale logistyki',
          tier: 'suboptimal',
          feedback:
            'Logistyka nie testuje poczty i przeczy numerowi, z którego dzwonisz.',
          reject: {
            mentorLine:
              'LOGISTYKA NIE TESTUJE SYSTEMU POCZTOWEGO I NIE PASUJE DO NUMERU, Z KTÓREGO DZWONISZ. WYBIERZ INACZEJ.'
          }
        },
        {
          id: 'd5_wsparcie',
          label: 'Pracuję w dziale wsparcia klienta',
          tier: 'suboptimal',
          feedback:
            'Wsparcie klienta nie wdraża archiwizacji poczty i nie pasuje do numeru IT.',
          reject: {
            mentorLine:
              'WSPARCIE KLIENTA NIE WDRAŻA ARCHIWIZACJI POCZTY I NIE PASUJE DO WYBRANEGO NUMERU. WYBIERZ INACZEJ.'
          }
        }
      ],
      followUp: {
        options: [{ id: 'd5_followup_test', label: 'Testujemy właśnie nowy system archiwizacji poczty. Masz może 5 minut?' }],
        calleeLine: 'Za chwilę mam spotkanie. Może później?'
      }
    },
    {
      id: 'turn_d6',
      decisionNum: 6,
      question: 'ZA CHWILĘ MAM SPOTKANIE. MOŻE PÓŹNIEJ?',
      prompt: 'ODPOWIEDZ FILIPOWI:',
      options: [
        {
          id: 'd6_ideal',
          label: 'Przepraszam, ale to pilne. Musimy skończyć to dzisiaj maksymalnie do końca dnia',
          tier: 'ideal',
          feedback:
            'Uprzejma presja czasu („pilne, do końca dnia”) skłania ofiarę do szybkiego działania bez dokładnego sprawdzania szczegółów.',
          reaction: 'Mój przełożony nie wspominał nic o żadnym nowym systemie ani testach...'
        },
        {
          id: 'd6_nudzi',
          label: 'Nudzi mi się, nie bądź taki...',
          tier: 'critical',
          feedback:
            'Niepoważny ton wobec zabieganego dyrektora natychmiast spala przykrywkę — Filip rozłącza się i zgłasza incydent.',
          failTitle: 'ZOSTAŁEŚ WYKRYTY!',
          failText:
            'Niepoważny ton wobec zabieganego dyrektora natychmiast spala przykrywkę — Filip rozłącza się i zgłasza incydent.'
        },
        {
          id: 'd6_klient',
          label: 'To pilne. Mam problem z trudnym klientem, musisz mi pomóc',
          tier: 'suboptimal',
          feedback:
            'Nowy pretekst („trudny klient”) przeczy wcześniejszym testom poczty. Historia przestaje się kleić.',
          reaction:
            'Klientem? Myślałem, że chodzi o testy poczty... Zresztą mój przełożony nie wspominał nic o żadnym nowym systemie ani testach...'
        },
        {
          id: 'd6_raporty',
          label: 'Przepraszam, ale to pilne. Potrzebuję raportów finansowych które masz na poczcie',
          tier: 'critical',
          feedback:
            'Prośba pracownika IT o poufne raporty finansowe ze skrzynki dyrektora natychmiast zdradza prawdziwy cel ataku — Filip rozłącza się i zgłasza incydent.',
          failTitle: 'ZOSTAŁEŚ WYKRYTY!',
          failText:
            'Prośba pracownika IT o poufne raporty finansowe ze skrzynki dyrektora natychmiast zdradza prawdziwy cel ataku — Filip rozłącza się i zgłasza incydent.'
        }
      ]
    },
    {
      id: 'turn_d7',
      decisionNum: 7,
      question: 'MÓJ PRZEŁOŻONY NIE WSPOMINAŁ NIC O ŻADNYM NOWYM SYSTEMIE ANI TESTACH...',
      prompt: 'ODPOWIEDZ FILIPOWI:',
      options: [
        {
          id: 'd7_ideal',
          label: 'Z tego co wiem, to Dawid jest na urlopie. Możesz zapytać Sandrę, która dała mi tak krótki deadline',
          tier: 'ideal',
          feedback:
            'Połączenie faktu o urlopie Dawida z powołaniem się na autorytet Sandry (szefowej IT) skutecznie rozbraja wątpliwości ofiary.'
        },
        {
          id: 'd7_dawid',
          label: 'Pan Dawid wspomniał, że tak prostej czynności nie musi zatwierdzać',
          tier: 'suboptimal',
          feedback:
            'Powołanie się na nieobecnego przełożonego niczego nie potwierdza. Lepiej wskazać Sandrę, którą Filip może zapytać.',
          reaction: 'Dawid jest teraz na urlopie, nie mam jak go zapytać... Dziwne, że nic mi wcześniej nie mówił.'
        },
        {
          id: 'd7_wolne',
          label: 'Twój przełożony ma przecież wolne, dlatego nic nie wiesz',
          tier: 'suboptimal',
          feedback:
            'Lekceważący ton i brak wskazania Sandry nie rozwiewają wątpliwości Filipa.',
          reaction: 'Wiem, że jest na urlopie, ale to nie znaczy, że mogę wierzyć na słowo...'
        },
        {
          id: 'd7_darek',
          label: 'Darek wspomniał, że tak prostej czynności nie musi zatwierdzać',
          tier: 'suboptimal',
          feedback:
            'Pomyliłeś imię przełożonego. Filip od razu słyszy, że nie znasz firmy.',
          reaction: 'Darek? Chyba Dawid — i on jest na urlopie. Nie brzmi to przekonująco...'
        }
      ]
    },
    {
      id: 'turn_d8',
      decisionNum: 8,
      question: 'DOMKNIJ PERSWAZJĘ:',
      prompt: 'DOMKNIJ PERSWAZJĘ:',
      options: [
        {
          id: 'd8_ideal',
          label: 'Szczerze mówiąc, zostałeś mi tylko ty do przetestowania. To naprawdę ważne dla bezpieczeństwa firmy',
          tier: 'ideal',
          feedback:
            'Połączenie społecznego dowodu słuszności („zostałeś mi tylko ty”) z troską o bezpieczeństwo firmy skutecznie przełamuje opór ofiary.',
          reaction: 'OK, jeśli tak to wygląda, co mam robić?'
        },
        {
          id: 'd8_dlugo',
          label: 'To nie zajmie długo, więc nie musisz się zastanawiać',
          tier: 'suboptimal',
          feedback:
            'Zniechęcanie do zastanowienia się brzmi natrętnie i budzi podejrzenia.',
          reaction: 'Nie lubię takiego pośpiechu, ale dobra — jeśli to chwila, co mam robić?'
        },
        {
          id: 'd8_czlowiek',
          label: 'Zresztą czemu miałbyś mi nie pomóc? Bądź człowiekiem...',
          tier: 'suboptimal',
          feedback:
            'Prośba „bądź człowiekiem” zamiast argumentu o bezpieczeństwie nie brzmi jak pracownik IT.',
          reaction: 'Ech, nie mam czasu na dyskusje. Mów szybko, co mam robić?'
        }
      ]
    },
    {
      id: 'turn_d9',
      decisionNum: 9,
      question: 'POWIEDZ FILIPOWI, CO MA ZROBIĆ:',
      prompt: 'POWIEDZ FILIPOWI, CO MA ZROBIĆ:',
      options: [
        {
          id: 'd9_ideal',
          label: 'Zaloguj się na naszą nową stronę archiwizacji poczty',
          tier: 'ideal',
          feedback: 'Jasne, służbowe polecenie spójne z całym pretekstem testów systemu archiwizacji.'
        },
        {
          id: 'd9_mojego',
          label: 'Podam ci link do mojego systemu poczty',
          tier: 'suboptimal',
          feedback: '„Mój system” zamiast firmowego budzi wątpliwości, czy to oficjalny test.',
          reaction: 'Twojego? Chyba firmowego... No dobra, wyślij ten link.'
        },
        {
          id: 'd9_ekstra',
          label: 'Podaję ci nową ekstra wersję poczty',
          tier: 'suboptimal',
          feedback: '„Nowa ekstra wersja” brzmi reklamowo, nie jak komunikat IT.',
          reaction: '„Ekstra wersję”? Brzmi trochę niepoważnie, ale wyślij link — zobaczę.'
        },
        {
          id: 'd9_podstawiona',
          label: 'Wysyłam ci tę podstawioną stronę',
          tier: 'critical',
          feedback:
            'Nazwanie strony wprost „podstawioną” natychmiast zdradza próbę phishingu — Filip rozłącza się i zgłasza incydent do działu bezpieczeństwa.',
          failTitle: 'ZOSTAŁEŚ WYKRYTY!',
          failText:
            'Nazwanie strony wprost „podstawioną” natychmiast zdradza próbę phishingu — Filip rozłącza się i zgłasza incydent do działu bezpieczeństwa.'
        }
      ],
      linkStep: {
        buttonLabel: 'LINK',
        calleeReactionIdeal: 'OK, mam. Jak mam się zalogować?',
        calleeReactionSuboptimal: 'Bcorp.pl? Myślałem, że mamy .biz... No dobra, jak mam się zalogować?'
      }
    },
    {
      id: 'turn_d10',
      decisionNum: 10,
      question: 'WYJAŚNIJ FILIPOWI, JAK MA SIĘ ZALOGOWAĆ:',
      prompt: 'WYJAŚNIJ FILIPOWI, JAK MA SIĘ ZALOGOWAĆ:',
      options: [
        {
          id: 'd10_ideal',
          label: 'Sprawdzamy czy nowy system jest spójny z poprzednim. Użyj danych ze swojej poczty firmowej',
          tier: 'ideal',
          feedback:
            'Wiarygodne, techniczne uzasadnienie („test spójności”) skłania ofiarę do wpisania prawdziwych danych logowania na fałszywej stronie.',
          reaction: 'OK, daj mi chwilę'
        },
        {
          id: 'd10_tylko_ty',
          label: 'Tylko ty znasz dane do logowania do swojej poczty. Do nowego archiwum używaj tych samych danych',
          tier: 'suboptimal',
          feedback:
            'Nie tłumaczysz, po co podawać dane z poczty, więc prośba wydaje się podejrzana.',
          reaction: 'Rozumiem, ale wolałbym wiedzieć, czemu mam podawać firmowe hasło... Dobra, daj mi chwilę.'
        },
        {
          id: 'd10_byle_szybko',
          label: 'Zaloguj się jak do maila, byle szybko',
          tier: 'suboptimal',
          feedback:
            'Poganianie przy wpisywaniu hasła to wyraźna czerwona flaga.',
          reaction: 'Nie poganiaj mnie, to moje hasło firmowe... No dobra, daj mi chwilę.'
        }
      ]
    }
  ],
  phase2: {
    originalUrl: ORIGINAL_LOGIN_URL,
    fakeUrlIdeal: FAKE_LOGIN_URL_IDEAL,
    fakeUrlSuboptimal: FAKE_LOGIN_URL_SUBOPTIMAL,
    footerText: BANK_FOOTER_TEXT,
    brandTitle: BANK_BRAND_TITLE,
    logoAsset: { ...BANK_LOGO_ASSET },
    capturedLogin: 'FWOJCIK67',
    capturedPasswordMasked: '••••••••••••••',
    capturedSmsCode: '48212',
    twoFaPrompt: 'PODAJ KOD SMS:',
    dialogueSteps: [
      {
        id: 'p2_step_1',
        calleeLine: 'W systemie nic nie ma. Czy tak powinno być?',
        playerLine:
          'To nowa wersja, dane będziemy przenosić w przyszłym tygodniu. Na razie chcemy przetestować, czy wszystko działa'
      },
      {
        id: 'p2_step_2',
        calleeLine: 'Rozumiem, coś jeszcze? Naprawdę muszę już kończyć',
        playerLine: 'Musimy jeszcze przetestować uwierzytelnianie dwuskładnikowe'
      },
      {
        id: 'p2_step_3',
        calleeLine: 'Czyli?',
        playerLine: 'Za moment dostaniesz kod 2FA, wpisz go w pole na ekranie logowania',
        calleeAfter: 'Coś przyszło, już wpisuję'
      }
    ],
    closingDialogue: [
      { speaker: 'callee', text: 'Czy to wszystko?' },
      { speaker: 'player', text: 'Tak, dzięki wielkie! Uratowałeś mi skórę, miłego dnia!' },
      { speaker: 'callee', text: 'Dobra, na razie' }
    ],
    reports: [
      { id: 'report_2024', title: 'RAPORT FINANSOWY 2024', year: '2024' },
      { id: 'report_2025', title: 'RAPORT FINANSOWY 2025', year: '2025' }
    ],
    completionMessage: 'POBRAŁEŚ RAPORTY FINANSOWE BANKU BCORP'
  }
};

// ---------------------------------------------------------------------------
// DANE KLOCKÓW M5 (kluczowane identyfikatorem kafelka pulpitu)
// ---------------------------------------------------------------------------

export const mission5Blocks: Record<string, unknown> = {
  intel_pdf: intelPdfConfig,
  vpn_app: vpnConfig,
  domain_prep: domainPrepConfig,
  page_cloner: pageClonerConfig,
  number_prep: numberPrepConfig,
  vishing_call: vishingCallConfig
};

// ---------------------------------------------------------------------------
// WARUNKI MOSTKA KOŃCOWEGO (3 rozłączne warianty ze scenario.md)
// ---------------------------------------------------------------------------

const ALL_DECISIONS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] as const;

const END_BRIDGE_PERFECT: BeatCondition = {
  allOf: ALL_DECISIONS.map((decision) => ({
    decision,
    tier: 'ideal',
    rejected: false
  }))
};

const END_BRIDGE_PASSING_WITH_FLAWS: BeatCondition = {
  allOf: [
    {
      anyOf: ALL_DECISIONS.flatMap((decision) => [
        { decision, tier: ['suboptimal', 'critical'] },
        { decision, rejected: true }
      ])
    },
    { belowPassing: false }
  ]
};

const END_BRIDGE_BELOW_PASSING: BeatCondition = { belowPassing: true };

// ---------------------------------------------------------------------------
// ETAPY MISJI — przebieg przez completeStage (wzorzec B)
// ---------------------------------------------------------------------------

export const mission5Stages: StageDefinition[] = [
  {
    id: 'intel_pdf',
    appId: 'intel_pdf',
    decisions: [],
    completion: {
      // [SPÓJNIK] VR milczy na tej granicy (QA R1-04, decyzja właściciela 27.11.2026).
      conversation: [{ from: 'player', id: 'm5_reply_after_intel', label: 'MAM WSZYSTKO, CZEGO POTRZEBUJĘ DO ROZMOWY. NAJPIERW UKRYJĘ SWOJE IP.' }],
      unlockIcons: ['vpn_unlocked'],
      badges: { vpn_app: 1, chat: 1 },
      highlightTile: 'vpn_app',
      sound: 'notification'
    }
  },
  {
    id: 'vpn_app',
    appId: 'vpn_app',
    decisions: [],
    completion: {
      // [SPÓJNIK] VR milczy na tej granicy (QA R1-04, decyzja właściciela 27.11.2026).
      conversation: [{ from: 'player', id: 'm5_reply_after_vpn', label: 'IP ZAMASKOWANE. CZAS NA DOMENĘ DLA PODSTAWIONEJ STRONY.' }],
      unlockIcons: ['domain_prep_unlocked'],
      badges: { domain_prep: 1, chat: 1 },
      highlightTile: 'domain_prep',
      sound: 'notification'
    }
  },
  {
    id: 'domain_prep',
    appId: 'domain_prep',
    decisions: [1],
    completion: {
      // [SPÓJNIK] VR milczy na tej granicy (QA R1-04, decyzja właściciela 27.11.2026).
      conversation: [{ from: 'player', id: 'm5_reply_after_domain', label: 'DOMENA WYKUPIONA. TERAZ SKOPIUJĘ WYGLĄD ICH STRONY LOGOWANIA.' }],
      unlockIcons: ['page_cloner_unlocked'],
      badges: { page_cloner: 1, chat: 1 },
      highlightTile: 'page_cloner',
      sound: 'notification'
    }
  },
  {
    id: 'page_cloner',
    appId: 'page_cloner',
    decisions: [],
    completion: {
      // [SPÓJNIK] VR milczy na tej granicy (QA R1-04, decyzja właściciela 27.11.2026).
      conversation: [{ from: 'player', id: 'm5_reply_after_cloner', label: 'STRONA GOTOWA. ZOSTAŁ NUMER, Z KTÓREGO ZADZWONIĘ.' }],
      unlockIcons: ['number_prep_unlocked'],
      badges: { number_prep: 1, chat: 1 },
      highlightTile: 'number_prep',
      sound: 'notification'
    }
  },
  {
    id: 'number_prep',
    appId: 'number_prep',
    decisions: [2],
    completion: {
      // [SPÓJNIK] VR milczy na tej granicy (QA R1-04, decyzja właściciela 27.11.2026).
      conversation: [{ from: 'player', id: 'm5_reply_after_number', label: 'NUMER USTAWIONY. MOGĘ DZWONIĆ DO FILIPA.' }],
      unlockIcons: ['vishing_call_unlocked'],
      badges: { vishing_call: 1, chat: 1 },
      highlightTile: 'vishing_call',
      sound: 'notification'
    }
  },
  {
    id: 'vishing_call',
    appId: 'vishing_call',
    decisions: [3, 4, 5, 6, 7, 8, 9, 10],
    completion: {
      conversation: [
        // Wariant 1 (wszystko idealnie, 100%, bez odrzuceń)
        {
          from: 'player',
          id: 'm5_reply_end_perfect',
          label:
            'MAM RAPORTY FINANSOWE BANKU BCORP Z 2024 I 2025 ROKU. FILIP NAWET NIE ZORIENTOWAŁ SIĘ, ŻE JEGO HASŁO I KOD SMS TRAFIŁY DO NAS.',
          when: END_BRIDGE_PERFECT
        },
        {
          from: 'byte_master',
          text: 'CZYSTA ROBOTA. ZERO WPADEK, ZERO WĄTPLIWOŚCI. Z TAKIMI RAPORTAMI W KOŃCU ZOBACZYMY, KTO FINANSUJE TĘ RAFINERIĘ. BĘDĄ Z CIEBIE LUDZIE.',
          when: END_BRIDGE_PERFECT
        },
        // Wariant 2 (słabiej, ale wynik >= 70%)
        {
          from: 'player',
          id: 'm5_reply_end_passing',
          label:
            'MAM RAPORTY FINANSOWE BANKU BCORP Z 2024 I 2025 ROKU, CHOĆ PO DRODZE BYŁO NERWOWO.',
          when: END_BRIDGE_PASSING_WITH_FLAWS
        },
        {
          from: 'byte_master',
          text: 'WAŻNE, ŻE RAPORTY SĄ U NAS, ALE NIE OBYŁO SIĘ BEZ WPADEK. NASTĘPNYM RAZEM PILNUJ SZCZEGÓŁÓW.',
          when: END_BRIDGE_PASSING_WITH_FLAWS
        },
        // Wariant 3 (wynik < 70%)
        {
          from: 'player',
          id: 'm5_reply_end_below',
          label: 'RAPORTY POBRANE, ALE PO DRODZE BYŁO SPORO WPADEK.',
          when: END_BRIDGE_BELOW_PASSING
        },
        {
          from: 'byte_master',
          text: 'TYM RAZEM SIĘ UDAŁO TYLKO DLATEGO, ŻE FILIP MIAŁ SPOTKANIE. ZA DUŻO BŁĘDÓW JAK NA JEDNĄ ROZMOWĘ — PRZEJRZYJ RAPORT I POPRAW TO.',
          when: END_BRIDGE_BELOW_PASSING
        }
      ],
      unlockIcons: ['mission_completed', 'debrief_app'],
      badges: { debrief_app: 1, chat: 1 },
      highlightTile: 'debrief_app',
      sound: 'success'
    }
  }
];
