import {
  ColourEntry,
  SongEntry,
  InsideJokeEntry,
  RingEntry,
  FutureLetter,
} from '../types/memory';

export const INITIAL_COLOURS: ColourEntry[] = [
  {
    id: 'colour-emerald',
    name: 'Emerald Green',
    hex: '#0F6B4E',
    moodLabel: 'Primary Accent · Depth & Alive Warmth',
    whyItMatters:
      'Emerald appears across our conversations as more than just a shade—it became the colour of rings we imagined, the quiet richness that suits your presence, and the signature light of this entire space.',
  },
  {
    id: 'colour-black',
    name: 'Deep Black',
    hex: '#0A0D0B',
    moodLabel: 'Canvas · Midnight Calm & Mystery',
    whyItMatters:
      'Unapologetic, classic, and endlessly comforting. Like late-night conversations that stretch past midnight and your love for darker, atmospheric stories, deep black holds everything else steady.',
  },
  {
    id: 'colour-grey',
    name: 'Soft Charcoal & Slate Grey',
    hex: '#4A524E',
    moodLabel: 'Balance · Rainy-Evening Poise',
    whyItMatters:
      'Neither loud nor ordinary—grey sits right between contrast and calm. Whenever it came up in our chats, it felt like the exact tone of comfortable silence where neither person has to pretend.',
  },
];

export const INITIAL_SONGS: SongEntry[] = [
  {
    id: 'song-levitating',
    title: 'Levitating',
    artist: 'Dua Lipa',
    mentionedBy: 'Shared in our Music Conversations',
    storyNote:
      'Upbeat, effortless, and impossible to hear without smiling. One of the tracks that brought bright kinetic energy into our music exchanges.',
    linkUrl: '',
  },
  {
    id: 'song-cheri',
    title: 'Cheri Cheri Lady',
    artist: 'Modern Talking',
    mentionedBy: 'Shared in our Music Conversations',
    storyNote:
      'Retro, dramatic, and endlessly catchy—the kind of song that turns an ordinary chat into an instant mood with its unmistakable rhythm.',
    linkUrl: '',
  },
  {
    id: 'song-hotel-california',
    title: 'Welcome to Hotel California',
    artist: 'Eagles',
    mentionedBy: 'Shared in our Music Conversations',
    storyNote:
      'Timeless guitar storytelling and atmospheric mystery. Fits right alongside guitar conversations and late-evening listening.',
    linkUrl: '',
  },
  {
    id: 'song-zaalima',
    title: 'Zaalima',
    artist: 'Arijit Singh & Harshdeep Kaur',
    mentionedBy: 'Shared in our Music Conversations',
    storyNote:
      'Soft, melodic, and quietly romantic—representing the warm Hindi soundtrack side of how our musical tastes overlapped.',
    linkUrl: '',
  },
  {
    id: 'song-wildflower',
    title: 'Wildflower',
    artist: 'Billie Eilish',
    mentionedBy: 'Shared in our Music Conversations',
    storyNote:
      'Delicate, introspective, and deeply emotional. A song that lingers softly long after the last note fades.',
    linkUrl: '',
  },
];

export const INSIDE_JOKES: InsideJokeEntry[] = [
  {
    id: 'joke-chwanprash',
    phrase: '"Chwanprash?"',
    originNote:
      '3 September 2026 — When you said "Hume pehchano" and my brain decided that guessing Chwanprash was a completely reasonable opening move.',
    category: 'Day One Legend',
  },
  {
    id: 'joke-obsession',
    phrase: 'Obsession (Timida)',
    originNote:
      'The iconic contact-name pairing that captured both your teasing energy and the shyness hidden behind it.',
    category: 'Contact Name Lore',
  },
  {
    id: 'joke-checkmate',
    phrase: 'The Checkmate Moment',
    originNote:
      '10 October 2026 — The day a round of questions turned into an unforgettable checkmate neither of us has ever really moved past.',
    category: 'Turning Point',
  },
  {
    id: 'joke-pillow',
    phrase: 'Becoming Each Other’s Pillow',
    originNote:
      'Peaking on 3 November 2026 — Proof that two people can turn the simplest everyday object into a multi-episode comedy.',
    category: 'Pillow Chronicles',
  },
  {
    id: 'joke-hubby-waifu',
    phrase: 'Future Hubby & Future Waifu',
    originNote:
      'Our affectionate, half-teasing way of sneaking sweetness into ordinary chats without ever making things heavy.',
    category: 'Sweet Teasing',
  },
  {
    id: 'joke-spanish',
    phrase: 'Little Spanish Phrases',
    originNote:
      'Whenever Spanish slipped into our messages, turning routine replies into something playful and uniquely ours.',
    category: 'Shared Language',
  },
];

export const RING_COLLECTION: RingEntry[] = [
  {
    id: 'ring-first',
    title: 'The First-Ring Milestone',
    dateLabel: '19 October 2026',
    symbolism: 'Five days after 14 October · A quiet marker of intention',
    description:
      'Just days after officially becoming boyfriend and girlfriend, the first-ring milestone gave our story something tangible to hold onto—proof that even small gestures carry enormous warmth.',
  },
  {
    id: 'ring-emerald',
    title: 'The Emerald Ring Vision',
    dateLabel: 'Recurring Conversation',
    symbolism: 'Emerald Green · Your signature shade',
    description:
      'Talking about an emerald ring felt inevitable once emerald became one of our favourite recurring colours. Deep, luminous, and unmistakable—just like the way you stand out to me.',
  },
  {
    id: 'ring-future',
    title: 'Future-Ring Daydreams',
    dateLabel: 'Unhurried & Gentle',
    symbolism: 'Playful affection · Zero pressure, pure warmth',
    description:
      'Whenever future rings came up between jokes and honest moments, it was never about rushing tomorrow—it was about smiling at the thought of still choosing each other down the road.',
  },
];

export const FUTURE_LETTERS: FutureLetter[] = [
  {
    id: 'letter-today',
    title: 'To You, Today',
    subtitle: '14 December 2026 · Two Months In',
    salutation: 'My dearest Timida,',
    paragraphs: [
      'Happy two months to us. It feels surreal how a conversation that began with a simple greeting and the most absurd guess imaginable quietly grew into the place I look forward to returning to every single day.',
      'What I love most about these past two months is not just the big milestone dates, though 10 October, 14 October, and 19 October will always glow brightly in my mind. It is how effortlessly you make ordinary hours feel warmer simply by being yourself—funny, expressive, slightly shy when caught off guard, deeply thoughtful, and wonderfully distinct.',
      'I built this little universe so you could see how closely I have been listening. Every favourite colour, every song title, every pillow joke, and every quiet check-in mattered enough to keep.',
    ],
    signOff: 'Always grateful for you,\nYour Shaurya',
  },
  {
    id: 'letter-six-months',
    title: 'To Us, Six Months From Now',
    subtitle: 'Looking Ahead to Mid-2027',
    salutation: 'Hey Timida & Shaurya of six months from now,',
    paragraphs: [
      'By the time you read this again, two months will probably feel both impossibly recent and like the sweetest prologue. I hope you are still laughing at the exact same ridiculous callbacks, still trading songs across late evenings, and still checking on each other before the day ends.',
      'I hope the playlist has doubled in size, that our inside jokes have multiplied into an entire dictionary of nonsense, and that you still tease each other over contact names and pillows without losing an ounce of that early warmth.',
      'Most of all, I hope you look back at December 2026 and smile at how carefully everything was beginning.',
    ],
    signOff: 'With hope and affection,\nShaurya',
  },
  {
    id: 'letter-future-selves',
    title: 'To Our Future Selves',
    subtitle: 'An Unhurried Note for Years Ahead',
    salutation: 'To whoever we grow into together,',
    paragraphs: [
      'Right now we are only two months into something brand new, taking one honest conversation at a time. We joke about future hubby and future waifu with bright eyes and playful hearts, never forgetting that the best things are built gently, without pressure.',
      'If life stays kind and keeps writing chapters for us, never lose the patience that helped us understand each other in the beginning. Keep noticing the little details. Keep defending the soft, ordinary kindnesses that made two people feel safe enough to be silly.',
      'Remember where it started: one message, one terrible guess, and two people who never ran out of things to say.',
    ],
    signOff: 'Warmly,\nYour younger selves',
  },
  {
    id: 'letter-never-forget',
    title: 'On the Little Things I Never Want to Forget',
    subtitle: 'Small Details Worth Preserving',
    salutation: 'For the days when memory needs a gentle reminder,',
    paragraphs: [
      'I never want to forget the way emerald, black, and grey quietly became the visual signature of how I picture you. I never want to forget your fascination with Annabelle and horror stories—how endearing it is that someone so warm enjoys something so mysterious.',
      'I never want to forget White Nights, guitar chords, singing conversations, or the comfort of our 3 November pillow nonsense. Those small truths are the real architecture of affection.',
      'Even if we write a thousand new chapters from here, these first hundred little pages will always be sacred ground.',
    ],
    signOff: 'With all my care,\nShaurya',
  },
];
