// Two languages: English at the site root (/games/), Turkish under /tr/ (/tr/games/).
// Page-specific copy lives in each view in src/views/. Shared words live here.

export type Lang = 'en' | 'tr';
export const langs: Lang[] = ['en', 'tr'];

/** Which language a URL is in. */
export function getLang(url: URL): Lang {
  return url.pathname === '/tr' || url.pathname.startsWith('/tr/') ? 'tr' : 'en';
}

/** '/games/' -> '/tr/games/' for Turkish, unchanged for English. */
export function localize(path: string, lang: Lang): string {
  if (lang === 'en') return path;
  return path === '/' ? '/tr/' : `/tr${path}`;
}

/** The same page in the other language. */
export function switchLang(pathname: string, to: Lang): string {
  const base = pathname.replace(/^\/tr(?=\/|$)/, '') || '/';
  return localize(base.endsWith('/') ? base : `${base}/`, to);
}

export const locale: Record<Lang, string> = { en: 'en-GB', tr: 'tr-TR' };

export const ui = {
  en: {
    titles: ['Media Composer', 'Game Audio Director'],
    location: 'Istanbul, TR',
    description:
      'Emre Akdeniz is a media composer and game audio director based in Istanbul, writing music and sound for games, film and television.',
    nav: {
      games: 'Games',
      film: 'Film & TV',
      bio: 'Bio',
      unheard: 'Unheard Of',
      yokyer: 'yokyer',
      contact: 'Contact',
    },
    skip: 'Skip to content',
    home: 'home',
    menu: 'Menu',
    language: 'Language',
    logoNote: ['Logo after the stone in Dürer’s', ''], // text before and after "Melencolia I"
    madeBy: 'Logo & website by',
    listenOnSpotify: 'Listen on Spotify',
  },
  tr: {
    titles: ['Medya Bestecisi', 'Oyun Ses Direktörü'],
    location: 'İstanbul, TR',
    description:
      'Emre Akdeniz, İstanbul’da yaşayan bir medya bestecisi ve oyun ses direktörü. Oyunlar, sinema ve televizyon için müzik ve ses yapıyor.',
    nav: {
      games: 'Oyunlar',
      film: 'Film & Dizi',
      bio: 'Biyografi',
      unheard: 'Unheard Of',
      yokyer: 'yokyer',
      contact: 'İletişim',
    },
    skip: 'İçeriğe geç',
    home: 'ana sayfa',
    menu: 'Menü',
    language: 'Dil',
    logoNote: ['Logo: Dürer’in', ' gravüründeki taş'],
    madeBy: 'Logo ve web sitesi:',
    listenOnSpotify: 'Spotify’da dinle',
  },
} as const;

export function navFor(lang: Lang) {
  const n = ui[lang].nav;
  return [
    { label: n.games, href: localize('/games/', lang) },
    { label: n.film, href: localize('/filmography/', lang) },
    { label: n.bio, href: localize('/bio/', lang) },
    { label: n.unheard, href: localize('/unheard-of/', lang) },
    { label: n.yokyer, href: localize('/yokyer/', lang) },
    { label: n.contact, href: localize('/contact/', lang) },
  ];
}

// Turkish for the words used in src/data/work.ts (kinds, roles, awards, link labels).
// Anything not listed here is shown as it is in both languages.
const terms: Record<string, string> = {
  Game: 'Oyun',
  Games: 'Oyunlar',
  'Short Film': 'Kısa Film',
  'Feature Horror Film': 'Uzun Metraj Korku Filmi',
  'TV Series': 'Dizi',
  Composer: 'Besteci',
  'Assistant Composer': 'Yardımcı Besteci',
  Music: 'Müzik',
  'Music & Sound Design': 'Müzik & Ses Tasarımı',
  'Kristal Piksel 2025 · Best Original Music': 'Kristal Piksel 2025 · En İyi Orijinal Müzik',
  'Kristal Piksel 2025 · Best Sound Design': 'Kristal Piksel 2025 · En İyi Ses Tasarımı',
  'Vampire Therapist on Steam': 'Vampire Therapist (Steam)',
};

export function term(text: string, lang: Lang): string {
  return lang === 'tr' ? (terms[text] ?? text) : text;
}
