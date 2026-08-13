import type { Memory } from '@/types/memory'
import { assetUrl } from '@/lib/utils'

// ============================================================
// MEMORIES, the horizontal museum.
// Each entry becomes an object card (phone, headphones,
// polaroid, calendar, book). Songs are title/artist only.
// ============================================================

export const memories: Memory[] = [
  {
    id: 'memory-01',
    type: 'phone',
    date: 'The beginning',
    title: 'Our first conversation',
    story:
      'I remember the first time you messaged me. I read it a few times before answering, because I already knew you were going to be someone I would never want to stop talking to.',
    image: assetUrl('/images/firstdayinherdm.png'),
    imageAlt: 'the first day you showed up in my dm',
    hiddenNote: 'This card hides an easter egg behind the photo.',
  },
  {
    id: 'memory-02',
    type: 'headphones',
    date: 'Early days',
    title: 'The song we shared',
    story:
      'The first song I ever sent you was Good Looking by Suki Waterhouse. I pressed play and held my breath, hoping you would feel it the way I did.',
    song: { title: 'Good Looking', artist: 'Suki Waterhouse' },
    playTrack: 'goodlooking',
  },
  {
    id: 'memory-03',
    type: 'polaroid',
    date: 'A moment frozen',
    title: 'This one, kept',
    story:
      'The moon is not just a light in the sky. It is you. You are my moon, Ishika. This one stays kept forever.',
    image: assetUrl('/images/thisonekept.jpg'),
    imageAlt: 'you kept us on your home screen',
  },
  {
    id: 'memory-04',
    type: 'calendar',
    date: 'An important date',
    title: 'The day to remember',
    story:
      'Every date that matters to us lives in my calendar and in my head. You never have to remind me twice. 8 october was the day we talked for the first time. 17 october was the day we confessed. Both are in there. Permanently.',
    image: assetUrl('/images/confession.png'),
    imageAlt: 'the day I said I like you',
  },
  {
    id: 'memory-05',
    type: 'book',
    date: 'A story we\u2019re writing',
    title: 'The chapter so far',
    story:
      'Two people, a lot of kilometers, and a story that keeps writing itself. I reread our part all the time.',
    image: assetUrl('/images/Us_fistbump.png'),
    imageAlt: 'us, fist bumping over a call',
  },
  {
    id: 'memory-06',
    type: 'polaroid',
    date: 'Far away, still close',
    title: 'Distance-proof',
    story:
      'Proof that love holds across kilometers. We have always been the proof.',
    image: assetUrl('/images/usfingerstouching.png'),
    imageAlt: 'our fingers, almost touching through the distance',
  },
  {
    id: 'memory-07',
    type: 'phone',
    date: 'Late night',
    title: '3am chats',
    story:
      'The best conversations we have are the ones that start at midnight and end when the sun comes up. I never want to hang up first.',
    image: assetUrl('/images/uswithstrawberryfilterongmeet.png'),
    imageAlt: 'us, with the strawberry filter, on a late call',
  },
  {
    id: 'memory-08',
    type: 'book',
    date: 'The next chapter',
    title: 'Still unwritten',
    story:
      'The first warm and tight hug. Our first kiss. Late-night talks in each other\u2019s arms. These are the chapters I can\u2019t wait to write with you.',
  },
]
