import type { ImageMetadata } from 'astro';

import vampireTherapist from '../assets/games/vampire-therapist.jpg';
import leila from '../assets/games/leila.jpg';
import goodHeavens from '../assets/games/good-heavens.jpg';
import interceptCourse from '../assets/games/intercept-course.jpg';
import fieldsOfAaru from '../assets/games/fields-of-aaru.jpg';
import witchsBinder from '../assets/games/witchs-binder.jpg';
import passTheCollage from '../assets/games/pass-the-collage.jpg';
import automyth from '../assets/games/automyth.jpg';
import mindlabor from '../assets/games/mindlabor.jpg';
import reActivated from '../assets/games/re-activated.jpg';

import inVinoVeritas from '../assets/film/in-vino-veritas.jpg';
import cadi from '../assets/film/cadi.jpg';
import sandikKokusu from '../assets/film/sandik-kokusu.jpg';
import hudutsuzSevda from '../assets/film/hudutsuz-sevda.jpg';
import yazSarkisi from '../assets/film/yaz-sarkisi.jpg';
import kopuk from '../assets/film/kopuk.jpg';
import ego from '../assets/film/ego.jpg';
import oKiz from '../assets/film/o-kiz.jpg';
import yasakElma from '../assets/film/yasak-elma.jpg';

export interface Listen {
  label: string; // e.g. "Spotify" or "Soundtrack Vol. 1"
  href: string;
}

export interface Work {
  slug: string;
  title: string;
  titleTr?: string; // only when the Turkish title differs
  // kind, role, awards and link labels are translated in src/i18n/index.ts (terms):
  // add a line there when you use a new word.
  kind: string; // "Game", "TV Series", "Short Film"...
  role: string;
  image: ImageMetadata;
  imageAlt: string;
  imageFit?: 'cover' | 'contain';
  link?: { label: string; href: string };
  // Soundtrack links (Spotify, Bandcamp...). Add them here as albums come out.
  listen?: Listen[];
  awards?: string[];
  featured?: boolean;
}

// Order = order on the page.
export const games: Work[] = [
  {
    slug: 'vampire-therapist-spinoff',
    title: 'Unannounced Vampire Therapist Spin-off',
    titleTr: 'Duyurulmamış Vampire Therapist Spin-off Oyunu',
    kind: 'Game',
    role: 'Music & Sound Design',
    image: vampireTherapist,
    imageAlt: 'Vampire Therapist key art',
    link: { label: 'Vampire Therapist on Steam', href: 'https://store.steampowered.com/app/2481020/Vampire_Therapist/' },
    featured: true,
  },
  {
    slug: 'leila',
    title: 'Leila',
    kind: 'Game',
    role: 'Music & Sound Design',
    image: leila,
    imageAlt: 'Leila key art',
    link: { label: 'Steam', href: 'https://store.steampowered.com/app/2458430/Leila/' },
    listen: [{ label: 'Spotify', href: 'https://open.spotify.com/album/3yhZv0a4TdgnxUulKB5bEe' }],
    awards: ['Kristal Piksel 2025 · Best Original Music', 'Kristal Piksel 2025 · Best Sound Design'],
    featured: true,
  },
  {
    slug: 'good-heavens',
    title: 'Good Heavens',
    kind: 'Game',
    role: 'Music & Sound Design',
    image: goodHeavens,
    imageAlt: 'Good Heavens key art',
    link: { label: 'Steam', href: 'https://store.steampowered.com/app/1617120/Good_Heavens/' },
  },
  {
    slug: 'intercept-course',
    title: 'Intercept Course',
    kind: 'Game',
    role: 'Music & Sound Design',
    image: interceptCourse,
    imageAlt: 'Intercept Course key art',
    link: { label: 'Steam', href: 'https://store.steampowered.com/app/4554320/' },
  },
  {
    slug: 'fields-of-aaru',
    title: 'Fields of Aaru',
    kind: 'Game',
    role: 'Music',
    image: fieldsOfAaru,
    imageAlt: 'Fields of Aaru key art',
    link: { label: 'Steam', href: 'https://store.steampowered.com/app/4410710/Fields_of_Aaru/' },
  },
  {
    slug: 'witchs-binder',
    title: "Witch's Binder",
    kind: 'Game',
    role: 'Music & Sound Design',
    image: witchsBinder,
    imageAlt: "Witch's Binder key art",
    link: { label: 'Steam', href: 'https://store.steampowered.com/app/5558400/Witchs_Binder/' },
    featured: true,
  },
  {
    slug: 'pass-the-collage',
    title: 'Pass the Collage',
    kind: 'Game',
    role: 'Music & Sound Design',
    image: passTheCollage,
    imageAlt: 'Pass the Collage key art',
    link: { label: 'Steam', href: 'https://store.steampowered.com/app/5550560/Pass_the_Collage/' },
  },
  {
    slug: 'automyth',
    title: 'Automyth: Maze Defense',
    kind: 'Game',
    role: 'Music & Sound Design',
    image: automyth,
    imageAlt: 'Automyth: Maze Defense key art',
    link: { label: 'Steam', href: 'https://store.steampowered.com/app/5513190/Automyth_Maze_Defense/' },
  },
  {
    slug: 'mindlabor',
    title: 'Mindlabor (6 games)',
    titleTr: 'Mindlabor (6 oyun)',
    kind: 'Games',
    role: 'Music',
    image: mindlabor,
    imageAlt: 'Mindlabor games: Quadrata, Lovux, Netoo, Pight, Boltz, Foush',
    link: { label: 'Steam', href: 'https://store.steampowered.com/developer/mindlabor' },
  },
  {
    slug: 're-activated',
    title: 'Re-Activated',
    kind: 'Game',
    role: 'Music',
    image: reActivated,
    imageAlt: 'Re-Activated key art',
    link: { label: 'Steam', href: 'https://store.steampowered.com/app/2233170/ReActivated/' },
  },
];

export const films: Work[] = [
  {
    slug: 'in-vino-veritas',
    title: 'In Vino Veritas',
    kind: 'Short Film',
    role: 'Composer',
    image: inVinoVeritas,
    imageAlt: 'In Vino Veritas poster',
  },
  {
    slug: 'cadi',
    title: 'Cadı',
    kind: 'Feature Horror Film',
    role: 'Assistant Composer',
    image: cadi,
    imageAlt: 'Cadı poster',
    listen: [{ label: 'Spotify', href: 'https://open.spotify.com/album/2lVh7BT4HNlU9GLl36jHFN' }],
    featured: true,
  },
  {
    slug: 'sandik-kokusu',
    title: 'Sandık Kokusu',
    kind: 'TV Series',
    role: 'Composer',
    image: sandikKokusu,
    imageAlt: 'Sandık Kokusu poster',
    listen: [
      { label: 'Vol. 1', href: 'https://open.spotify.com/album/0SZSAEDY5I5BdX2e8wK0U1' },
      { label: 'Vol. 2', href: 'https://open.spotify.com/album/7pbzPkDC3oIq9YkgQghyz4' },
      { label: 'Vol. 3', href: 'https://open.spotify.com/album/2tKOqT1JkwM5kda3NoR9A9' },
    ],
    featured: true,
  },
  {
    slug: 'hudutsuz-sevda',
    title: 'Hudutsuz Sevda',
    kind: 'TV Series',
    role: 'Composer',
    image: hudutsuzSevda,
    imageAlt: 'Hudutsuz Sevda poster',
    listen: [{ label: 'Spotify', href: 'https://open.spotify.com/album/5hKxFtCCdMI5FKeVB2eG2y' }],
    featured: true,
  },
  {
    slug: 'yaz-sarkisi',
    title: 'Yaz Şarkısı',
    kind: 'TV Series',
    role: 'Composer',
    image: yazSarkisi,
    imageAlt: 'Yaz Şarkısı poster',
    listen: [{ label: 'Spotify', href: 'https://open.spotify.com/album/5JkPw2MUz4TuSkdedvxnKq' }],
    featured: true,
  },
  {
    slug: 'kopuk',
    title: 'Kopuk',
    kind: 'TV Series',
    role: 'Composer',
    image: kopuk,
    imageAlt: 'Kopuk soundtrack cover',
    imageFit: 'contain', // square album cover: show it whole instead of cropping
    // Replace with the series poster when there is one.
    listen: [{ label: 'Spotify', href: 'https://open.spotify.com/album/1tDN5umxfyr7oX7QxbjsUp' }],
  },
  {
    slug: 'ego',
    title: 'E.G.O.',
    kind: 'TV Series',
    role: 'Assistant Composer',
    image: ego,
    imageAlt: 'E.G.O. poster',
    listen: [{ label: 'Spotify', href: 'https://open.spotify.com/album/3n8MxbU1DnUzFQkUhXwaS7' }],
  },
  {
    slug: 'o-kiz',
    title: 'O Kız',
    kind: 'TV Series',
    role: 'Assistant Composer',
    image: oKiz,
    imageAlt: 'O Kız poster',
    listen: [{ label: 'Spotify', href: 'https://open.spotify.com/album/42Q3zSBwYbc4EIu2TS9EEx' }],
  },
  {
    slug: 'yasak-elma',
    title: 'Yasak Elma',
    kind: 'TV Series',
    role: 'Assistant Composer',
    image: yasakElma,
    imageAlt: 'Yasak Elma poster',
    listen: [{ label: 'Vol. 3', href: 'https://open.spotify.com/album/4GsxRVwTiqPzpt3BeT4BQj' }],
  },
];
