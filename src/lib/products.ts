import type { ShopifyHandle } from '@/lib/shopify-handles'

export type ProductFact = {
  icon: 'players' | 'time' | 'age'
  label: string
}

export type ProductOccasion = {
  icon: 'table' | 'friends' | 'family' | 'gift' | 'coffee'
  label: string
}

export type ProductMarketing = {
  name: string
  kind: string
  headline: string
  cardDescription: string
  image: string
  intro: string[]
  howItWorks: {
    title: string
    paragraphs: string[]
    image: string
    imageAlt: string
  }
  contents: {
    label: string
    summary: string
    facts: ProductFact[]
  }
  audience: {
    title: string
    paragraphs: string[]
    bulletsLede: string
    bullets: string[]
    image: string
    imageAlt: string
  }
  occasions: {
    title: string
    items: ProductOccasion[]
  }
  distinctive: {
    title: string
    paragraphs: string[]
    image: string
    imageAlt: string
  }
}

export const productMarketing: Partial<Record<ShopifyHandle, ProductMarketing>> = {
  'gra-w-otwarcie': {
    name: 'Otwarcie',
    kind: 'gra relacyjna',
    headline: 'OTWARCIE - Otwórz się na bliskość.',
    cardDescription:
      '110 kart z pytaniami na różnych poziomach głębi. Dobry pretekst, żeby się zatrzymać i być bliżej.',
    image: '/products/gra-w-otwarcie.jpg',
    intro: [
      'Jakościowy czas razem nie musi być skomplikowany. Otwarcie to gra dla tych, którzy chcą spędzać czas razem naprawdę, a nie tylko obok siebie. 110 kart z pytaniami: od lekkich i zabawnych, po głębsze i bardziej osobiste. Możesz się pośmiać, wzruszyć albo odkryć coś o osobie, z którą grasz.',
      'Dla pary, dla przyjaciół, dla rodziny, dla siebie.',
    ],
    howItWorks: {
      title: 'Jak działa?',
      paragraphs: [
        'Rozsypujesz karty i wybierasz pytanie. Możesz je losować swobodnie albo skorzystać z instrukcji, w której znajdziesz różne warianty gry dostosowane do nastroju i gotowości. Nie ma jednej właściwej drogi.',
        'Jest pytanie, jest osoba naprzeciwko i jest doświadczenie, które może zostawić po sobie coś więcej niż zwykle.',
      ],
      image: '/products/otwarcie-cards.jpg',
      imageAlt: 'Pudełko Otwarcie z rozłożonymi kartami',
    },
    contents: {
      label: 'Zawartość gry:',
      summary: '110 kart z pytaniami i instrukcja',
      facts: [
        { icon: 'players', label: 'Liczba graczy: 2-6' },
        { icon: 'time', label: 'Czas gry: 45 min' },
        { icon: 'age', label: 'Wiek: 18+' },
      ],
    },
    audience: {
      title: 'Dla kogo?',
      paragraphs: [
        'Otwarcie sprawdzi się wszędzie tam, gdzie ważna jest relacja.\nW parze, wśród przyjaciół, w rodzinie.',
      ],
      bulletsLede: 'Dla tych, którzy:',
      bullets: [
        'chcą być bliżej, ale nie zawsze wiedzą jak zacząć',
        'nie lubią powierzchownych spotkań, ale nie chcą też wchodzić w coś zbyt ciężkiego',
        'szukają prezentu, który jest jednocześnie wyjątkowy i uniwersalny.',
      ],
      image: '/products/otwarcie-open.jpg',
      imageAlt: 'Otwarte pudełko gry Otwarcie',
    },
    occasions: {
      title: 'Kiedy się sprawdzi?',
      items: [
        { icon: 'table', label: 'Na wieczór\nwe dwoje' },
        { icon: 'friends', label: 'Na wyjazd\nze znajomymi' },
        { icon: 'family', label: 'Na spotkanie\nz rodziną' },
        { icon: 'gift', label: 'Jako wyjątkowy\nprezent' },
        { icon: 'coffee', label: 'Jeśli chcesz więcej\nrozmowy i mniej\npośpiechu' },
      ],
    },
    distinctive: {
      title: 'Co wyróżnia Otwarcie?',
      paragraphs: [
        'Otwarcie nie zakłada, że od razu musisz być gotowy na coś głębokiego. Nie poucza i nie udaje terapii. To ważne szczególnie dla osób, które bardzo chcą być bliżej, ale normalnie, naturalnie, bez poczucia że wchodzą w jakieś ćwiczenie.',
        'Każdy element został dopracowany: grafika, pudełko, karty. To przedmiot, który cieszy oko zanim jeszcze zaczniesz grać.',
      ],
      image: '/products/otwarcie-stand.jpg',
      imageAlt: 'Pudełko gry Otwarcie',
    },
  },
  razem: {
    name: 'Razem',
    kind: 'gra relacyjna',
    headline: 'RAZEM - Codzienny rytuał bliskości.',
    cardDescription:
      'Cztery magnesy z komunikatami, które zostawiacie sobie nawzajem każdego dnia na wbudowanej tablicy. Prosty rytuał, żeby mówić o tym, co ważne, na bieżąco.',
    image: '/products/razem.jpg',
    intro: [
      'Razem to gra o codzienności. O tym, żeby mówić sobie rzeczy ważne wtedy, kiedy się dzieją, a nie po tygodniu albo wcale.',
      'Dla par, które chcą wrócić do siebie w zwykłych dniach.',
    ],
    howItWorks: {
      title: 'Jak działa?',
      paragraphs: [
        'Codziennie przestawiacie magnesy na wbudowanej tablicy, zostawiając sobie nawzajem prosty komunikat o tym, czego dziś potrzebujecie.',
        'To rytuał, który zajmuje chwilę, a zmienia ton całego dnia.',
      ],
      image: '/products/razem.jpg',
      imageAlt: 'Pudełko gry Razem',
    },
    contents: {
      label: 'Zawartość gry:',
      summary: 'Tablica magnetyczna, magnesy z komunikatami i instrukcja',
      facts: [
        { icon: 'players', label: 'Liczba graczy: 2' },
        { icon: 'time', label: 'Czas gry: codziennie' },
        { icon: 'age', label: 'Wiek: 18+' },
      ],
    },
    audience: {
      title: 'Dla kogo?',
      paragraphs: ['Dla par, które mieszkają razem i chcą wrócić do siebie w codzienności.'],
      bulletsLede: 'Dla tych, którzy:',
      bullets: [
        'mijają się w tygodniu i chcą to zmienić',
        'wolą małe gesty od wielkich rozmów',
        'szukają prostego rytuału na co dzień.',
      ],
      image: '/products/razem.jpg',
      imageAlt: 'Pudełko gry Razem',
    },
    occasions: {
      title: 'Kiedy się sprawdzi?',
      items: [
        { icon: 'table', label: 'Na co dzień\nwe dwoje' },
        { icon: 'gift', label: 'Jako prezent\nna nowy dom' },
        { icon: 'coffee', label: 'Kiedy chcecie\nmniej pośpiechu' },
      ],
    },
    distinctive: {
      title: 'Co wyróżnia Razem?',
      paragraphs: [
        'Razem nie wymaga wieczoru ani nastroju. Wystarczy chwila przy lodówce.',
        'Każdy element został dopracowany: grafika, magnesy, pudełko.',
      ],
      image: '/products/razem.jpg',
      imageAlt: 'Pudełko gry Razem',
    },
  },
  blizej: {
    name: 'Bliżej',
    kind: 'gra relacyjna',
    headline: 'BLIŻEJ - Planszowa podróż ku sobie.',
    cardDescription:
      'Planszowa podróż, w której zaczynacie z różnych miejsc i zmierzacie ku sobie przez zaufanie, emocje i komunikację. Śmiech, refleksja i odkrycia gwarantowane.',
    image: '/products/blizej.jpg',
    intro: [
      'Bliżej to planszowa podróż, w której zaczynacie z różnych miejsc i zmierzacie ku sobie przez zaufanie, emocje i komunikację.',
      'Śmiech, refleksja i odkrycia gwarantowane.',
    ],
    howItWorks: {
      title: 'Jak działa?',
      paragraphs: [
        'Poruszacie się po planszy, wykonując zadania i odpowiadając na pytania z trzech obszarów: zaufania, emocji i komunikacji.',
        'Im dalej, tym bliżej siebie.',
      ],
      image: '/products/blizej.jpg',
      imageAlt: 'Pudełko gry Bliżej',
    },
    contents: {
      label: 'Zawartość gry:',
      summary: 'Plansza, karty zadań i pytań oraz instrukcja',
      facts: [
        { icon: 'players', label: 'Liczba graczy: 2-4' },
        { icon: 'time', label: 'Czas gry: 60 min' },
        { icon: 'age', label: 'Wiek: 18+' },
      ],
    },
    audience: {
      title: 'Dla kogo?',
      paragraphs: ['Dla par i bliskich osób, które lubią grać i chcą przy okazji powiedzieć sobie coś ważnego.'],
      bulletsLede: 'Dla tych, którzy:',
      bullets: [
        'lubią planszówki i chcą czegoś więcej niż rywalizacji',
        'chcą pogadać, ale potrzebują pretekstu',
        'szukają prezentu na wspólny wieczór.',
      ],
      image: '/products/blizej.jpg',
      imageAlt: 'Pudełko gry Bliżej',
    },
    occasions: {
      title: 'Kiedy się sprawdzi?',
      items: [
        { icon: 'table', label: 'Na wieczór\nwe dwoje' },
        { icon: 'friends', label: 'Na wyjazd\nze znajomymi' },
        { icon: 'gift', label: 'Jako wyjątkowy\nprezent' },
      ],
    },
    distinctive: {
      title: 'Co wyróżnia Bliżej?',
      paragraphs: [
        'Bliżej łączy lekkość gry planszowej z pytaniami, które naprawdę coś otwierają.',
        'Każdy element został dopracowany: plansza, karty, pudełko.',
      ],
      image: '/products/blizej.jpg',
      imageAlt: 'Pudełko gry Bliżej',
    },
  },
}

export const gameOrder = ['gra-w-otwarcie', 'razem', 'blizej'] as const satisfies readonly ShopifyHandle[]
