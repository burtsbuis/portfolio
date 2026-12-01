// Photo albums. Each one gets its own page at /gallery/<slug> and a tile in the main gallery.
// Photos live in public/albums/<slug>/, resized to 2400px on the long edge with metadata stripped.

export type AlbumPhoto = { src: string; w: number; h: number; alt: string };
export type Album = {
  slug: string;
  title: string;
  cat: string;
  /** Index into photos for the gallery tile and share image. */
  cover: number;
  intro?: string;
  photos: AlbumPhoto[];
};

const p = (slug: string, file: string, alt: string, w = 1600, h = 2400): AlbumPhoto => ({ src: `/albums/${slug}/${file}`, w, h, alt });

const NL = 'next-level-team-shoot';

export const ALBUMS: Album[] = [
  {
    slug: NL,
    title: 'Next Level Fitness team shoot',
    cat: 'Headshots',
    cover: 6,
    intro: 'Team portraits for Next Level Fitness in San Jose, shot on the gym floor under the sign.',
    photos: [
      p(NL, '01.jpg', 'Trainer smiling with arms crossed under the Next Level sign'),
      p(NL, '02.jpg', 'Trainer with tattooed forearms smiling, arms crossed'),
      p(NL, '03.jpg', 'Trainer in a cap with arms crossed in front of the squat racks'),
      p(NL, '04.jpg', 'Taylor in a red headband smiling, arms crossed'),
      p(NL, '05.jpg', 'Taylor flexing and sticking his tongue out'),
      p(NL, '06.jpg', 'Sarah and Taylor laughing together under the sign'),
      p(NL, '07.jpg', 'Sarah riding piggyback on Taylor, both laughing'),
      p(NL, '08.jpg', 'Sarah smiling with arms crossed'),
      p(NL, '09.jpg', 'Trainer standing tall with arms at his sides'),
      p(NL, '10.jpg', 'Trainer with curly hair smiling, arms crossed'),
    ],
  },
];

export const getAlbum = (slug: string) => ALBUMS.find((a) => a.slug === slug);
