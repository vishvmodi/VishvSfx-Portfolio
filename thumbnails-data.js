/* ============================================================================
   VISHVSFX — THUMBNAIL CATALOG DATA
   ============================================================================
   HOW TO ADD OR UPDATE A THUMBNAIL:
   1. Drop your image file (e.g. "my-new-thumb.jpg") into this project folder.
   2. Copy one of the blocks below and paste it at the TOP (or bottom) of
      either PERSONAL_WORK (Selected Work) or CREATOR_WORK (Work With Streamers).
   3. Update `src`, `title`, `categoryLabel`, `sub`, `tags`, and `desc`.
      - Available filter `tags` for PERSONAL_WORK:
        'gaming' | 'horror' | 'story' | 'variety' | 'other'
      - Set `featured: true` to show it immediately before clicking "VIEW ALL PROJECTS",
        or `featured: false` to keep it in the expandable full archive.
   4. Save this file and refresh your browser. All counters, filters, lightbox
      previews, and the moving 3D background grid update automatically!
   ============================================================================ */

// 01. SELECTED WORK — PERSONAL & GAME SHOWCASE
const PERSONAL_WORK = [
    {
    src: 'phantom_blade_3_4k_gradient.png',
    title: 'Phantom Blade 2',
    categoryLabel: 'Story Games',
    sub: 'Action RPG',
    tags: ['gaming', 'story'],
    featured: true,
    desc: 'Dramatic boss-scale framing with warm ember highlights and crisp subject separation.'
  },
  {
    src: 'Resident Evil Requiem1 4k.jpg',
    title: 'Resident Evil Requiem',
    categoryLabel: 'Horror Gaming',
    sub: 'Survival Horror',
    tags: ['gaming', 'horror'],
    featured: true,
    desc: 'Tense horror lighting with controlled shadow depth and eerie focal contrast.'
  },
  {
    src: 'thumb1.jpg',
    title: 'Ghost of Tsushima',
    categoryLabel: 'Story Games',
    sub: 'Samurai Adventure',
    tags: ['gaming', 'story'],
    featured: true,
    desc: 'Cinematic swordplay silhouette balanced with high-contrast atmospheric grading.'
  },
  {
    src: 'RDR2 new 4k quality.jpg',
    title: 'Red Dead Redemption 2',
    categoryLabel: 'Story Games',
    sub: 'Story Campaign',
    tags: ['gaming', 'story'],
    featured: true,
    desc: 'Western key-art composition built around strong focal lighting and clean readability.'
  },
  {
    src: 'God of war variation2 4k gradient.jpg',
    title: 'God of War',
    categoryLabel: 'Story Games',
    sub: 'Mythic Action',
    tags: ['gaming', 'story'],
    featured: true,
    desc: 'Bold warm-to-cool contrast highlighting character intensity at small feed sizes.'
  },
  {
    src: 'last of us gradient2.jpg',
    title: 'The Last of Us Part I',
    categoryLabel: 'Story Games',
    sub: 'Story Series',
    tags: ['gaming', 'story'],
    featured: true,
    desc: 'Moody narrative portrait with atmospheric color separation.'
  },
  {
    src: 'COD MW4 1.jpg',
    title: 'COD MW4 Concept',
    categoryLabel: 'Variety Gaming',
    sub: 'FPS Action',
    tags: ['gaming', 'variety'],
    featured: true,
    desc: 'Tactical military grading with punchy rim lights and clear focal subject.'
  },
  {
    src: 'black myth wukong 2.jpg',
    title: 'Black Myth: Wukong',
    categoryLabel: 'Story Games',
    sub: 'Action RPG',
    tags: ['gaming', 'story'],
    featured: true,
    desc: 'Dramatic boss-scale framing with warm ember highlights and crisp subject separation.'
  },
  {
    src: 'gta5 heist.jpg',
    title: 'GTA V Heist Live',
    categoryLabel: 'Variety Gaming',
    sub: 'Heist Stream',
    tags: ['gaming', 'variety'],
    featured: true,
    desc: 'Action-focused heist packaging built to convey stakes and team energy.'
  },
  {
    src: 'wuchang live final polished 4k non gradient.jpg',
    title: 'Wuchang: Fallen Feathers',
    categoryLabel: 'Story Games',
    sub: 'Action Stream',
    tags: ['gaming', 'story'],
    featured: true,
    desc: 'High-clarity dark fantasy key visual with balanced foreground lighting.'
  },
  {
    src: 'phantom blade 4k improved.jpg',
    title: 'Phantom Blade',
    categoryLabel: 'Story Games',
    sub: 'Action Showcase',
    tags: ['gaming', 'story'],
    featured: true,
    desc: 'Sharp rim lighting and blade motion emphasis for fast-paced combat videos.'
  },
  {
    src: 'granny balloon escape2.jpg',
    title: 'Granny Chapter 3 Escape',
    categoryLabel: 'Horror Gaming',
    sub: 'Indie Horror',
    tags: ['gaming', 'horror'],
    featured: true,
    desc: 'Clear horror escape storytelling designed to stand out on mobile feeds.'
  },
  {
    src: 'chill stream 4k.jpg',
    title: 'Chill Stream',
    categoryLabel: 'Other Projects',
    sub: 'Livestream',
    tags: ['gaming', 'other'],
    featured: true,
    desc: 'Atmospheric evening stream visual balancing cozy lighting and clean focus.'
  },
  {
    src: 'last of us 4 gradient.jpg',
    title: 'The Last of Us — Alternate',
    categoryLabel: 'Story Games',
    sub: 'Story Series',
    tags: ['gaming', 'story'],
    featured: false,
    desc: 'Alternate dramatic framing focused on emotional tension and survival mood.'
  },
  {
    src: 'rdr2 2 4k gradient.jpg',
    title: 'RDR2 Chaos',
    categoryLabel: 'Story Games',
    sub: 'Chaotic Gameplay',
    tags: ['gaming', 'story'],
    featured: false,
    desc: 'High-energy action composition designed to communicate mayhem at a glance.'
  },
  {
    src: 'thumb6.jpg',
    title: 'Red Dead Redemption 2 Live',
    categoryLabel: 'Story Games',
    sub: 'Live Action',
    tags: ['gaming', 'story'],
    featured: false,
    desc: 'Dynamic outlaw gunfight framing built for high-energy livestream packaging.'
  },
  {
    src: 'Resident Evil Requiem2 4k.jpg',
    title: 'Resident Evil Requiem — Alt',
    categoryLabel: 'Horror Gaming',
    sub: 'Survival Horror',
    tags: ['gaming', 'horror'],
    featured: false,
    desc: 'Alternate horror composition emphasizing dread and atmospheric fog.'
  },
  {
    src: 'thumb4.jpg',
    title: 'Minecraft Horror',
    categoryLabel: 'Horror Gaming',
    sub: 'Minecraft Survival',
    tags: ['gaming', 'horror', 'variety'],
    featured: false,
    desc: 'Dark Minecraft horror composition pairing glowing threat cues with strong depth.'
  },
  {
    src: 'gta v bank looting 2.jpg',
    title: 'GTA V — Maze Bank Heist',
    categoryLabel: 'Variety Gaming',
    sub: 'Heist Showcase',
    tags: ['gaming', 'variety'],
    featured: false,
    desc: 'Explosive Maze Bank raid composition pairing expressive portrait cutout with aerial action.'
  },
  {
    src: 'gta v looting bank for gta 6 final.jpg',
    title: 'GTA V Casino to GTA 6',
    categoryLabel: 'Variety Gaming',
    sub: 'GTA Concept',
    tags: ['gaming', 'variety'],
    featured: false,
    desc: 'High-impact GTA storyline hook combining bold focal typography with expressive subject.'
  },
  {
    src: 'GTA 6.jpg',
    title: 'GTA VI — Absolute Cinema',
    categoryLabel: 'Variety Gaming',
    sub: 'Variety Gaming',
    tags: ['gaming', 'variety'],
    featured: false,
    desc: 'High-energy reaction and open-world skyline framing engineered for maximum curiosity.'
  },
  {
    src: 'storymode.png',
    title: 'Forza Horizon 5 — BMW',
    categoryLabel: 'Variety Gaming',
    sub: 'Racing Gameplay',
    tags: ['gaming', 'variety'],
    featured: false,
    desc: 'Speed-focused racing thumbnail blending tire smoke motion with bold reaction framing.'
  },
  {
    src: 'thumb5.jpg',
    title: 'Valorant Live',
    categoryLabel: 'Variety Gaming',
    sub: 'Tactical Shooter',
    tags: ['gaming', 'variety'],
    featured: false,
    desc: 'Crisp agent framing and high-impact shooter color balance.'
  },
  {
    src: 'COD MW4 3.jpg',
    title: 'COD MW4 — Variation',
    categoryLabel: 'Variety Gaming',
    sub: 'FPS Action',
    tags: ['gaming', 'variety'],
    featured: false,
    desc: 'Alternate Call of Duty composition balancing smoke, sparks, and character detail.'
  },
  {
    src: 'Birthday live stream.jpg',
    title: 'Birthday Live Stream',
    categoryLabel: 'Other Projects',
    sub: 'Special Livestream',
    tags: ['gaming', 'other'],
    featured: false,
    desc: 'Celebratory stream packaging with warm highlights and expressive framing.'
  },
  {
    src: 'Ganesh Chaturthi 3k.jpg',
    title: 'Ganesh Chaturthi Special',
    categoryLabel: 'Other Projects',
    sub: 'Festive Stream',
    tags: ['gaming', 'other'],
    featured: false,
    desc: 'Rich festive gold and ember palette crafted for a special livestream event.'
  },
  {
    src: 'grany_ufo2 (1).png',
    title: 'Horror Gaming',
    categoryLabel: 'Horror',
    sub: 'Horror',
    tags: ['gaming', 'horror'],
    featured: true,
    desc: 'Tense horror lighting with controlled shadow depth and eerie focal contrast pop.'
  },
];

// 02. WORK WITH STREAMERS — CLIENT COMMISSIONS
const CREATOR_WORK = [
  {
    src: 'sabrina 1.jpg',
    title: 'Sabrina Gaming',
    categoryLabel: 'Streamer Commission',
    sub: 'Creator Thumbnail',
    desc: 'Custom thumbnail designed for Sabrina Gaming with expressive lighting and clean framing.'
  },
  {
    src: 'thumb2.jpg',
    title: 'NixyExE',
    categoryLabel: 'Streamer Commission',
    sub: 'Live Stream',
    desc: 'Stream thumbnail crafted for NixyExE with bold contrast and instant feed readability.'
  },
  {
    src: 'thumb7.jpg',
    title: 'Bittu X Live',
    categoryLabel: 'Streamer Commission',
    sub: 'Free Fire Guild Test',
    desc: 'Competitive gaming stream visual built for Bittu X Live.'
  },
  {
    src: 'Lavenizz.jpg',
    title: 'Lavenizz',
    categoryLabel: 'Streamer Commission',
    sub: 'Creator Thumbnail',
    desc: 'Creator thumbnail focused on clean retouching and expressive subject lighting.'
  },
  {
    src: 'kapable gaming.jpg',
    title: 'Kapable Gaming',
    categoryLabel: 'Streamer Commission',
    sub: 'Gaming Stream',
    desc: 'Stream thumbnail crafted for Kapable Gaming with sharp cutouts and vibrant lighting.'
  },
  {
    src: 'kapable gaming Bhangarh.png',
    title: 'Kapable Gaming — Bhangarh',
    categoryLabel: 'Horror Stream',
    sub: 'Horror Stream',
    desc: 'Haunted location horror thumbnail blending creator reaction with eerie atmosphere.'
  },
  {
    src: 'rules haryanvi BMW reworked 2.jpg',
    title: 'Rules Haryanvi',
    categoryLabel: 'GTA V Automotive',
    sub: 'GTA V Automotive',
    desc: 'Custom automotive GTA V thumbnail designed for creator Rules Haryanvi.'
  },
  {
    src: 'divya valo.jpg',
    title: 'DivyaXE',
    categoryLabel: 'Valorant Stream',
    sub: 'Valorant Stream',
    desc: 'Designed for DivyaXE, blending streamer personality seamlessly with Valorant key art.'
  },
  {
    src: 'maomaoyt aesthetic thumbnail2.jpg',
    title: 'MaomaoYT — Feature',
    categoryLabel: 'Aesthetic Thumbnail',
    sub: 'Aesthetic Thumbnail',
    desc: 'Stylized aesthetic gaming thumbnail designed for MaomaoYT.'
  },
  {
    src: 'maomaoyt aesthetic thumbnail.jpg',
    title: 'MaomaoYT — Concept',
    categoryLabel: 'Aesthetic Thumbnail',
    sub: 'Aesthetic Thumbnail',
    desc: 'Clean visual hierarchy and soft color polish for MaomaoYT.'
  },
  {
    src: 'maomaoyt thumbnail1.jpg',
    title: 'MaomaoYT — Showcase',
    categoryLabel: 'Streamer Commission',
    sub: 'Creator Thumbnail',
    desc: 'Featured thumbnail collaboration designed for MaomaoYT.'
  },
  {
    src: 'ayushi sekiro 4k without watermark.jpg',
    title: 'AayushiVerse',
    categoryLabel: 'Sekiro Gameplay',
    sub: 'Sekiro Gameplay',
    desc: 'Designed for AayushiVerse, blending creator expression with Sekiro combat atmosphere.'
  },
  {
    src: 'c wheat cod mw 4 4k.jpg',
    title: 'c-wheatonceagain',
    categoryLabel: 'COD MW4',
    sub: 'COD MW4',
    desc: 'Custom FPS thumbnail created for creator c-wheatonceagain.'
  },
  {
    src: 'biryani spices 4k.jpg',
    title: 'Reaction Thumbnail',
    categoryLabel: 'Creator Reaction',
    sub: 'Creator Reaction',
    desc: 'Expressive reaction retouching with crisp subject separation and color pop.'
  }
];
