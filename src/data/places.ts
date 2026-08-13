export interface Place {
  id: string
  label: string
  message: string
  home?: boolean
}

// ============================================================
// PLACES, "The Places You Exist in My Life"
// Every bubble is a place she lives. Home is the last one.
// ============================================================

export const places: Place[] = [
  {
    id: 'place-funny',
    label: 'My first thought when something funny happens',
    message: 'Wait until I tell Ishika.',
  },
  {
    id: 'place-notification',
    label: 'My favourite notification',
    message: 'It is yours. It has always been yours.',
  },
  {
    id: 'place-everything',
    label: 'The person I want to tell everything to',
    message: 'Good news, bad news, boring news. It all has one address.',
  },
  {
    id: 'place-comfort',
    label: 'My comfort',
    message: 'Your voice, your texts, the idea of you.',
  },
  {
    id: 'place-chaos',
    label: 'My favourite chaos',
    message: 'A loud, laughing, wonderful mess. That is you.',
  },
  {
    id: 'place-future',
    label: 'My future plans',
    message: 'Every single one has you in it.',
  },
  {
    id: 'place-miss',
    label: 'The person I miss',
    message: 'You already know the answer to this one.',
  },
  {
    id: 'place-wife',
    label: 'My wife',
    message: 'That is you. Forever.',
  },
  {
    id: 'place-home',
    label: 'Home',
    message: 'Maybe home was never a place. Maybe it was always a person.',
    home: true,
  },
]
