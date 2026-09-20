export const siteName = 'Matylda Porębska'
export const siteRole = 'Psychoterapeutka'
export const shopUrl = 'https://duoverse.shop'
export const contactEmail = 'hej@matyldaporebska.pl'
export const laboratoryUrl = 'https://www.lps.pl'

export type NavLink = {
  href: string
  label: string
  external?: boolean
}

export const primaryNav = [
  { href: '/praca-z-parami/', label: 'Praca z parami' },
  { href: '/publikacje/', label: 'Publikacje' },
  { href: '/dla-specjalistow/', label: 'Dla specjalistów' },
  { href: '/o-mnie/', label: 'O mnie' },
  { href: '/sklep/', label: 'Sklep' },
] as const satisfies readonly NavLink[]

export const footerNav = [
  { href: '/gry-relacyjne/', label: 'Zobacz gry relacyjne' },
  { href: '/dla-specjalistow/', label: 'Przestrzeń dla specjalistów' },
  { href: '/praca-z-parami/', label: 'Praca z parami' },
  { href: '/publikacje/', label: 'Blog' },
] as const satisfies readonly NavLink[]

export const footerLegalNav = [
  { href: '/polityka-prywatnosci/', label: 'Polityka Prywatności' },
  { href: '/praca-z-parami/#faq', label: 'FAQ' },
] as const satisfies readonly NavLink[]

export const socialLinks = [
  { href: 'https://www.facebook.com/matyldaporebska', label: 'Facebook', icon: 'facebook' },
  { href: 'https://www.linkedin.com/in/matyldaporebska', label: 'LinkedIn', icon: 'linkedin' },
  { href: 'https://www.instagram.com/matyldaporebska', label: 'Instagram', icon: 'instagram' },
] as const

export const labels = {
  skip: 'Przejdź do treści',
  menu: 'Menu',
  close: 'Zamknij',
  navMain: 'Główne',
  cart: 'Koszyk',
  games: 'Gry relacyjne',
  home: 'Strona główna',
  shop: 'Sklep',
  blog: 'Blog',
  notFound: 'Nie znaleziono',
  notFoundLede: 'Tej strony nie ma. Sprawdź menu albo wróć na stronę główną.',
  readMore: 'czytaj więcej',
  learnMore: 'dowiedz się więcej',
  learnMoreButton: 'Dowiedz się więcej',
  addToCart: 'Do koszyka',
  otherGames: 'Zobacz pozostałe gry',
  backToTop: 'Do góry',
  backToBlog: 'powrót do publikacji',
  postFilters: 'Filtruj wpisy',
  noPosts: 'Nic tu jeszcze nie ma. Spróbuj innego hasła albo wybierz inną kategorię.',
  search: 'szukaj...',
  copyright: 'Copyright 2026 Matylda Porębska . Wszelkie prawa zastrzeżone.',
  designCredit: 'Projekt graficzny: Kasia Yello',
} as const

export const newsletterEndpoint = import.meta.env.PUBLIC_NEWSLETTER_ENDPOINT ?? ''

export function isCurrentPath(currentPath: string, href: string) {
  if (href.startsWith('http') || href.includes('#')) {
    return false
  }

  if (href === '/') {
    return currentPath === '/'
  }

  return currentPath.startsWith(href)
}

export function shopCartUrl() {
  return `${shopUrl}/cart`
}

export function shopProductUrl(handle: string) {
  return `${shopUrl}/products/${handle}`
}
