export type Paragraph = string

export type FaqItem = {
  question: string
  answer: string[]
}

/** Free-form composition: each line is placed by hand inside the cloud, as in the design. */
export type SignalItem = {
  text: string
  style: 'caps' | 'hand' | 'bold' | 'plain'
  x: string
  y: string
  width: string
}

export type Step = {
  number: string
  text: string
}

export const images = {
  hero: '/images/hero-portrait.png',
  portraitChair: '/images/portrait-chair.jpg',
  portraitRoom: '/images/portrait-room.jpg',
  portraitBw: '/images/portrait-bw.jpg',
  portraitBlue: '/images/portrait-main.jpg',
  dandelion: '/images/dandelion.jpg',
  handShadow: '/images/hand-shadow.jpg',
  pampasSand: '/images/pampas-sand.jpg',
  ebookTablet: '/images/ebook-tablet.png',
} as const

export const newsletterCopy = {
  title: 'Bądź bliżej tego, co w relacjach ważne.',
  lede: 'Piszę o relacjach, bliskości, seksualności i emocjach. O tym, co wraca w gabinecie najczęściej i o tym, czego nie widać, póki nikt nie zapyta.',
  giftLabel: 'Po zapisie otrzymasz prezent:',
  gift: [
    'Słownik języka emocji i potrzeb w związku',
    '„Bo ty mnie nigdy nie słuchasz!”',
    '10 „klasyków”, które padają w kłótni i o czym mówią tak naprawdę',
  ],
  emailLabel: 'E-mail',
  submit: 'Zapisuję się',
  consent:
    'Chcę otrzymywać od Matyldy Porębskiej wiadomości mailowe z treściami edukacyjnymi i informacyjnymi. Wiem, że mogę wypisać się z newslettera w każdej chwili.',
  image: images.ebookTablet,
  imageAlt: 'Tablet z e-bookiem „Bo ty mnie nigdy nie słuchasz!”',
} as const

export const homeCopy = {
  metaDescription:
    'Matylda Porębska — psychoterapeutka par. Terapia i warsztaty dla par, autorskie gry relacyjne, teksty o bliskości i emocjach.',
  hero: {
    title: 'Wierzę, że dla ludzi wciąż najważniejsze są relacje.',
    lede: 'Jestem certyfikowaną psychoterapeutką, tworzę gry relacyjne i piszę o związkach dla Newsweek Psychologia. Pracuję z parami i wspieram młodych terapeutów w Laboratorium Psychoedukacji w Warszawie.',
    cta: { href: '/o-mnie/', label: 'Zobacz, czym się zajmuję' },
  },
  games: {
    title: 'Autorskie gry relacyjne',
    lede: 'Jakościowy czas razem brzmi prosto, dopóki nie próbujesz go zaplanować. „Usiądźmy i pogadajmy szczerze” okazuje się trudniejsze niż myślimy. Stworzyłam trzy autorskie gry, które w lekkiej formule zabawy dają bezpieczną przestrzeń do głębszych rozmów i otwartości, która zbliża. Niezależnie czy grasz z partnerem, przyjaciółką czy kimś, kogo dopiero poznajesz.',
    cta: { href: '/gry-relacyjne/', label: 'Zobacz wszystkie gry' },
  },
  why: {
    title: 'Dlaczego powstały te gry?',
    image: images.portraitChair,
    imageAlt: 'Matylda Porębska oparta o krzesło',
    paragraphs: [
      'Od lat pracuję z ludźmi i relacjami. <strong>W gabinecie widzę, jak wiele zmienia rozmowa, w której można poczuć się bezpiecznie i naprawdę spotkać z drugą osobą.</strong> Widzę też, że nie każdy jest w miejscu, w którym potrzebuje terapii, a wiele osób szuka <strong>prostego sposobu, żeby być bliżej.</strong>',
      'Z tego miejsca powstały moje gry relacyjne. Nie jako zamiennik terapii, tylko <strong>jako zaproszenie do rozmowy, zatrzymania się przy sobie i kontaktu, na który w codzienności często trudno znaleźć dobry moment.</strong> Chciałam stworzyć coś, co pomaga otwierać wartościowe rozmowy w naturalny sposób, bez nadęcia i bez poczucia, że trzeba „umieć rozmawiać”.',
      'Każda z tych gier wyrasta z tego samego przekonania: <strong>że bliskość buduje się w małych momentach, a relacja potrzebuje uwagi, ciekawości i czasu.</strong> Dlatego tworzę rzeczy, które mają nie tylko dobrze wyglądać, ale przede wszystkim pomagać ludziom naprawdę być ze sobą.',
    ],
    cta: { href: '/o-mnie/', label: 'Więcej o mnie' },
  },
  practice: {
    title: 'Za tym, co tworzę stoi wieloletnia praktyka',
    credentials: [
      'ponad 17 lat pracy w obszarze pomagania',
      'certyfikowana psychoterapeutka Polskiego Towarzystwa Psychologicznego oraz European Association for Psychotherapy',
      'pracuję z parami w Laboratorium Psychoedukacji w Warszawie',
      'uczę na Studium Psychoterapii w Laboratorium Psychoedukacji',
      'piszę o relacjach dla „Newsweek Psychologia”',
      'tworzę autorskie gry relacyjne',
    ],
  },
  paths: [
    {
      tone: 'sand' as const,
      title: 'Praca z parami',
      paragraphs: [
        'Wiele par doświadcza podobnego momentu: rozmowy prowadzą donikąd, napięcie wraca wokół tych samych tematów. Pod złością czy wycofaniem coraz trudniej zobaczyć to, co naprawdę ważne. W pracy interesuje mnie nie tylko sam konflikt, ale też to, co dzieje się pod jego powierzchnią.',
      ],
      accent: 'Pracuję z parami w terapii i na warsztatach w Laboratorium Psychoedukacji w Warszawie.',
      href: '/praca-z-parami/',
    },
    {
      tone: 'taupe' as const,
      title: 'Dla specjalistów',
      paragraphs: [
        'Między teorią a tym, co dzieje się w gabinecie jest przestrzeń, w której łatwo się zgubić. Pamiętam to szczególnie z początków pracy: wiedziałam, co mówi teoria, ale nie zawsze rozumiałam, jak ją zastosować do konkretnej sytuacji z konkretnym pacjentem.',
      ],
      accent: 'Z tego miejsca tworzę materiały dla terapeutów, które mają być mostem między jednym a drugim.',
      href: '/dla-specjalistow/',
    },
  ],
  writing: {
    title: 'Moje publikacje',
    paragraphs: [
      'Od kilku lat mam swoją stałą rubrykę w Newsweek Psychologia gdzie piszę o tym, co w relacjach wraca najczęściej: o bliskości, emocjach, konfliktach i momentach, kiedy coś między ludźmi zaczyna się gubić. Na stronie zbieram też własne teksty. Trochę notatki, trochę mini-eseje, trochę zatrzymania przy sprawach, o których rzadko rozmawiamy.',
      'Jestem także w trakcie pracy nad książką. To kolejna forma porządkowania tego, co widzę w pracy z ludźmi i relacjami, i szukania języka dla spraw, o których często trudno rozmawiać wprost.',
    ],
    cta: { href: '/publikacje/', label: 'Czytaj wpisy' },
  },
} as const

export const couplesCopy = {
  metaDescription:
    'Terapia par i warsztaty dla par w Laboratorium Psychoedukacji w Warszawie. Jak pracuję, jak wygląda początek pracy i najczęstsze pytania.',
  title: 'Praca z parami',
  intro: {
    title: 'Pod każdym konfliktem jest coś, na czym bardzo nam zależy.',
    paragraphs: [
      'Wiele par trafia do mnie nie dlatego, że dzieje się coś skrajnego. Trafiają dlatego, że są w tym samym domu, a czują się osobno. Rozmowy kończą się zanim się zaczną, a to, co ważne, odkładane jest na później, które nie nadchodzi. Chcą wreszcie powiedzieć co czują i wiedzieć, że druga osoba to usłyszała.',
    ],
    image: images.dandelion,
    imageAlt: 'Nasiona dmuchawca w ciepłym świetle',
    actions: [
      { href: '#terapia', label: 'Terapia dla par' },
      { href: '#warsztaty', label: 'Warsztaty dla par' },
    ],
  },
  signals: {
    title: 'Z czym najczęściej zgłaszają się pary?',
    items: [
      {
        text: 'poczucie bycia obok siebie, ale nie bycia razem jednym zespołem',
        style: 'caps',
        x: '33.7%',
        y: '0px',
        width: '26%',
      },
      { text: 'zdrada albo utrata zaufania', style: 'hand', x: '76.3%', y: '20px', width: '24%' },
      {
        text: 'ta sama kłótnia, która wraca od miesięcy i oboje wiedzą jak się skończy',
        style: 'bold',
        x: '0%',
        y: '38px',
        width: '25%',
      },
      {
        text: 'napięcie kiedy jedno chce <strong>bliskości</strong>, a drugie potrzebuje <strong>przestrzeni</strong>',
        style: 'plain',
        x: '31%',
        y: '86px',
        width: '45%',
      },
      {
        text: 'rozmowy, które urywają się w połowie albo nie zaczynają wcale',
        style: 'hand',
        x: '10.8%',
        y: '148px',
        width: '27%',
      },
      {
        text: 'coś się między nimi zmieniło i żadne z nich nie wie, co i kiedy dokładnie',
        style: 'plain',
        x: '65.3%',
        y: '142px',
        width: '28%',
      },
    ] as readonly SignalItem[],
  },
  understanding: {
    title: 'Jak rozumiem trudności w relacji',
    image: images.handShadow,
    imageAlt: 'Dłoń i jej cień na ścianie w ciepłym świetle',
    paragraphs: [
      'To, co para przynosi do gabinetu, rzadko jest tym, o co naprawdę chodzi. Konflikt jest zwykle wierzchołkiem. Pod złością może kryć się tęsknota, pod wycofaniem lęk przed odrzuceniem, pod chłodem bezradność i potrzeba bycia zauważonym.',
      'Wiele par wpada w ten sam schemat: jedno naciska, drugie się wycofuje, jedno krzyczy, drugie milknie i oboje czują się coraz bardziej niezrozumiani. W mojej pracy interesuje mnie nie tylko to, o co para się kłóci, ale to, co dzieje się między nimi w samym środku napięcia: lęk o więź, poczucie osamotnienia, próba odzyskania kontaktu, która wygląda jak atak.',
    ],
  },
  therapy: {
    id: 'terapia',
    title: 'Terapia par',
    paragraphs: [
      'Terapia par daje przestrzeń do przyglądania się temu, co dzieje się w relacji, kiedy rozmowa staje się trudna, konflikt wraca mimo kolejnych prób rozwiązania, a związek zaczyna być źródłem napięcia albo bólu.',
      'W takiej pracy ważne jest dla mnie rozumienie cyklu, w który para wpada, i tego, co każda z osób próbuje w tym cyklu ochronić. Czasem pod tym, co brzmi jak zarzut, znajduje się tęsknota. Czasem pod milczeniem - lęk przed odrzuceniem, oceną albo poczuciem bycia niewystarczającym.',
      'Terapia par nie polega na ustalaniu, kto ma rację. Bardziej chodzi o stworzenie bezpiecznych warunków, w których można lepiej zobaczyć wzajemne reakcje, ich znaczenie i ich źródła. To jest pierwszy krok do większej jasności, ulgi i odbudowy kontaktu.',
    ],
  },
  process: {
    title: 'Jak wygląda początek pracy',
    lede: 'Proces konsultacyjny zazwyczaj składa się z kilku etapów:',
    steps: [
      { number: '01', text: 'Najpierw poznaję problem, z którym para się zgłasza.' },
      {
        number: '02',
        text: 'Następnie zbieram informacje o funkcjonowaniu relacji, jej historii i ważnych momentach.',
      },
      {
        number: '03',
        text: 'Kolejnym krokiem jest poznanie indywidualnej historii każdej z osób, tak aby lepiej rozumieć, w jaki sposób kształtował się wzorzec relacyjny i co każda ze stron wnosi do wspólnego cyklu.',
      },
      {
        number: '04',
        text: 'Po zebraniu tych informacji umawiam się z parą na sesję informacji zwrotnej. To moment, w którym dzielę się swoim rozumieniem dynamiki relacji oraz tego, jak każda ze stron uczestniczy w cyklu, który razem tworzą. Dokładnie omawiam także, na czym miałaby polegać dalsza praca. Dopiero wtedy podejmujemy wspólną decyzję o rozpoczęciu psychoterapii.',
      },
    ] as readonly Step[],
    note: 'W niektórych sytuacjach rekomenduję terapię indywidualną - jako pierwszy krok albo jako proces równoległy do pracy pary.',
  },
  practical: {
    title: 'Informacje organizacyjne:',
    columns: [
      'Prowadzę również psychoterapię par w języku angielskim.',
      'Sesja terapii par odbywa się raz w tygodniu lub raz na dwa tygodnie i trwa 50 minut.',
      'Cena sesji:\n320 PLN - 50 min | j.pol 🇵🇱\n450 PLN - 50 min | j. ang 🇬🇧',
    ],
    note: 'W celu umówienia konsultacji proszę o skorzystanie z zapisów online na stronie www.lps.pl lub kontakt z recepcją Laboratorium Psychoedukacji: lps@lps.pl.',
  },
  workshops: {
    id: 'warsztaty',
    title: 'Warsztaty dla par',
    lede: 'Prowadzę warsztaty stacjonarne dla par w Laboratorium Psychoedukacji:',
    names: ['„Jak być w związku i nie zwariować”', '„Jak rozmawiać, żeby się dogadać”'],
    paragraphs: [
      'Warsztaty są dla par na różnych etapach relacji. Nie trzeba być w kryzysie, żeby skorzystać. Dla jednych są początkiem przyglądania się związkowi, dla innych ważnym zatrzymaniem się razem.',
      'To, co bywa szczególnie cenne, to obecność innych par. Można zobaczyć, że podobne trudności, napięcia i pytania mają też inni. Często przynosi to ulgę.',
      'Zapisy i najbliższe terminy znajdują się na stronie Laboratorium Psychoedukacji.',
    ],
    cta: { href: 'https://www.lps.pl', label: 'Zobacz warsztaty', external: true },
  },
  faq: {
    title: 'Najczęściej zadawane pytania',
    items: [
      {
        question: 'Czym różni się terapia par od warsztatów?',
        answer: [
          'Terapia par to proces dostosowany do konkretnej relacji i jej trudności. Warsztaty mają inną formułę: to wspólne doświadczenie grupowe, które łączy refleksję, doświadczenie i przyglądanie się relacji w obecności innych par.',
        ],
      },
      {
        question: 'Czy para musi być w kryzysie, żeby skorzystać z terapii albo warsztatów?',
        answer: [
          'Nie. Wiele par szuka wsparcia nie dlatego, że dzieje się coś skrajnego, ale dlatego, że narasta napięcie, oddalenie albo trudność w rozmowie.',
          'Warsztaty są dla par o różnym stażu i na różnych etapach relacji. Mogą być początkiem pracy nad związkiem, jej ważnym etapem albo jednorazowym doświadczeniem, które pomaga coś zobaczyć i nazwać.',
        ],
      },
      {
        question: 'Gdzie odbywają się warsztaty i gdzie można znaleźć terminy?',
        answer: [
          'Warsztaty odbywają się stacjonarnie w Laboratorium Psychoedukacji w Warszawie. Zapisy oraz informacje o najbliższych terminach znajdują się na stronie Laboratorium Psychoedukacji.',
        ],
      },
      {
        question: 'W jakim języku prowadzona jest terapia par?',
        answer: ['Sesje prowadzę w języku polskim i angielskim.'],
      },
      {
        question: 'Jak długo trwa terapia par?',
        answer: [
          'Na początku pracy ustalamy wspólnie cele i w trakcie procesu sprawdzamy, czy zmierzamy we właściwym kierunku. Terapia kończy się wtedy, kiedy cele zostały osiągnięte i para czuje, że jest na tyle bezpiecznie ze sobą, żeby iść dalej bez wsparcia terapeuty.',
        ],
      },
      {
        question: 'Co jeśli partner nie chce przyjść?',
        answer: [
          'Bardzo często pomysł na terapię wychodzi od jednej strony. Druga bywa niechętna, sceptyczna albo po prostu nie wierzy w terapię. To zrozumiałe: terapia par to zaproszenie obcej osoby do czegoś bardzo prywatnego i intymnego.',
          'Z doświadczenia wiem, że za tą niechęcią często kryją się konkretne obawy. Jeśli partner/partnerka zdecyduje się przyjść, choćby dlatego że widzi jak ważne jest to dla drugiej osoby, zaczniemy od tych wątpliwości. Terapii nie zaczyna się wbrew czyjejś woli.',
        ],
      },
      {
        question: 'Czy można przyjść na jedną sesję żeby sprawdzić?',
        answer: [
          'Tak. Pierwsza konsultacja jest właśnie po to, żeby zobaczyć czy jest między nami kontakt i czy ta forma pracy ma sens dla tej konkretnej pary. Warto jednak wiedzieć, że jedno spotkanie daje obraz wstępny: pełniejsze rozumienie tego, co dzieje się w relacji, wymaga więcej czasu.',
        ],
      },
      {
        question: 'Co jeśli para jest na skraju rozstania?',
        answer: [
          'Wiele par zgłasza się w momencie zagrożenia rozstaniem. Często dopiero poważny kryzys staje się impulsem do sięgnięcia po pomoc.',
          'W takiej sytuacji proponuję najpierw przyjrzeć się dynamice relacji. Lepiej rozumiejąc swoją relację, para może podjąć świadomą decyzję. Czasem jest to decyzja o pracy nad związkiem. Czasem o tym, żeby zakończyć go z większą jasnością i łagodnością.',
        ],
      },
    ] as readonly FaqItem[],
  },
} as const

export const aboutCopy = {
  metaDescription:
    'Matylda Porębska — certyfikowana psychoterapeutka. Wykształcenie, doświadczenie i sposób pracy z parami.',
  title: 'O mnie',
  intro: {
    title: 'Od ponad 17 lat pracuję w obszarze pomocy psychologicznej',
    image: images.portraitRoom,
    imageAlt: 'Matylda Porębska w gabinecie',
    besideImage: [
      'Zaczynałam od stażu w Szpitalu Tworkowskim. To było miejsce, w którym po raz pierwszy naprawdę spotkałam się z odpowiedzialnością, ze złożonością ludzkiego cierpienia i ze znaczeniem uważnej obecności.',
      'Potem przyszły kolejne miejsca pracy i kolejne historie - różne oblicza bólu, bezradności, nadziei i prób szukania kontaktu tam, gdzie wcześniej było go bardzo niewiele. Te lata nauczyły mnie, że pomaganie to praca uważna i cierpliwa, a nie szybkie odpowiedzi.',
      'Moje podstawowe szkolenie odbyłam w nurcie psychodynamicznym. Od wielu lat ważne jest dla mnie także podejście wywodzące się z teorii przywiązania oraz praca z parami w nurcie EFT. Bliskie jest mi myślenie, że pod złością często kryje się tęsknota, a pod wycofaniem - lęk przed byciem niewystarczającym.',
    ],
    belowImage: [
      'To pomaga patrzeć na relację nie tylko przez pryzmat konfliktu, ale też przez to, co w tym konflikcie próbujemy ochronić i o co naprawdę toczy się walka.',
      'Mimo lat pracy w zawodzie wciąż się uczę, szkolę i superwizuję swoją pracę. Prowadzę także zajęcia dla słuchaczy Studium Psychoterapii w Laboratorium Psychoedukacji. Dla Newsweek Psychologia, w ramach stałej rubryki, piszę o relacjach i o zjawiskach zachodzących w parach.',
      'Tworzę też gry relacyjne, które pomagają spotykać się ze sobą w bardziej autentyczny sposób. Lubię myśleć o tym wszystkim jako o różnych odsłonach jednej pracy - pracy wokół relacji, emocji i kontaktu.',
    ],
  },
  education: {
    title: 'Wykształcenie i przygotowanie do zawodu',
    paragraphs: [
      'Ukończyłam psychologię na USWPS w Warszawie, na kierunku psychologii klinicznej, oraz psychologię stosowaną na University of Bedfordshire w Wielkiej Brytanii.',
      'Psychoterapii uczyłam się w Laboratorium Psychoedukacji, gdzie skończyłam 4-letnie Studium Psychoterapii, Szkołę Psychoterapii Grupowej oraz Szkołę Psychoterapii Par.',
      'Odbyłam także szkolenie MBT na poziomie I oraz całościowe szkolenie z EFT (Externship, Core 1&2).',
      'Doświadczenie zawodowe zdobywałam między innymi w oddziałach psychiatrycznych i psychoterapeutycznych, a także w ośrodkach wsparcia i interwencji kryzysowej.',
      'Pracowałam również z osobami doświadczającymi przemocy oraz w miejscach, które wymagały uważności na kryzys, przeciążenie i złożoność ludzkich historii.',
    ],
  },
  certificates: {
    title: 'Certyfikaty i środowisko zawodowe',
    paragraphs: [
      'Jestem certyfikowaną psychoterapeutką Polskiego Towarzystwa Psychologicznego (nr cert. 285) oraz European Association for Psychotherapy.',
      'Należę do Polskiego Towarzystwa Psychologicznego oraz Sekcji Psychoterapii PTP.',
    ],
  },
  method: {
    title: 'Jak pracuję?',
    image: images.portraitBw,
    imageAlt: 'Portret Matyldy Porębskiej',
    paragraphs: [
      'Pracuję przede wszystkim w podejściu psychodynamicznym. Interesuje mnie nie tylko to, co dzieje się tu i teraz, ale także to, skąd biorą się określone sposoby przeżywania, reagowania i wchodzenia w relacje.',
      'Wiele z tych procesów działa częściowo poza świadomością, a mimo to realnie wpływa na codzienne życie.',
      'Szczególnie ważny jest dla mnie wpływ wczesnych doświadczeń więzi na aktualne funkcjonowanie oraz to, jak dawne sposoby chronienia siebie odzywają się w obecnych relacjach.',
      'Istotną częścią procesu jest nazywanie emocji i nadawanie im znaczenia, także wtedy, gdy są trudne, zawstydzające, ukrywane lub trudne do wyrażenia.',
      'W pracy terapeutycznej koncentruję się przede wszystkim na tym, co dzieje się pod powierzchnią objawów, konfliktów i codziennych trudności.',
      'Często to, co dziś wydaje się niezrozumiałe albo męczące, ma swoje źródła we wcześniejszych doświadczeniach relacyjnych i w sposobach adaptacji, które kiedyś pomagały, a dziś mogą ograniczać.',
    ],
  },
  actions: [
    { href: '/dla-specjalistow/', label: 'Przestrzeń dla terapeutów', variant: 'outline' as const },
    { href: '/gry-relacyjne/', label: 'Poznaj gry relacyjne', variant: 'rose' as const },
    { href: '/praca-z-parami/', label: 'Praca z parami i warsztaty', variant: 'outline' as const },
  ],
} as const

export const specialistsCopy = {
  metaDescription:
    'Materiały dla terapeutów i osób pracujących z relacjami, parami i emocjami — e-booki, narzędzia i treści psychoedukacyjne.',
  title: 'Dla specjalistów',
  heroImage: images.pampasSand,
  heroImageAlt: 'Trawy pampasowe w ciepłym świetle',
  intro: {
    title: 'Te materiały powstały z myślą o terapeutach i osobach pracujących z relacjami, parami i emocjami.',
    paragraphs: [
      'Szczególnie dla tych, którzy chcą lepiej łączyć teorię z praktyką - czyli przekładać rozumienie procesu i pacjenta na konkretne interwencje w gabinecie.',
      'Terapia to dużo więcej niż tylko empatyczne słuchanie i powtarzanie pytania: „co pan/pani czuje?”. Jest jednocześnie towarzyszeniem pacjentowi i aktywnym myśleniem o procesie. To podążanie za pacjentem, ale też równoległe myślenie dwa kroki naprzód: co dzieje się tu i teraz, jaki stan emocjonalny właśnie się pojawił, co może być pomocne, a co za szybkie, zbyt odległe albo zawstydzające.',
    ],
  },
  micro: {
    title: 'Sesja terapeutyczna składa się z wielu mikrodecyzji.',
    paragraphs: [
      'Świadome podejmowanie decyzji o tym, co mówimy, o co pytamy i czego w danym momencie nie poruszamy, jest częścią terapeutycznego rzemiosła. Jeśli sami nie wiemy, po co zadajemy jakieś pytanie, pacjent też nie będzie tego wiedział a wtedy możemy go zgubić.',
      'Sesja terapeutyczna składa się z wielu mikrodecyzji. Za czym teraz podążyć? Co przybliży pacjenta do celu, na który wspólnie się umówiliśmy? Jaka interwencja będzie w tym momencie pomocna i dlaczego właśnie ta? To ciągłe, świadome wybieranie: co mówimy, o co pytamy, co zostawiamy, a do czego wracamy później.',
      'I na tym praca się nie kończy. Kiedy interwencja już wybrzmi, trzeba zobaczyć, co dzieje się dalej. Czy pacjent może z niej skorzystać? Czy coś się otwiera? A może zaczyna się tłumaczyć, zawstydza się, zamyka albo oddala od kontaktu? Czasem właśnie w tej reakcji widać, że interwencja była za szybka, zbyt ostra albo została odebrana jako krytyka.',
      'Od lat prowadzę zajęcia na Studium Psychoterapii w Laboratorium Psychoedukacji w Warszawie i widzę, że te pytania wracają bardzo często. Stąd powstał pomysł na materiały, które mają wspierać właśnie ten obszar pracy - moment między rozumieniem klinicznym a konkretną interwencją w gabinecie.',
    ],
  },
  catalog: {
    title: 'Znajdziesz tutaj między innymi:',
    lede: 'Zamieszczam tu treści, które pomagają porządkować myślenie o procesie, lepiej rozumieć dynamikę relacyjną i szukać języka, który nie tylko coś nazywa, ale realnie pomaga pacjentowi coś przeżyć, zobaczyć i zrozumieć.',
    categories: ['E-booki', 'Materiały pomocnicze do pracy', 'Narzędzia do pracy z parami', 'Treści psychoedukacyjne i inspiracje kliniczne'],
  },
} as const

export const blogCopy = {
  metaDescription:
    'Teksty o relacjach, bliskości, emocjach i tym, co wraca w gabinecie — blog Matyldy Porębskiej.',
  title: 'Blog',
  paragraphs: [
    'Pisanie jest dla mnie jednym ze sposobów porządkowania tego, co dzieje się w relacjach. Przyglądania się bliskości, konfliktom, emocjom i temu, co w parach często pozostaje trudne do nazwania, choć mocno wpływa na codzienne życie.',
    'W stałej rubryce w Newsweek Psychologia piszę o relacjach i dynamice par. Tu znajdziesz też krótsze, bardziej osobiste teksty: bliższe notatce niż artykułowi, czasem refleksję, czasem zatrzymanie się przy czymś, co wraca w gabinecie i w życiu wielu osób.',
  ],
  categories: ['artykuły', 'relacje', 'seksualność', 'praca w gabinecie'],
} as const

export const shopCopy = {
  metaDescription: 'Sklep — autorskie gry relacyjne, e-booki i materiały Matyldy Porębskiej.',
  title: 'Sklep',
  categories: [
    { href: '/gry-relacyjne/', label: 'Gry relacyjne' },
    { href: '/dla-specjalistow/', label: 'E-booki' },
    { href: '/publikacje/', label: 'Książki' },
    { href: '/dla-specjalistow/', label: 'Dla specjalistów' },
  ],
} as const

export const gamesCopy = {
  metaDescription:
    'Trzy autorskie gry relacyjne: Otwarcie, Razem i Bliżej. Rozmowy, które zbliżają — bez presji i bez scenariusza.',
  title: 'Gry relacyjne',
  intro: {
    title: 'Gry, które pomagają być bliżej',
    paragraphs: [
      'Stworzyłam trzy autorskie gry o relacjach, emocjach i kontakcie. Każda jest inna, ale wszystkie powstały z tego samego przekonania: bezpieczny kontakt, w którym można być bardziej prawdziwie, potrafi zbliżać i porządkować to, co czasem trudno powiedzieć wprost.',
      'Przez lata pracy w gabinecie widziałam, jak ważne bywa zatrzymanie się przy sobie i przy drugiej osobie. Czasem pomaga w tym prosty pretekst: pytanie, karta, chwila rozmowy, która otwiera coś więcej.',
    ],
  },
  origin: {
    title: 'Jak powstały te gry?',
    paragraphs: [
      'Psychoterapia pomaga. Wiem to z doświadczenia i potwierdzają to badania. Jednocześnie nie każdy potrzebuje terapii i nie każdy jest w takim momencie życia, żeby z niej korzystać. A potrzeba rozmowy, bliskości i lepszego rozumienia siebie pojawia się dużo częściej niż tylko w gabinecie.',
      'Dlatego zaczęłam szukać sposobu, żeby wiedzę i doświadczenie terapeutyczne przełożyć na coś bardziej dostępnego. Dla osób, które są na zakręcie i potrzebują wsparcia. Dla tych, którzy po prostu chcą się zatrzymać przy sobie i doświadczyć prawdziwego kontaktu z drugim człowiekiem.',
    ],
  },
} as const

export const privacyCopy = {
  metaDescription: 'Polityka prywatności strony matyldaporebska.pl — kto przetwarza dane, w jakim celu i jakie masz prawa.',
  title: 'Polityka prywatności',
  sections: [
    {
      title: 'Administrator danych',
      paragraphs: [
        'Administratorem danych osobowych zbieranych przez stronę matyldaporebska.pl jest Matylda Porębska. W sprawach dotyczących danych osobowych można napisać na adres hej@matyldaporebska.pl.',
      ],
    },
    {
      title: 'Newsletter',
      paragraphs: [
        'Zapis na newsletter wymaga podania adresu e-mail oraz zgody na otrzymywanie wiadomości. Adres jest przetwarzany wyłącznie po to, żeby wysyłać newsletter i obiecany materiał, do momentu wypisania się z listy.',
        'Wysyłką newslettera obsługuje MailerLite. Adres e-mail jest przechowywany w systemie tego dostawcy. Każda wiadomość zawiera link do wypisania się.',
      ],
    },
    {
      title: 'Sklep i płatności',
      paragraphs: [
        'Zakup gier relacyjnych odbywa się w sklepie duoverse.shop, prowadzonym na platformie Shopify. Dane potrzebne do realizacji zamówienia i płatności są przetwarzane w sklepie, a nie na tej stronie.',
      ],
    },
    {
      title: 'Statystyki i pliki cookie',
      paragraphs: [
        'Strona jest statyczna i nie profiluje odwiedzających. Serwer hostingowy zapisuje standardowe logi dostępu, potrzebne do bezpieczeństwa i utrzymania strony.',
      ],
    },
    {
      title: 'Twoje prawa',
      paragraphs: [
        'Masz prawo dostępu do swoich danych, ich sprostowania, usunięcia lub ograniczenia przetwarzania, a także prawo wycofania zgody i wniesienia skargi do Prezesa Urzędu Ochrony Danych Osobowych.',
      ],
    },
  ],
} as const

export const authorCopy = {
  title: 'Poznaj autorkę',
  quote: 'Wierzę, że dla ludzi wciąż najważniejsze są relacje i że bliskość, której szukamy, jest możliwa.',
  bio: 'Matylda Porębska: psychoterapeutka par, psycholożka, twórczyni gier relacyjnych. Pisze o związkach dla Newsweek Psychologia. Pracuje z parami i wspiera młodych terapeutów w Laboratorium Psychoedukacji w Warszawie.',
  image: images.portraitBlue,
  imageAlt: 'Matylda Porębska',
} as const
