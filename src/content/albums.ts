// Photo albums. Each one gets its own page at /gallery/<slug> and a tile in the main gallery.
// Photos live in public/albums/<slug>/, resized to 2400px on the long edge with metadata stripped.

export type AlbumPhoto = { src: string; w: number; h: number; alt: string };
export type Album = {
  slug: string;
  title: string;
  cat: string;
  /** Extra categories the album also shows up under. */
  alsoIn?: string[];
  /** Index into photos for the gallery tile and share image. */
  cover: number;
  intro?: string;
  photos: AlbumPhoto[];
};

const p = (slug: string, file: string, alt: string, w = 1600, h = 2400): AlbumPhoto => ({ src: `/albums/${slug}/${file}`, w, h, alt });

const NL = 'next-level-team-shoot';
const NC = 'next-level-class-shoot';
const SF = 'shah-family-shoot';
const CH = 'chaithentic-product-shoot';
const GR = 'gladiator-repipe-team-shoot';
const SR = 'skin-refine-medspa-team-shoot';
const HB = 'hella-bae-running-team-shoot';
const AV = 'academy-volleyball';
const XM = 'ximena-michael';
const MV = 'mountain-view-volleyball-club';
const JP = 'japan-2025';
const IS = 'iceland';

export const ALBUMS: Album[] = [
  {
    slug: NL,
    title: 'Next Level Fitness team shoot',
    cat: 'Headshots',
    alsoIn: ['Business'],
    cover: 6,
    intro: 'Marking a new era for the small business gym.',
    photos: [
      p(NL, '01.jpg', 'Coach Kaleb smiling with arms crossed under the Next Level sign'),
      p(NL, '02.jpg', 'Coach Miguel smiling, arms crossed'),
      p(NL, '03.jpg', 'Coach Ryan in a cap with arms crossed in front of the squat racks'),
      p(NL, '04.jpg', 'Coach Taylor in a red headband smiling, arms crossed'),
      p(NL, '05.jpg', 'Taylor flexing and sticking his tongue out'),
      p(NL, '06.jpg', 'Sarah and Taylor laughing together under the sign'),
      p(NL, '07.jpg', 'Sarah riding piggyback on Taylor, both laughing'),
      p(NL, '08.jpg', 'Sarah smiling with arms crossed'),
      p(NL, '09.jpg', 'Coach Kelvin standing tall with arms at his sides'),
      p(NL, '10.jpg', 'Coach Angie smiling, arms crossed'),
    ],
  },
  {
    slug: NC,
    title: 'Next Level Fitness class shoot',
    cat: 'Sports',
    alsoIn: ['Business'],
    cover: 2,
    intro: 'Action shots of a typical Next Level Fitness class.',
    photos: [
      p(NC, '01.jpg', 'Member in a red top pulling a resistance band'),
      p(NC, '02.jpg', 'Leg raised high in a banded hamstring stretch'),
      p(NC, '03.jpg', 'Wide shot of a member squatting under the Next Level sign', 2400, 1600),
      p(NC, '04.jpg', 'Coach cheering on a member mid-set with dumbbells'),
      p(NC, '05.jpg', 'Coach sparring with a member in a blue set'),
      p(NC, '06.jpg', 'Member gripping a loaded barbell'),
      p(NC, '07.jpg', 'Member pressing a weight plate overhead'),
      p(NC, '08.jpg', 'Sarah smiling while coaching a member'),
      p(NC, '09.jpg', 'Taylor coaching a member through a dumbbell bench press'),
      p(NC, '10.jpg', 'Member working through a cable exercise'),
      p(NC, '11.jpg', 'Taylor coaching a member through a squat'),
      p(NC, '12.jpg', 'Member squatting a barbell as a coach looks on'),
      p(NC, '13.jpg', 'Member pressing overhead under the Next Level sign'),
      p(NC, '14.jpg', 'Coach watching a member on the bench'),
    ],
  },
  {
    slug: SF,
    title: 'The Shah family',
    cat: 'Family',
    cover: 0,
    intro: 'The Shah family takes family photos every year for Christmas. This year was no different.',
    photos: [
      p(SF, '01.jpg', "The Shah family on a wooden footbridge, the dog in Dad's arms", 2400, 1600),
      p(SF, '02.jpg', "Dad laughing with the dog as the family gathers close", 2400, 1600),
      p(SF, '03.jpg', "The family walking the footbridge with the dog on a leash"),
      p(SF, '04.jpg', "The family sitting on the bridge railing"),
      p(SF, '05.jpg', "The son sitting on the bridge railing"),
      p(SF, '06.jpg', "The son standing on the bridge, arms crossed"),
      p(SF, '07.jpg', "The daughter leaning against the bridge frame, smiling"),
      p(SF, '08.jpg', "The daughter leaning on the railing in a striped sweater", 2400, 1600),
      p(SF, '09.jpg', "The daughter smiling with arms crossed"),
      p(SF, '10.jpg', "Mom hugging the daughter from behind"),
      p(SF, '11.jpg', "The family walking away across the bridge into the sun", 2400, 1600),
    ],
  },
  {
    slug: CH,
    title: 'Chaithentic',
    cat: 'Business',
    cover: 0,
    intro: 'Did you know it’s just “chai”? Not “chai tea.” In Hindi, chai means “tea.”',
    photos: [
      p(CH, '01.jpg', "Hot chai poured from a glass pot into a cup against a blue backdrop"),
      p(CH, '02.jpg', "A hand lifting a square of chai cake from a stack on a cake stand"),
      p(CH, '03.jpg', "Squares of chai cake on a marble board with rosemary and lavender", 2400, 1600),
      p(CH, '04.jpg', "A cup of chai on a saucer surrounded by bowls of whole spices", 2400, 1600),
      p(CH, '05.jpg', "Cardamom pods and loose tea spilling from a white tin onto blue velvet"),
      p(CH, '06.jpg', "Bowls of loose chai, cardamom, cloves, and sugar on blue velvet", 2400, 1600),
    ],
  },
  {
    slug: GR,
    title: 'Gladiator Repipe',
    cat: 'Business',
    cover: 0,
    intro: 'The modern day gladiator for all your plumbing needs.',
    photos: [
      p(GR, '01.jpg', "Plumber feeding a hose down a sewer cleanout beside an orange jetter"),
      p(GR, '02.jpg', "Plumber smiling as he brazes copper pipe with a torch"),
      p(GR, '03.jpg', "Team member walking across the yard toward the Gladiator Repipe vans", 2400, 1600),
      p(GR, '04.jpg', "The green Gladiator Repipe van fleet parked under the carport", 2400, 1600),
      p(GR, '05.jpg', "Close-up of a van door: Plumbing Excellence, All In One Place, with a Diamond Certified badge", 2400, 1600),
      p(GR, '06.jpg', "Two plumbers servicing a wall-mounted tankless water heater", 2400, 1600),
      p(GR, '07.jpg', "Office team member smiling on the phone at her desk"),
      p(GR, '08.jpg', "Technician in the driver\u2019s seat of a Gladiator Repipe van"),
      p(GR, '09.jpg', "The team in a morning meeting at the whiteboard", 2400, 1600),
      p(GR, '10.jpg', "The full Gladiator Repipe team in front of the vans", 2400, 1600),
    ],
  },
  {
    slug: SR,
    title: 'Skin Refine Medspa',
    cat: 'Business',
    alsoIn: ['Headshots'],
    cover: 0,
    intro: 'Aestheticians deserve to be highlighted, too.',
    photos: [
      p(SR, '01.jpg', "Aesthetician with long curls against a blue velvet backdrop"),
      p(SR, '02.jpg', "Aesthetician in scrubs seated in a velvet chair"),
      p(SR, '03.jpg', "Aesthetician in a black turtleneck seated in a velvet chair"),
      p(SR, '04.jpg', "Aesthetician smiling against the blue backdrop"),
      p(SR, '05.jpg', "Aesthetician smiling in a dark button-up"),
      p(SR, '06.jpg', "Aesthetician in a black blazer seated in a velvet chair"),
      p(SR, '07.jpg', "Aesthetician smiling, seated in a velvet chair"),
    ],
  },
  {
    slug: HB,
    title: 'hella bae running',
    cat: 'Sports',
    alsoIn: ['Headshots'],
    cover: 9,
    intro: 'Hella running for hella bae.',
    photos: [
      p(HB, '01.jpg', "Runner in a cap smiling in front of the Palace of Fine Arts colonnade"),
      p(HB, '02.jpg', "Runner smiling with arms crossed at the Palace of Fine Arts"),
      p(HB, '03.jpg', "Runner smiling with hands on hips at the Palace of Fine Arts"),
      p(HB, '04.jpg', "Runner in a hella bae running tee smiling at the colonnade"),
      p(HB, '05.jpg', "Runner in a hella bae running tank, hand on hip"),
      p(HB, '06.jpg', "Runner smiling with hands clasped in front of the columns"),
      p(HB, '07.jpg', "Runner smiling with arms crossed in front of the columns"),
      p(HB, '08.jpg', "The hella bae running crew posed in two rows at the colonnade", 2400, 1600),
      p(HB, '09.jpg', "Six crew members arm in arm at the Palace of Fine Arts", 2400, 1600),
      p(HB, '10.jpg', "The crew holding the hella bae running banner with the Golden Gate Bridge behind", 2400, 1600),
      p(HB, '11.jpg', "Runner mid-stride on a tree-lined path"),
      p(HB, '12.jpg', "Runner striding along the road by the bay"),
      p(HB, '13.jpg', "Black-and-white shot of a runner passing the lagoon", 2400, 1500),
      p(HB, '14.jpg', "The crew running together along a curving path", 2400, 1600),
      p(HB, '15.jpg', "Runners closing in on the camera along the path", 2400, 1600),
    ],
  },
  {
    slug: AV,
    title: 'Academy Volleyball',
    cat: 'Sports',
    cover: 4,
    intro: 'Building champions for life.',
    photos: [
      p(AV, '01.jpg', "Player holding the ball, ready to serve", 2400, 1600),
      p(AV, '02.jpg', "Player rising for a tip at the net"),
      p(AV, '03.jpg', "Teammates walking back to position between points"),
      p(AV, '04.jpg', "Player jumping into an overhand serve"),
      p(AV, '05.jpg', "Player tossing the ball to serve"),
      p(AV, '06.jpg', "Both teams lined up along the end line before the match", 2400, 1600),
      p(AV, '07.jpg', "The bench cheering on their teammates"),
      p(AV, '08.jpg', "Players high-fiving coaches as they come off the court"),
      p(AV, '09.jpg', "The team celebrating a point in a huddle", 2400, 1600),
      p(AV, '10.jpg', "The team crouched in a huddle between sets", 2400, 1600),
      p(AV, '11.jpg', "Player tossing the ball for a serve"),
      p(AV, '12.jpg', "Player low in a ready position, waiting for the serve"),
      p(AV, '13.jpg', "Two teammates holding hands before a rally"),
      p(AV, '14.jpg', "Player tracking the ball high toward the ceiling"),
      p(AV, '15.jpg', "Three teammates linking hands on the court", 2400, 1600),
      p(AV, '16.jpg', "Player tossing the ball to serve in front of the bleachers"),
      p(AV, '17.jpg', "Teammates celebrating as they run back onto the court"),
      p(AV, '18.jpg', "Player leaping into a jump serve"),
      p(AV, '19.jpg', "Teammates screaming with excitement after a point"),
      p(AV, '20.jpg', "Player number 11 resting with hands on her hips"),
    ],
  },
  {
    slug: XM,
    title: 'Ximena & Michael',
    cat: 'Wedding',
    cover: 12,
    intro: "Who doesn't love love?",
    photos: [
      p(XM, '01.jpg', "Ximena and Michael walking toward an arched doorway in San Francisco City Hall"),
      p(XM, '02.jpg', "Carved stone archway and hanging lantern inside City Hall"),
      p(XM, '03.jpg', "Ximena and Michael crossing the marble rotunda floor, seen from above"),
      p(XM, '04.jpg', "Close-up of the crystal hairpiece in Ximena’s hair"),
      p(XM, '05.jpg', "Ximena’s hand with her ring and gold watch resting on Michael’s arm"),
      p(XM, '06.jpg', "The officiant smiling at Ximena and Michael under the rotunda dome"),
      p(XM, '07.jpg', "Ximena and Michael holding hands as they exchange vows"),
      p(XM, '08.jpg', "Ximena and Michael sharing their first kiss as newlyweds"),
      p(XM, '09.jpg', "A family member hugging Ximena after the ceremony"),
      p(XM, '10.jpg', "Ximena and Michael with their families in the rotunda", 2400, 1600),
      p(XM, '11.jpg', "Ximena and Michael laughing as they walk down the hallway, in black and white"),
      p(XM, '12.jpg', "Ximena and Michael smiling at each other behind the blue and white bouquet"),
      p(XM, '13.jpg', "Ximena and Michael walking down the grand staircase at San Francisco City Hall"),
      p(XM, '14.jpg', "Ximena and Michael holding hands on the grand staircase"),
      p(XM, '15.jpg', "Michael dipping Ximena for a kiss in a wood-paneled elevator"),
      p(XM, '16.jpg', "Ximena adjusting her veil in the wind at the Palace of Fine Arts"),
      p(XM, '17.jpg', "Ximena and Michael at the Palace of Fine Arts, her veil sweeping behind her"),
    ],
  },
  {
    slug: MV,
    title: 'Mountain View Volleyball Club',
    cat: 'Sports',
    cover: 9,
    intro: 'Teamwork makes the dream work.',
    photos: [
      p(MV, '01.jpg', "Player diving across the floor to dig the ball", 2400, 1600),
      p(MV, '02.jpg', "Player leaping to attack at the net as two opponents go up to block", 2400, 1600),
      p(MV, '03.jpg', "Teammates high-fiving between points"),
      p(MV, '04.jpg', "Player holding the ball at the end line, ready to serve"),
      p(MV, '05.jpg', "Teammates hugging to celebrate a point", 2400, 1600),
      p(MV, '06.jpg', "Players set in position as a teammate calls out the play"),
      p(MV, '07.jpg', "Player number 18 tossing the ball to serve"),
      p(MV, '08.jpg', "The team huddled together between points", 2400, 1600),
      p(MV, '09.jpg', "Players spread across the court during a rally"),
      p(MV, '10.jpg', "Player cheering on her teammates from the sideline"),
    ],
  },
  {
    slug: JP,
    title: 'Japan, pt. 1',
    cat: 'Travel',
    cover: 3,
    intro: 'Arigatou gozaimashita.',
    photos: [
      p(JP, '01.jpg', "Kelvin reading a newspaper in the middle of the Shibuya scramble as the crowd blurs past"),
      p(JP, '02.jpg', "Shibuya Crossing from above in the rain, umbrellas streaking across the crosswalks"),
      p(JP, '03.jpg', "The Hachiko statue outside Shibuya Station"),
      p(JP, '04.jpg', "Kelvin’s wife buying a drink from a blue Asahi Calpis vending machine on a Tokyo side street"),
      p(JP, '05.jpg', "A green bicycle parked against a dark tiled wall beside a red trattoria sign in Tokyo", 2400, 1600),
      p(JP, '06.jpg', "Kelvin holding the strings of a painted Pokémon balloon mural"),
      p(JP, '07.jpg', "Pikachu plush chefs in the window display of the Pokémon Cafe"),
      p(JP, '08.jpg', "Two hands toasting Kith Treats soft serve on a park lawn at sunset"),
      p(JP, '09.jpg', "The glowing crepe display at Sweet Palace in Harajuku"),
      p(JP, '10.jpg', "Neon signs lighting up a kebab and fruit candy corner in Harajuku at night", 2400, 1600),
      p(JP, '11.jpg', "Kelvin’s wife riding a train with green velvet seats", 2400, 1600),
      p(JP, '12.jpg', "A Namco arcade building covered in bold karaoke and gashapon signs"),
      p(JP, '13.jpg', "Kelvin’s wife looking up through a bamboo grove in Kyoto"),
      p(JP, '14.jpg', "The vermilion gate tower at Fushimi Inari Shrine against a clear blue sky", 2400, 1600),
      p(JP, '15.jpg', "Kelvin’s wife walking through the torii gates at Fushimi Inari"),
      p(JP, '16.jpg', "The Asahi Super Dry billboard glowing over Dotonbori at dusk"),
      p(JP, '17.jpg', "Kelvin’s wife walking down a lantern-lit alley in Osaka at night"),
      p(JP, '18.jpg', "A packed covered shopping street in Osaka under a green traffic light"),
    ],
  },
  {
    slug: IS,
    title: 'Iceland',
    cat: 'Travel',
    cover: 9,
    intro: 'You can’t spell “Iceland” without “ice.”',
    photos: [
      p(IS, '01.jpg', "An empty road curving between snowy mountains and the coast", 2400, 1600),
      p(IS, '02.jpg', "A couple bundled up on the black sand beach at Reynisfjara, sea stacks behind them"),
      p(IS, '03.jpg', "A traveler in a beanie leaning on a white 4x4 below a snowy mountain"),
      p(IS, '04.jpg', "Gullfoss waterfall half frozen in a snowy canyon", 2400, 1600),
      p(IS, '05.jpg', "A traveler flying a drone on a frosty path, in black and white", 2400, 1600),
      p(IS, '06.jpg', "Colorful houses with snowy roofs in Reykjavik under a blue sky"),
      p(IS, '07.jpg', "Hallgrímskirkja church and the Leif Erikson statue, in black and white"),
      p(IS, '08.jpg', "A dark timber lodge on a snowy hillside as the sun breaks through", 2400, 1600),
      p(IS, '09.jpg', "Loaves of fresh bread on a counter in a greenhouse restaurant", 2400, 1600),
      p(IS, '10.jpg', "A Baldursgata street sign in Reykjavik, in black and white"),
      p(IS, '11.jpg', "A window at The Retreat at Blue Lagoon looking out on snow, lava rock, and milky blue water"),
      p(IS, '12.jpg', "A snowy parking lot at dusk beside a glowing greenhouse", 2400, 1600),
      p(IS, '13.jpg', "A frozen waterfall and icy pool in a rocky gorge", 2400, 1600),
      p(IS, '14.jpg', "Swimming in the milky blue water of the Blue Lagoon"),
    ],
  },
];

export const getAlbum = (slug: string) => ALBUMS.find((a) => a.slug === slug);
