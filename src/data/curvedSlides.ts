import type { LensSlide } from '@/components/ui/3d-curved-carousel';

import gallery01 from '../assets/images/gallery_01.webp';
import gallery02 from '../assets/images/gallery_02.webp';
import gallery03 from '../assets/images/gallery_03.webp';
import gallery04 from '../assets/images/gallery_04.webp';
import gallery05 from '../assets/images/gallery_05.webp';
import gallery06 from '../assets/images/gallery_06.webp';
import gallery07 from '../assets/images/gallery_07.webp';
import emeraldUniverse from '../assets/images/hero_emerald_universe_1797067765296.jpg';
import emeraldRing from '../assets/images/chapter_emerald_ring_1797067765422.jpg';
import musicVinyl from '../assets/images/chapter_music_vinyl_1797067766571.jpg';
import pillowHaven from '../assets/images/chapter_pillow_haven_1797067766554.jpg';
import gothicCurio from '../assets/images/corner_annabelle_gothic_1797067766043.jpg';

export interface CurvedSlideItem extends LensSlide {
  id: string;
  slideNumber: number;
  fullTitle: string;
  date: string;
  story: string;
  closingNote?: string;
}

export const INITIAL_25_SLIDES: CurvedSlideItem[] = [
  {
    id: 'slide-01',
    slideNumber: 1,
    kicker: '01 · 03 September 2026',
    title: 'Chwanprash Guess',
    caption: 'The First ‘Hii’ and the Chwanprash Guess',
    fullTitle: '01. The First ‘Hii’ and the Chwanprash Guess',
    date: '03 September 2026',
    story:
      'The earliest page in this chat export begins with your simple ‘Hii.’ I replied, ‘Who?’ and you told me to recognise you. Instead of guessing sensibly, I said ‘Chwanprash?’ You sent an angry face, then immediately laughed, and we carried on teasing each other. What makes this such a lovely first page is how unplanned it was. There was no grand opening or perfect line—just one ridiculous guess that still makes me smile. It is the first little scene in this archive.',
    image: emeraldUniverse,
    alt: '01. The First ‘Hii’ and the Chwanprash Guess',
  },
  {
    id: 'slide-02',
    slideNumber: 2,
    kicker: '02 · 03 September 2026',
    title: 'Future Advice',
    caption: 'The Advice You Gave Me About My Future',
    fullTitle: '02. The Advice You Gave Me About My Future',
    date: '03 September 2026',
    story:
      'You listened while I talked about the kind of future I wanted, then gave me your thoughts about careers involving communication, business, law and writing. You advised me to choose a direction carefully instead of constantly changing plans, and when I said business was what I wanted, you encouraged me to stay focused. I remember this because you were taking my ambitions seriously so early in our conversations. The memorable part was not a prediction; it was the attention and confidence you gave my plans.',
    image: gallery01,
    alt: '02. The Advice You Gave Me About My Future',
  },
  {
    id: 'slide-03',
    slideNumber: 3,
    kicker: '03 · 05 September 2026',
    title: 'Chocolate Ultimatum',
    caption: 'The Chocolate Ultimatum',
    fullTitle: '03. The Chocolate Ultimatum',
    date: '05 September 2026',
    story:
      'When you announced that you were not talking to me, I asked whether chocolate would help make peace. Your answer was wonderfully direct: ‘Chocolate lao ya jo lana ho woh lao.’ I tried to negotiate with jokes, but the chocolate demand had already become the main event. It was such a small exchange, yet it captures our early style perfectly: a pretend-serious disagreement, a funny condition for forgiveness, and two people more interested in teasing each other than staying annoyed.',
    image: gallery02,
    alt: '03. The Chocolate Ultimatum',
  },
  {
    id: 'slide-04',
    slideNumber: 4,
    kicker: '04 · 07 September–11 October 2026',
    title: 'Shairi Diary',
    caption: 'The Shairi Diary You Wanted to Share',
    fullTitle: '04. The Shairi Diary You Wanted to Share',
    date: '07 September–11 October 2026',
    story:
      'You once told me you had planned to find a quiet moment, move Eshaniya aside and read something from your shairi diary to me. Time and teachers ruined that plan, so you said you would bring the diary another day. A month later, you brought it up again and asked whether I wanted to hear your shairi. You also made it clear that it had not been written for anyone in particular. I remember the invitation because it was a glimpse into something creative and personal that you wanted to share.',
    image: gallery03,
    alt: '04. The Shairi Diary You Wanted to Share',
  },
  {
    id: 'slide-05',
    slideNumber: 5,
    kicker: '05 · 12 September 2026',
    title: 'Conjuring Scare',
    caption: 'The Conjuring Jump Scare',
    fullTitle: '05. The Conjuring Jump Scare',
    date: '12 September 2026',
    story:
      'You told me you were watching ‘The Conjuring’ alone, in a dark room, when a jump scare startled you and the laptop’s upper panel fell down. The way you narrated the incident made me laugh—not at you being scared, but at the unexpected chain of events. It also showed me your particular mix of courage and horror-film enthusiasm: you had watched so much of the Conjuring universe, yet still had a story about one scene catching you off guard.',
    image: gothicCurio,
    alt: '05. The Conjuring Jump Scare',
  },
  {
    id: 'slide-06',
    slideNumber: 6,
    kicker: '06 · 15 September–12 November 2026',
    title: 'Pillow Chronicles',
    caption: 'The Pillow Chronicles',
    fullTitle: '06. The Pillow Chronicles',
    date: '15 September–12 November 2026',
    story:
      'Our pillow jokes kept returning until they became their own little piece of shared vocabulary. What began as a silly comment about using a pillow to let out frustration later turned into a running joke we brought back in November, complete with the nickname ‘pillow girl.’ I am keeping it as one memory rather than splitting it into lots of smaller ones, because the repetition is exactly what makes it ours. It is wonderfully silly, instantly recognisable, and likely to make us laugh whenever we see this page again.',
    image: pillowHaven,
    alt: '06. The Pillow Chronicles',
  },
  {
    id: 'slide-07',
    slideNumber: 7,
    kicker: '07 · 23 September 2026',
    title: 'Love Evening',
    caption: 'The Evening You Named ‘Love Evening’',
    fullTitle: '07. The Evening You Named ‘Love Evening’',
    date: '23 September 2026',
    story:
      'One evening you messaged me to look outside because the sky had turned yellow-orange. You called it ‘Love Evening,’ and when I repeated it incorrectly, you corrected me: it was both a yellow evening and a love evening. I like how naturally you gave an ordinary sky a name of its own. There was no big plan or celebration that day; you simply noticed something beautiful and invited me to notice it too. That little message turned a normal evening into a date worth remembering.',
    image: gallery04,
    alt: '07. The Evening You Named ‘Love Evening’',
  },
  {
    id: 'slide-08',
    slideNumber: 8,
    kicker: '08 · Story shared on 07 October 2026',
    title: 'Stage-Fall Story',
    caption: 'The Annual-Function Stage-Fall Story',
    fullTitle: '08. The Annual-Function Stage-Fall Story',
    date: 'Story shared on 07 October 2026',
    story:
      'You told me about the time you were dancing at an annual function, right at the front and in the camera’s focus, when you fell in the middle of the performance. You said the camera had zoomed towards you just before it happened, which made the timing feel even more unbelievable. You also joked about having to get up and continue dancing before you could even process the embarrassment. I remember how openly you told the story and how quickly we turned it into laughter.',
    image: gallery05,
    alt: '08. The Annual-Function Stage-Fall Story',
  },
  {
    id: 'slide-09',
    slideNumber: 9,
    kicker: '09 · 03 October 2026',
    title: 'Look Back',
    caption: 'When You Told Me to Look Back',
    fullTitle: '09. When You Told Me to Look Back',
    date: '03 October 2026',
    story:
      'You told me that whenever I was looking at you, your eyes were already on me too. Then, with your usual teasing, you asked whether I was actually behaving like a boyfriend. It was a simple school-day exchange, but it made the classroom feel like a place where tiny moments mattered. I remember the playful honesty: you were not asking for a dramatic gesture or a big announcement; you were telling me not to miss the small chances to notice you.',
    image: gallery06,
    alt: '09. When You Told Me to Look Back',
  },
  {
    id: 'slide-10',
    slideNumber: 10,
    kicker: '10 · 10–11 October 2026',
    title: 'Checkmate Day',
    caption: 'The Questions Day and the Checkmate',
    fullTitle: '10. The Questions Day and the Checkmate',
    date: '10–11 October 2026',
    story:
      'When we later listed our October milestones, you remembered the tenth as the day of questions. In the conversations around it, the little ‘checkmate’ joke became part of how we described those exchanges, and we kept referring back to it. What I love most is that you remembered the tenth so clearly. It became the first marker in the sequence you recited yourself: questions on the tenth, us on the fourteenth, and the ring on the nineteenth. This page keeps that first important October milestone in its own place.',
    image: gallery07,
    alt: '10. The Questions Day and the Checkmate',
  },
  {
    id: 'slide-11',
    slideNumber: 11,
    kicker: '11 · 14 October 2026',
    title: 'Made It Official',
    caption: '14 October: We Made It Official',
    fullTitle: '11. 14 October: We Made It Official',
    date: '14 October 2026',
    story:
      'That evening, I stopped hiding behind hints and asked the question properly. I made it clear that the answer was yours to choose; if you said yes, it was yes, and if not, I would respect that. You joked a little, then said yes. I confirmed that we were officially girlfriend and boyfriend in real life, not just in the way people at school might describe us. Your goodbye—‘future hubby’ and ‘abhi wale bf’—made the moment unmistakably ours. This is the date our relationship officially began.',
    image: emeraldUniverse,
    alt: '11. 14 October: We Made It Official',
  },
  {
    id: 'slide-12',
    slideNumber: 12,
    kicker: '12 · 15 October 2026',
    title: 'Boyfriend-Giri',
    caption: '‘Show a Little More Boyfriend-Giri’',
    fullTitle: '12. ‘Show a Little More Boyfriend-Giri’',
    date: '15 October 2026',
    story:
      'The day after we made it official, you gave me a small instruction: talk a little more, show some ‘boyfriend-giri,’ and do not spend the whole time with my head down in class. When I asked what boyfriend-giri actually meant, you admitted that you did not quite know either. That made me laugh. I like this memory because it shows us learning what being together meant through honest, awkward and funny conversations, instead of pretending we had everything figured out from day one.',
    image: gallery02,
    alt: '12. ‘Show a Little More Boyfriend-Giri’',
  },
  {
    id: 'slide-13',
    slideNumber: 13,
    kicker: '13 · 19 October 2026',
    title: 'The Ring Date',
    caption: '19 October: The Ring Date',
    fullTitle: '13. 19 October: The Ring Date',
    date: '19 October 2026',
    story:
      'On the nineteenth, the ring became the third marker in our October timeline. We talked about the plain black ring you wanted, considered an emerald option, and even joked that an emerald ring and a future wedding ring would be two different things. Later that night, you listed the dates yourself: the tenth for questions, the fourteenth for girlfriend and boyfriend, and the nineteenth for the ring. I love that you remembered the sequence so clearly. The ring gave that October milestone a small, tangible symbol.',
    image: emeraldRing,
    alt: '13. 19 October: The Ring Date',
  },
  {
    id: 'slide-14',
    slideNumber: 14,
    kicker: '14 · 28 October 2026',
    title: 'Annabelle',
    caption: 'Annabelle Is Your Favourite',
    fullTitle: '14. Annabelle Is Your Favourite',
    date: '28 October 2026',
    story:
      'When I referred to Annabelle casually, you stopped me and insisted that she was not just another doll—she was your favourite, and you would want one someday if you found one. Your reaction was so immediate and specific that I knew I should remember it. It tells me something about your playful horror-loving side, and it gives our website a tiny corner that belongs entirely to your interests. I will not forget the way you defended Annabelle’s title as your favourite doll.',
    image: gothicCurio,
    alt: '14. Annabelle Is Your Favourite',
  },
  {
    id: 'slide-15',
    slideNumber: 15,
    kicker: '15 · 30 October–19 November 2026',
    title: 'Your Playlists',
    caption: 'The Playlists You Made for Me',
    fullTitle: '15. The Playlists You Made for Me',
    date: '30 October–19 November 2026',
    story:
      'On 30 October, you told me you had made a lovely playlist for me. A few weeks later, you mentioned another special playlist with new songs saved especially for me. I like remembering both messages together because they show how music became one of the small ways we shared our worlds. You were not just sending random tracks; you had taken time to collect songs and make something I could listen to. It was a thoughtful way of sharing a little part of your taste with me.',
    image: musicVinyl,
    alt: '15. The Playlists You Made for Me',
  },
  {
    id: 'slide-16',
    slideNumber: 16,
    kicker: '16 · 31 October 2026',
    title: 'Tere Liye',
    caption: 'Your ‘Tere Liye’ Guitar Rehearsal',
    fullTitle: '16. Your ‘Tere Liye’ Guitar Rehearsal',
    date: '31 October 2026',
    story:
      'You told me that you and Abhimanyu were preparing ‘Tere Liye’ for a performance. During practice, you were sitting with the guitar, singing and playing, while your thoughts kept drifting to me and to whether I had missed something on the chart. I remember this because it joined two parts of your world—music and the little details you notice about me. Even while you were preparing for something of your own, you found a moment to tell me what was going through your mind.',
    image: gallery05,
    alt: '16. Your ‘Tere Liye’ Guitar Rehearsal',
  },
  {
    id: 'slide-17',
    slideNumber: 17,
    kicker: '17 · 25 November 2026',
    title: 'White Nights',
    caption: 'The Books You Chose: White Nights and Crime and Punishment',
    fullTitle: '17. The Books You Chose: White Nights and Crime and Punishment',
    date: '25 November 2026',
    story:
      'You told me that you had chosen ‘White Nights’ and ‘Crime and Punishment’ to read. Earlier, you had described ‘White Nights’ as a sentimental love story, and later you mentioned the two titles together when talking about which book to pick next. I like this memory because it captures your reading interests at that time, including your curiosity about very different kinds of stories. It also gives this little archive a quiet literary corner that belongs to you, not just to our relationship milestones.',
    image: gallery01,
    alt: '17. The Books You Chose: White Nights and Crime and Punishment',
  },
  {
    id: 'slide-18',
    slideNumber: 18,
    kicker: '18 · 14 November 2026',
    title: 'First Month',
    caption: 'Our First-Month Anniversary',
    fullTitle: '18. Our First-Month Anniversary',
    date: '14 November 2026',
    story:
      'On the morning of 14 November, I wished you a happy one-month anniversary. You replied with your own ‘happy anniversary,’ and in between the jokes you reminded me to eat breakfast if I had not already. I love the combination: we were marking a date that mattered to us, yet you still brought it back to an ordinary act of care. It was not about an elaborate celebration or an expensive plan. The important thing was that we both remembered the day and made time to acknowledge it.',
    image: gallery03,
    alt: '18. Our First-Month Anniversary',
  },
  {
    id: 'slide-19',
    slideNumber: 19,
    kicker: '19 · 14 November 2026',
    title: 'Without a Dare',
    caption: 'An ‘I Love You’ Without a Dare',
    fullTitle: '19. An ‘I Love You’ Without a Dare',
    date: '14 November 2026',
    story:
      'Later that evening, I said ‘I love you’ and made it clear that it was not because of a dare, a challenge or a game—it was simply what I felt. You reacted with your surprised, laughing energy, which made the moment feel like our own conversation rather than a scripted declaration. I wanted to keep this separate from the anniversary greeting because it was a different kind of memory: not just recognising how long we had been together, but choosing to say something sincerely.',
    image: gallery04,
    alt: '19. An ‘I Love You’ Without a Dare',
  },
  {
    id: 'slide-20',
    slideNumber: 20,
    kicker: '20 · 14 November 2026',
    title: 'Khatu Shyam',
    caption: 'The Wish We Could Redeem Together',
    fullTitle: '20. The Wish We Could Redeem Together',
    date: '14 November 2026',
    story:
      'During my trip to Khatu Shyam, I told you about a place where people make a wish and return to redeem it when it comes true. I could not share the wish itself, so I invited you to guess and suggested that we go back together twelve years later. You responded with excitement. I will not pretend to know what you guessed or reveal the wish here. The beautiful part was simply imagining that one day we might return to the same place and remember this conversation.',
    image: gallery06,
    alt: '20. The Wish We Could Redeem Together',
  },
  {
    id: 'slide-21',
    slideNumber: 21,
    kicker: '21 · 14–18 November 2026',
    title: 'The Bracelet',
    caption: 'The Bracelet Search and Its Arrival',
    fullTitle: '21. The Bracelet Search and Its Arrival',
    date: '14–18 November 2026',
    story:
      'On our first-month date, I told you I had travelled more than 200 kilometres and struggled to find a bracelet I liked for you. I had checked more than twenty shops and spent over an hour looking, but I still wanted to choose something that felt right. I had barely slept on the train because I was excited about the day. Four days later, I brought it to school; you said you liked it. The search, the little box and your reaction all became part of one memory.',
    image: emeraldRing,
    alt: '21. The Bracelet Search and Its Arrival',
  },
  {
    id: 'slide-22',
    slideNumber: 22,
    kicker: '22 · 18 November–06 December 2026',
    title: 'Handmade Keychain',
    caption: 'The Handmade Keychain',
    fullTitle: '22. The Handmade Keychain',
    date: '18 November–06 December 2026',
    story:
      'You made me a handmade keychain and initially worried that your first attempt was not good enough. I kept telling you that the value was not in whether it looked perfect, but in the fact that you had made it yourself and thought of me while doing it. Later, you even considered making a better version with an ‘S’ initial. I remember the care behind it more than the finished object: you put your own time and effort into creating something personal for me.',
    image: pillowHaven,
    alt: '22. The Handmade Keychain',
  },
  {
    id: 'slide-23',
    slideNumber: 23,
    kicker: '23 · 25 November–01 December 2026',
    title: 'Mother Cat',
    caption: 'The Mother Cat and Her Kittens',
    fullTitle: '23. The Mother Cat and Her Kittens',
    date: '25 November–01 December 2026',
    story:
      'You told me about a mother cat and her tiny kittens near your home. You arranged cat food for them, checked that they were warm, and described how the mother protected them when a large bird came close. Later, you told me the little ones had settled beneath a double-layered blanket, and on another day you went back with more food and warmth for them. I remember this because it showed a caring side of you beyond the conversations we shared, through something kind you chose to do.',
    image: gallery07,
    alt: '23. The Mother Cat and Her Kittens',
  },
  {
    id: 'slide-24',
    slideNumber: 24,
    kicker: '24 · 06 December 2026',
    title: 'Buddy System',
    caption: 'The Story Behind Our First Buddy-System Day',
    fullTitle: '24. The Story Behind Our First Buddy-System Day',
    date: '06 December 2026',
    story:
      'On 6 December, you finally explained how you had first started noticing me: back when we sat together through the buddy system. You remembered that we had both told Atharv the wrong birthdays for each other, then later looked into numerology and began paying attention to my moods, body language and communication. You said that after 14 October you tried even harder to notice when I was upset and to make things better. Hearing this long-held story changed how I understood those early days and the attention you had been giving me.',
    image: gallery02,
    alt: '24. The Story Behind Our First Buddy-System Day',
  },
  {
    id: 'slide-25',
    slideNumber: 25,
    kicker: '25 · 06 December 2026',
    title: 'Your Wish',
    caption: 'The Wish You Made for My Success',
    fullTitle: '25. The Wish You Made for My Success',
    date: '06 December 2026',
    story:
      'You reminded me of something I had once said about wanting to become successful and build the future I had imagined. Then you told me that the next day, your own wish had been for God to let me become whatever I wanted to become. That line stayed with me because it was so simple and generous. You were not asking for a gift or making a big speech; you were quietly wishing for my future to work out. I want this page to preserve that support and belief.',
    closingNote:
      'Some memories are dates, some are jokes, some are gifts, and some are things you told me much later. But every one of them reminds me that our story was being built in the smallest moments, long before we realised how many pages it would fill.\n\nAnd I hope we keep adding to it. ♡',
    image: gallery05,
    alt: '25. The Wish You Made for My Success',
  },
];

export const CURVED_SLIDES: LensSlide[] = INITIAL_25_SLIDES;
