// Generated from the design canvas. Add a Vimeo ID to any film and the pop-up embeds the full film.
export type GalleryItem = {
  /** "album" tiles link to /gallery/<album> */
  type: "photo" | "film" | "album";
  src: string;
  poster?: string;
  cat: string;
  /** Extra categories this piece also shows up under. */
  alsoIn?: string[];
  title: string;
  ratio: string;
  vimeo?: string;
  album?: string;
};

export const GALLERY: GalleryItem[] = [
  {
    "type": "film",
    "src": "/media/film-wedding.mp4",
    "poster": "/media/film-wedding-poster.jpg",
    "cat": "Wedding",
    "title": "Christina & Brandon",
    "ratio": "9 / 16",
    "vimeo": "1251416956/8b2c34dd25"
  },
  {
    "type": "album",
    "src": "/albums/academy-volleyball/05.jpg",
    "cat": "Sports",
    "title": "Academy Volleyball",
    "ratio": "2 / 3",
    "album": "academy-volleyball"
  },
  {
    "type": "film",
    "src": "/media/film-arik-armstead.mp4",
    "poster": "/media/film-arik-armstead-poster.jpg",
    "cat": "Testimonial",
    "alsoIn": [
      "Business"
    ],
    "title": "Skin Refine Medspa - Arik Armstead",
    "ratio": "9 / 16",
    "vimeo": "1251419175/da5c0ca847"
  },
  {
    "type": "album",
    "src": "/albums/ximena-michael/13.jpg",
    "cat": "Wedding",
    "title": "Ximena & Michael",
    "ratio": "2 / 3",
    "album": "ximena-michael"
  },
  {
    "type": "film",
    "src": "/media/film-motion.mp4",
    "poster": "/media/film-motion-poster.jpg",
    "cat": "Motion graphics",
    "title": "Noya - Vector Artwork",
    "ratio": "16 / 9",
    "vimeo": "1251492754/04dec7feb9",
    "alsoIn": [
      "Business"
    ]
  },
  {
    "type": "album",
    "src": "/albums/next-level-team-shoot/07.jpg",
    "cat": "Headshots",
    "title": "Next Level Fitness team shoot",
    "ratio": "2 / 3",
    "album": "next-level-team-shoot",
    "alsoIn": [
      "Business"
    ]
  },
  {
    "type": "film",
    "src": "/media/film-drone.mp4",
    "poster": "/media/film-drone-poster.jpg",
    "cat": "Drone",
    "alsoIn": [
      "Travel"
    ],
    "title": "Iceland from above",
    "ratio": "9 / 16",
    "vimeo": "1251424164/34720d6690"
  },
  {
    "type": "film",
    "src": "/media/film-alexander.mp4",
    "poster": "/media/film-alexander-poster.jpg",
    "cat": "Family",
    "title": "to you, my son",
    "ratio": "16 / 9",
    "vimeo": "1255253084/80eb8f48e2"
  },
  {
    "type": "album",
    "src": "/albums/shah-family-shoot/01.jpg",
    "cat": "Family",
    "title": "The Shah family",
    "ratio": "3 / 2",
    "album": "shah-family-shoot"
  },
  {
    "type": "film",
    "src": "/media/film-baby-riggs.mp4",
    "poster": "/media/film-baby-riggs-poster.jpg",
    "cat": "Family",
    "title": "Pink or blue, we can't wait to meet you",
    "ratio": "9 / 16",
    "vimeo": "1251801776/84cde2a5e9"
  },
  {
    "type": "film",
    "src": "/media/film-testimonial.mp4",
    "poster": "/media/film-testimonial-poster.jpg",
    "cat": "Testimonial",
    "title": "builtbytash",
    "ratio": "9 / 16",
    "vimeo": "1251426655/aaa4b165de",
    "alsoIn": [
      "Business"
    ]
  },
  {
    "type": "film",
    "src": "/media/film-f45.mp4",
    "poster": "/media/film-f45-poster.jpg",
    "cat": "Sports",
    "alsoIn": [
      "Business"
    ],
    "title": "F45 social ad",
    "ratio": "9 / 16",
    "vimeo": "1251806547/7e9052891a"
  },
  {
    "type": "album",
    "src": "/albums/hella-bae-running-team-shoot/10.jpg",
    "cat": "Sports",
    "alsoIn": [
      "Headshots"
    ],
    "title": "hella bae running",
    "ratio": "3 / 2",
    "album": "hella-bae-running-team-shoot"
  },
  {
    "type": "album",
    "src": "/albums/mountain-view-volleyball-club/10.jpg",
    "cat": "Sports",
    "title": "Mountain View Volleyball Club",
    "ratio": "2 / 3",
    "album": "mountain-view-volleyball-club"
  },
  {
    "type": "film",
    "src": "/media/film-track-day.mp4",
    "poster": "/media/film-track-day-poster.jpg",
    "cat": "Sports",
    "title": "All gas, no brakes",
    "ratio": "9 / 16",
    "vimeo": "1251807531/2df3afa71b"
  },
  {
    "type": "film",
    "src": "/media/film-track-day-2.mp4",
    "poster": "/media/film-track-day-2-poster.jpg",
    "cat": "Drone",
    "alsoIn": [
      "Sports"
    ],
    "title": "Just getting warmed up",
    "ratio": "9 / 16",
    "vimeo": "1251808708/addc61973a"
  },
  {
    "type": "photo",
    "src": "/media/photo-travel.jpg",
    "cat": "Travel",
    "title": "Trainspotting in Tokyo",
    "ratio": "2 / 3"
  },
  {
    "type": "album",
    "src": "/albums/japan-2025/04.jpg",
    "cat": "Travel",
    "title": "Japan, pt. 1",
    "ratio": "2 / 3",
    "album": "japan-2025"
  },
  {
    "type": "album",
    "src": "/albums/iceland/is-11.jpg",
    "cat": "Travel",
    "title": "Iceland",
    "ratio": "2 / 3",
    "album": "iceland"
  },
  {
    "type": "album",
    "src": "/albums/chaithentic-product-shoot/01.jpg",
    "cat": "Business",
    "title": "Chaithentic",
    "ratio": "2 / 3",
    "album": "chaithentic-product-shoot"
  },
  {
    "type": "film",
    "src": "/media/film-business.mp4",
    "poster": "/media/film-business-poster.jpg",
    "cat": "Business",
    "title": "InHands Postoperative",
    "ratio": "9 / 16",
    "vimeo": "1251428145/6136b8f447"
  },
  {
    "type": "film",
    "src": "/media/film-michelle-alvin.mp4",
    "poster": "/media/film-michelle-alvin-poster.jpg",
    "cat": "Wedding",
    "title": "Michelle & Alvin",
    "ratio": "9 / 16",
    "vimeo": "1251494267/1a20830121"
  },
  {
    "type": "album",
    "src": "/albums/gladiator-repipe-team-shoot/01.jpg",
    "cat": "Business",
    "title": "Gladiator Repipe",
    "ratio": "2 / 3",
    "album": "gladiator-repipe-team-shoot"
  },
  {
    "type": "film",
    "src": "/media/film-travel.mp4",
    "poster": "/media/film-travel-poster.jpg",
    "cat": "Travel",
    "title": "Somewhere in Japan",
    "ratio": "9 / 16",
    "vimeo": "1251423007/3a917eecb7"
  },
  {
    "type": "album",
    "src": "/albums/skin-refine-medspa-team-shoot/01.jpg",
    "cat": "Business",
    "alsoIn": [
      "Headshots"
    ],
    "title": "Skin Refine Medspa",
    "ratio": "2 / 3",
    "album": "skin-refine-medspa-team-shoot"
  },
  {
    "type": "film",
    "src": "/media/film-studio-willow-glen.mp4",
    "poster": "/media/film-studio-willow-glen-poster.jpg",
    "cat": "Business",
    "title": "Studio Willow Glen",
    "ratio": "9 / 16",
    "vimeo": "1251415171/edf1829662"
  },
  {
    "type": "album",
    "src": "/albums/next-level-class-shoot/03.jpg",
    "cat": "Sports",
    "title": "Next Level Fitness class shoot",
    "ratio": "3 / 2",
    "album": "next-level-class-shoot",
    "alsoIn": [
      "Business"
    ]
  },
  {
    "type": "film",
    "src": "/media/film-yosemite.mp4",
    "poster": "/media/film-yosemite-poster.jpg",
    "cat": "Travel",
    "title": "Yosemite is where the wild whispers",
    "ratio": "9 / 16",
    "vimeo": "1251498267/c6045412f6"
  },
  {
    "type": "film",
    "src": "/media/film-illuminate.mp4",
    "poster": "/media/film-illuminate-poster.jpg",
    "cat": "Business",
    "title": "Illuminate Plastic Surgery",
    "ratio": "9 / 16",
    "vimeo": "1251496466/5c72fb62d8"
  },
  {
    "type": "photo",
    "src": "/media/photo-pet.jpg",
    "cat": "Pet",
    "title": "Beauford",
    "ratio": "3 / 2"
  }
];
