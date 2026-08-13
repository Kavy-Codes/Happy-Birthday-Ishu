import type { Letter } from '@/types/letter'
import { assetUrl } from '@/lib/utils'

// ============================================================
// LETTERS: the "Open when…" drawer.
// body is an array of paragraphs. Add an image or voiceNote
// by dropping a file into public/images or public/audio and
// referencing it like image: assetUrl("/images/your-photo.webp")
// or voiceNote: assetUrl("/audio/name.mp3").
// ============================================================

export const letters: Letter[] = [
  {
    id: 'letter-birthday',
    trigger: 'Open when it\u2019s your birthday',
    title: 'For the birthday girl',
    body: [
      'Today is the day the world got you. Seventeen years of you, and it somehow keeps getting better.',
      'I\u2019m not there to blow your candles with you, so I made you this whole little world \u2014 the wishes come from everywhere at once.',
      'Be happy today. Eat something good. Make the wish. I love you \u2014 that part never waits for a birthday.',
    ],
    signoff: 'happy birthday, my ishu \u2764\ufe0f',
  },
  {
    id: 'letter-miss',
    trigger: 'Open when you miss me',
    title: 'On missing me',
    image: assetUrl('/images/iamgeforonmissingletter.jpeg'),
    imageAlt: 'a photo for when you miss me',
    body: [
      'Missing you is the heaviest thing I carry, and the sweetest.',
      'When you miss me, remember that I miss you in the same minutes, on the other side of the same distance.',
      'We are not far apart. We are just keeping two chairs warm until the next time.',
    ],
    signoff: 'I\u2019m already counting down.',
  },
  {
    id: 'letter-sad',
    trigger: 'Open when you\u2019re sad',
    title: 'On sad days',
    body: [
      'You are allowed to feel this. Let the day be soft with you.',
      'You don\u2019t have to be okay right now. You just have to be here.',
      'And I\u2019m here too, one screen away, wishing I could hold you.',
    ],
    signoff: 'You\u2019re not alone in this.',
  },
  {
    id: 'letter-overthink',
    trigger: 'Open when you\u2019re overthinking',
    title: 'On the spiral',
    body: [
      'Whatever you\u2019re turning over and over, pause. Breathe.',
      'You are not your loudest thought. You are the quiet one underneath.',
      'And if it\u2019s about us: I\u2019m not going anywhere. That is not a thought. It is a fact.',
    ],
    signoff: 'Step out of the loop. I love you.',
  },
  {
    id: 'letter-smile',
    trigger: 'Open when you need to smile',
    title: 'A reminder to smile',
    image: assetUrl('/images/Us_herpunchingme.png'),
    imageAlt: 'you, playfully punching me',
    body: [
      'I don\u2019t have a joke that lands every time. But I do have this:',
      'Somewhere right now, I am smiling at the memory of you smiling.',
      'You have the kind of smile that makes other people forget what they were worried about.',
    ],
    signoff: 'There. You\u2019re doing it.',
  },
  {
    id: 'letter-unloved',
    trigger: 'Open when you feel unloved',
    title: 'On feeling unloved',
    body: [
      'This is the letter I hope you never need. But if you\u2019re reading it, listen.',
      'You are loved in the morning, in the middle of the night, and in every hour the distance tries to steal.',
      'Love doesn\u2019t always get to stand next to you. But it never stopped existing for a single second.',
    ],
    signoff: 'You are loved. Full stop.',
  },
  {
    id: 'letter-sleep',
    trigger: 'Open when you can\u2019t sleep',
    title: 'For sleepless nights',
    image: assetUrl('/images/Hersleepingongmeet.jpg'),
    imageAlt: 'you, asleep on the call',
    body: [
      'Close your eyes and imagine the room we\u2019ll share one day. The window. The light. The way it\u2019ll feel to just be still together.',
      'You don\u2019t have to fall asleep right now. Just rest your thoughts beside mine.',
      'I\u2019ll keep the night watch from here.',
    ],
    signoff: 'Goodnight, wife. I\u2019ll see you in your dreams.',
  },
  {
    id: 'letter-remember',
    trigger: 'Open when you want to remember us',
    title: 'A small proof of us',
    image: assetUrl('/images/usmakingheart.png'),
    imageAlt: 'us, making a heart together',
    body: [
      'Let this be a receipt: two people, a lot of kilometers, and no shortage of love.',
      'Every call, every screenshot, every \u201cI miss you\u201d was a brick. Look at the house we built from them.',
      'This is what it looked like when we refused to be a statistic.',
    ],
    signoff: 'Remember this. We did this.',
  },
  {
    id: 'letter-husband',
    trigger: 'Open when you need your husband',
    title: 'You need your husband',
    image: assetUrl('/images/myhomescreenwithus.jpg'),
    imageAlt: 'us, together on your home screen',
    body: [
      'I\u2019m not there to hand you water, or to be the warm side of the bed, or to say \u201cI\u2019ve got it\u201d when the world gets heavy.',
      'But I am yours. Every part of me that exists is yours. That doesn\u2019t pause with the distance.',
      'You will always have a husband. He is just standing a little further away for now, watching, rooting, loving.',
    ],
    signoff: 'Yours, completely.',
  },
]
