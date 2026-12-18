/* ============================================================================
   VISHV SFX — THUMBNAIL CATALOG & CASE STUDY DATA (WATERMARKED DERIVATIVES)
   ============================================================================
   IMPORTANT:
   - All public preview images use permanent watermarked WebP files inside
     `assets/watermarked/`. Never reference clean original source files here.
   - To add a new thumbnail:
     1. Generate its watermarked WebP in `assets/watermarked/`.
     2. Add an entry to PERSONAL_WORK or CREATOR_WORK below.
     3. Optional: include a `caseStudy` object (with `referenceSrc`, `process`,
        `decisions`, `result`, and verified `clientFeedback` / `verifiedMetrics`
        if available — never fabricate metrics or feedback).
   ============================================================================ */

// Watermarked Before & After Transformation Pairs
const BEFORE_AFTER_CASES = [
  {
    id: 'wuchang',
    title: 'Wuchang: Fallen Feathers — Livestream Redesign',
    beforeSrc: 'assets/watermarked/1-before.webp',
    afterSrc: 'assets/watermarked/1-after.webp',
    caption: 'Raw studio cutout transformed into atmospheric dark-fantasy live packaging.'
  },
  {
    id: 'phantom-blade',
    title: 'Phantom Blade 0 — Cutout to Key Art',
    beforeSrc: 'assets/watermarked/2-before.webp',
    afterSrc: 'assets/watermarked/phantom-blade-2-4k-gradient.webp',
    caption: 'Raw creator expression composited into fiery samurai armor, steel blade, and rim lighting.'
  }
];

// 01. SELECTED WORK — PERSONAL & GAME SHOWCASE (27)
const PERSONAL_WORK = [
  {
    id: 'phantom-blade-2',
    src: 'assets/watermarked/phantom-blade-3-4k-gradient.webp',
    title: 'Phantom Blade 2',
    categoryLabel: 'Story Games',
    sub: 'Action RPG',
    tags: ['gaming', 'story'],
    featured: true,
    desc: 'Dramatic boss-scale framing with warm ember highlights and crisp subject separation.',
    caseStudy: {
      referenceSrc: 'assets/watermarked/2-before.webp',
      process:
        'Started from a raw creator portrait cutout, blocked the samurai straw hat and burning village backdrop, then built layered flame rim-lights and steel blade reflections.',
      decisions:
        'Kept the creator expression large and centered for mobile feed readability while placing the glowing katana diagonally to guide the eye toward the title.',
      result:
        'High-contrast story action packaging that reads clearly at both desktop hero size and small mobile feed thumbnails.'
    }
  },
  {
    id: 'resident-evil-requiem',
    src: 'assets/watermarked/resident-evil-requiem1-4k.webp',
    title: 'Resident Evil Requiem',
    categoryLabel: 'Horror Gaming',
    sub: 'Survival Horror',
    tags: ['gaming', 'horror'],
    featured: true,
    desc: 'Tense horror lighting with controlled shadow depth and eerie focal contrast.',
    caseStudy: {
      process:
        'Balanced foreground expressive reaction with a reaching horror figure emerging from cold stone archway shadows.',
      decisions:
        'Used warm candlelight behind the creator to separate them from the desaturated slate-blue corridor and reaching hand.',
      result:
        'Immediate tension and curiosity hook suited for survival-horror gameplay uploads.'
    }
  },
  {
    id: 'ghost-of-tsushima',
    src: 'assets/watermarked/thumb1.webp',
    title: 'Ghost of Tsushima',
    categoryLabel: 'Story Games',
    sub: 'Samurai Adventure',
    tags: ['gaming', 'story'],
    featured: true,
    desc: 'Cinematic swordplay silhouette balanced with high-contrast atmospheric grading.'
  },
  {
    id: 'red-dead-redemption-2',
    src: 'assets/watermarked/rdr2-new-4k-quality.webp',
    title: 'Red Dead Redemption 2',
    categoryLabel: 'Story Games',
    sub: 'Story Campaign',
    tags: ['gaming', 'story'],
    featured: true,
    desc: 'Western key-art composition built around strong focal lighting and clean readability.'
  },
  {
    id: 'god-of-war',
    src: 'assets/watermarked/god-of-war-variation2-4k-gradient.webp',
    title: 'God of War',
    categoryLabel: 'Story Games',
    sub: 'Mythic Action',
    tags: ['gaming', 'story'],
    featured: true,
    desc: 'Bold warm-to-cool contrast highlighting character intensity at small feed sizes.'
  },
  {
    id: 'the-last-of-us-part-i',
    src: 'assets/watermarked/last-of-us-gradient2.webp',
    title: 'The Last of Us Part I',
    categoryLabel: 'Story Games',
    sub: 'Story Series',
    tags: ['gaming', 'story'],
    featured: true,
    desc: 'Moody narrative portrait with atmospheric color separation.'
  },
  {
    id: 'cod-mw4-concept',
    src: 'assets/watermarked/cod-mw4-1.webp',
    title: 'COD MW4 Concept',
    categoryLabel: 'Variety Gaming',
    sub: 'FPS Action',
    tags: ['gaming', 'variety'],
    featured: true,
    desc: 'Tactical military grading with punchy rim lights and clear focal subject.'
  },
  {
    id: 'black-myth-wukong',
    src: 'assets/watermarked/black-myth-wukong-2.webp',
    title: 'Black Myth: Wukong',
    categoryLabel: 'Story Games',
    sub: 'Action RPG',
    tags: ['gaming', 'story'],
    featured: true,
    desc: 'Dramatic boss-scale framing with warm ember highlights and crisp subject separation.'
  },
  {
    id: 'gta-v-heist-live',
    src: 'assets/watermarked/gta5-heist.webp',
    title: 'GTA V Heist Live',
    categoryLabel: 'Variety Gaming',
    sub: 'Heist Stream',
    tags: ['gaming', 'variety'],
    featured: true,
    desc: 'Action-focused heist packaging built to convey stakes and team energy.'
  },
  {
    id: 'wuchang-fallen-feathers',
    src: 'assets/watermarked/wuchang-live-final-polished-4k-non-gradient.webp',
    title: 'Wuchang: Fallen Feathers',
    categoryLabel: 'Story Games',
    sub: 'Action Stream',
    tags: ['gaming', 'story'],
    featured: true,
    desc: 'High-clarity dark fantasy key visual with balanced foreground lighting.',
    caseStudy: {
      referenceSrc: 'assets/watermarked/1-before.webp',
      process:
        'Combined raw studio portrait armor compositing with warm lantern atmosphere, steel katana highlights, and crisp LIVE stream framing.',
      decisions:
        'Matched warm rim lighting across both characters to unify the foreground subject and background heroine.',
      result:
        'Clean, balanced live stream thumbnail with strong focal hierarchy.'
    }
  },
  {
    id: 'phantom-blade',
    src: 'assets/watermarked/phantom-blade-4k-improved.webp',
    title: 'Phantom Blade',
    categoryLabel: 'Story Games',
    sub: 'Action Showcase',
    tags: ['gaming', 'story'],
    featured: true,
    desc: 'Sharp rim lighting and blade motion emphasis for fast-paced combat videos.'
  },
  {
    id: 'granny-chapter-3-escape',
    src: 'assets/watermarked/granny-balloon-escape2.webp',
    title: 'Granny Chapter 3 Escape',
    categoryLabel: 'Horror Gaming',
    sub: 'Indie Horror',
    tags: ['gaming', 'horror'],
    featured: true,
    desc: 'Clear horror escape storytelling designed to stand out on mobile feeds.'
  },
  {
    id: 'chill-stream',
    src: 'assets/watermarked/chill-stream-4k.webp',
    title: 'Chill Stream',
    categoryLabel: 'Other Projects',
    sub: 'Livestream',
    tags: ['gaming', 'other'],
    featured: true,
    desc: 'Atmospheric evening stream visual balancing cozy lighting and clean focus.'
  },
  {
    id: 'the-last-of-us-alternate',
    src: 'assets/watermarked/last-of-us-4-gradient.webp',
    title: 'The Last of Us — Alternate',
    categoryLabel: 'Story Games',
    sub: 'Story Series',
    tags: ['gaming', 'story'],
    featured: false,
    desc: 'Alternate dramatic framing focused on emotional tension and survival mood.'
  },
  {
    id: 'rdr2-chaos',
    src: 'assets/watermarked/rdr2-2-4k-gradient.webp',
    title: 'RDR2 Chaos',
    categoryLabel: 'Story Games',
    sub: 'Chaotic Gameplay',
    tags: ['gaming', 'story'],
    featured: false,
    desc: 'High-energy action composition designed to communicate mayhem at a glance.'
  },
  {
    id: 'rdr2-live',
    src: 'assets/watermarked/thumb6.webp',
    title: 'Red Dead Redemption 2 Live',
    categoryLabel: 'Story Games',
    sub: 'Live Action',
    tags: ['gaming', 'story'],
    featured: false,
    desc: 'Dynamic outlaw gunfight framing built for high-energy livestream packaging.'
  },
  {
    id: 'resident-evil-requiem-alt',
    src: 'assets/watermarked/resident-evil-requiem2-4k.webp',
    title: 'Resident Evil Requiem — Alt',
    categoryLabel: 'Horror Gaming',
    sub: 'Survival Horror',
    tags: ['gaming', 'horror'],
    featured: false,
    desc: 'Alternate horror composition emphasizing dread and atmospheric fog.'
  },
  {
    id: 'minecraft-horror',
    src: 'assets/watermarked/thumb4.webp',
    title: 'Minecraft Horror',
    categoryLabel: 'Horror Gaming',
    sub: 'Minecraft Survival',
    tags: ['gaming', 'horror', 'variety'],
    featured: false,
    desc: 'Dark Minecraft horror composition pairing glowing threat cues with strong depth.'
  },
  {
    id: 'gta-v-maze-bank',
    src: 'assets/watermarked/gta-v-bank-looting-2.webp',
    title: 'GTA V — Maze Bank Heist',
    categoryLabel: 'Variety Gaming',
    sub: 'Heist Showcase',
    tags: ['gaming', 'variety'],
    featured: false,
    desc: 'Explosive Maze Bank raid composition pairing expressive portrait cutout with aerial action.'
  },
  {
    id: 'gta-v-casino-gta6',
    src: 'assets/watermarked/gta-v-looting-bank-for-gta-6-final.webp',
    title: 'GTA V Casino to GTA 6',
    categoryLabel: 'Variety Gaming',
    sub: 'GTA Concept',
    tags: ['gaming', 'variety'],
    featured: false,
    desc: 'High-impact GTA storyline hook combining bold focal typography with expressive subject.'
  },
  {
    id: 'gta-vi-cinema',
    src: 'assets/watermarked/gta-6.webp',
    title: 'GTA VI — Absolute Cinema',
    categoryLabel: 'Variety Gaming',
    sub: 'Variety Gaming',
    tags: ['gaming', 'variety'],
    featured: false,
    desc: 'High-energy reaction and open-world skyline framing engineered for maximum curiosity.'
  },
  {
    id: 'forza-horizon-5-bmw',
    src: 'assets/watermarked/storymode.webp',
    title: 'Forza Horizon 5 — BMW',
    categoryLabel: 'Variety Gaming',
    sub: 'Racing Gameplay',
    tags: ['gaming', 'variety'],
    featured: false,
    desc: 'Speed-focused racing thumbnail blending tire smoke motion with bold reaction framing.'
  },
  {
    id: 'valorant-live',
    src: 'assets/watermarked/thumb5.webp',
    title: 'Valorant Live',
    categoryLabel: 'Variety Gaming',
    sub: 'Tactical Shooter',
    tags: ['gaming', 'variety'],
    featured: false,
    desc: 'Crisp agent framing and high-impact shooter color balance.'
  },
  {
    id: 'cod-mw4-variation',
    src: 'assets/watermarked/cod-mw4-3.webp',
    title: 'COD MW4 — Variation',
    categoryLabel: 'Variety Gaming',
    sub: 'FPS Action',
    tags: ['gaming', 'variety'],
    featured: false,
    desc: 'Alternate Call of Duty composition balancing smoke, sparks, and character detail.'
  },
  {
    id: 'birthday-live-stream',
    src: 'assets/watermarked/birthday-live-stream.webp',
    title: 'Birthday Live Stream',
    categoryLabel: 'Other Projects',
    sub: 'Special Livestream',
    tags: ['gaming', 'other'],
    featured: false,
    desc: 'Celebratory stream packaging with warm highlights and expressive framing.'
  },
  {
    id: 'ganesh-chaturthi-special',
    src: 'assets/watermarked/ganesh-chaturthi-3k.webp',
    title: 'Ganesh Chaturthi Special',
    categoryLabel: 'Other Projects',
    sub: 'Festive Stream',
    tags: ['gaming', 'other'],
    featured: false,
    desc: 'Rich festive gold and ember palette crafted for a special livestream event.'
  },
  {
    id: 'granny-ufo-horror',
    src: 'assets/watermarked/grany-ufo2-1.webp',
    title: 'Horror Gaming',
    categoryLabel: 'Horror',
    sub: 'Horror',
    tags: ['gaming', 'horror'],
    featured: true,
    desc: 'Tense horror lighting with controlled shadow depth and eerie focal contrast pop.'
  }
];

// 02. WORK WITH STREAMERS — CLIENT COMMISSIONS (15)
const CREATOR_WORK = [
  {
    id: 'sabrina-gaming',
    src: 'assets/watermarked/sabrina-1.webp',
    title: 'Sabrina Gaming',
    categoryLabel: 'Streamer Commission',
    sub: 'Creator Thumbnail',
    desc: 'Custom thumbnail designed for Sabrina Gaming with expressive lighting and clean framing.'
  },
  {
    id: 'nixyexe',
    src: 'assets/watermarked/thumb2.webp',
    title: 'NixyExE',
    categoryLabel: 'Streamer Commission',
    sub: 'Live Stream',
    desc: 'Stream thumbnail crafted for NixyExE with bold contrast and instant feed readability.'
  },
  {
    id: 'bittu-x-live',
    src: 'assets/watermarked/thumb7.webp',
    title: 'Bittu X Live',
    categoryLabel: 'Streamer Commission',
    sub: 'Free Fire Guild Test',
    desc: 'Competitive gaming stream visual built for Bittu X Live.'
  },
  {
    id: 'lavenizz',
    src: 'assets/watermarked/lavenizz.webp',
    title: 'Lavenizz',
    categoryLabel: 'Streamer Commission',
    sub: 'Creator Thumbnail',
    desc: 'Creator thumbnail focused on clean retouching and expressive subject lighting.'
  },
  {
    id: 'kapable-gaming',
    src: 'assets/watermarked/kapable-gaming.webp',
    title: 'Kapable Gaming',
    categoryLabel: 'Streamer Commission',
    sub: 'Gaming Stream',
    desc: 'Stream thumbnail crafted for Kapable Gaming with sharp cutouts and vibrant lighting.',
    caseStudy: {
      process:
        'Isolated the creator portrait with clean hair/edge masking, paired with atmospheric gaming key art and high-contrast rim highlights.',
      decisions:
        'Kept visual clutter minimal so the creator expression and game silhouette pop on YouTube mobile feeds.',
      result:
        'Delivered a clean, creator-branded stream thumbnail tailored to Kapable Gaming.',
      clientFeedback: {
        author: 'Kapable Gaming',
        quote:
          'Had a really great experience . The thumbnail turned out absolutely awesome and way better than I expected. The design is clean, eye-catching, and perfect for my gaming content. Really happy with the result and definitely recommend their work! 🔥🎮.'
      }
    }
  },
  {
    id: 'kapable-gaming-bhangarh',
    src: 'assets/watermarked/kapable-gaming-bhangarh.webp',
    title: 'Kapable Gaming — Bhangarh',
    categoryLabel: 'Horror Stream',
    sub: 'Horror Stream',
    desc: 'Haunted location horror thumbnail blending creator reaction with eerie atmosphere.'
  },
  {
    id: 'rules-haryanvi',
    src: 'assets/watermarked/rules-haryanvi-bmw-reworked-2.webp',
    title: 'Rules Haryanvi',
    categoryLabel: 'GTA V Automotive',
    sub: 'GTA V Automotive',
    desc: 'Custom automotive GTA V thumbnail designed for creator Rules Haryanvi.',
    caseStudy: {
      process:
        'Reworked the automotive composition around the BMW centerpiece, dynamic motion blur, and crisp subject separation.',
      decisions:
        'Enhanced metallic car reflections and rim contrast to maximize visual impact in automotive GTA V feeds.',
      result:
        'High-clarity custom automotive thumbnail built specifically for Rules Haryanvi.',
      clientFeedback: {
        author: 'Rules Haryanvi',
        quote:
          'bro u r professional of this field, u better know what people like, what they click more, what they find attractive.'
      }
    }
  },
  {
    id: 'divyaxe',
    src: 'assets/watermarked/divya-valo.webp',
    title: 'DivyaXE',
    categoryLabel: 'Valorant Stream',
    sub: 'Valorant Stream',
    desc: 'Designed for DivyaXE, blending streamer personality seamlessly with Valorant key art.',
    caseStudy: {
      process:
        'Retouched the streamer portrait, color-matched highlights to Valorant agent energy, and balanced background depth.',
      decisions:
        'Harmonized cool tactical background hues with warm skin lighting so the creator feels naturally embedded in the scene.',
      result:
        'Crisp stream packaging tailored for Valorant live audiences.',
      clientFeedback: {
        author: 'DivyaXE',
        quote:
          'Honestly, the edit is clean, crisp, and high quality!✨ He really knows how to blend the streamer\'s vibe with game art seamlessly. Highly recommended if you want your stream thumbnails to stand out!🤩.'
      }
    }
  },
  {
    id: 'maomaoyt-feature',
    src: 'assets/watermarked/maomaoyt-aesthetic-thumbnail2.webp',
    title: 'MaomaoYT — Feature',
    categoryLabel: 'Aesthetic Thumbnail',
    sub: 'Aesthetic Thumbnail',
    desc: 'Stylized aesthetic gaming thumbnail designed for MaomaoYT.'
  },
  {
    id: 'maomaoyt-concept',
    src: 'assets/watermarked/maomaoyt-aesthetic-thumbnail.webp',
    title: 'MaomaoYT — Concept',
    categoryLabel: 'Aesthetic Thumbnail',
    sub: 'Aesthetic Thumbnail',
    desc: 'Clean visual hierarchy and soft color polish for MaomaoYT.'
  },
  {
    id: 'maomaoyt-showcase',
    src: 'assets/watermarked/maomaoyt-thumbnail1.webp',
    title: 'MaomaoYT — Showcase',
    categoryLabel: 'Streamer Commission',
    sub: 'Creator Thumbnail',
    desc: 'Featured thumbnail collaboration designed for MaomaoYT.'
  },
  {
    id: 'aayushiverse',
    src: 'assets/watermarked/ayushi-sekiro-4k-without-watermark.webp',
    title: 'AayushiVerse',
    categoryLabel: 'Sekiro Gameplay',
    sub: 'Sekiro Gameplay',
    desc: 'Designed for AayushiVerse, blending creator expression with Sekiro combat atmosphere.'
  },
  {
    id: 'c-wheatonceagain',
    src: 'assets/watermarked/c-wheat-cod-mw-4-4k.webp',
    title: 'c-wheatonceagain',
    categoryLabel: 'COD MW4',
    sub: 'COD MW4',
    desc: 'Custom FPS thumbnail created for creator c-wheatonceagain.'
  },
  {
    id: 'reaction-thumbnail',
    src: 'assets/watermarked/biryani-spices-4k.webp',
    title: 'Reaction Thumbnail',
    categoryLabel: 'Creator Reaction',
    sub: 'Creator Reaction',
    desc: 'Expressive reaction retouching with crisp subject separation and color pop.'
  },
  {
    id: 'varous-majduri',
    src: 'assets/watermarked/varous-majduri.webp',
    title: 'Varous — Region #1 Grind',
    categoryLabel: 'Streamer Commission',
    sub: 'Free Fire Live',
    desc: 'High-impact Free Fire Battle Royale rank-push livestream thumbnail featuring custom character compositing and Region #1 badge callout.'
  }
];
