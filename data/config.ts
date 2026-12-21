// Update your stories and photos here. Files in public/photos use /photos/… URLs.
export const name = 'Disha'
export const age = 20
export const birthday: string = '' // Optional display date, e.g. '14 March 2026'

export const pages = [
  { path: '/', label: 'Home', heading: name },
  { path: '/memories', label: 'Memories', heading: 'Memories' },
  { path: '/gallery', label: 'Gallery', heading: 'Photo archive' },
  { path: '/note', label: 'Note', heading: 'A note for you' },
  { path: '/extras', label: 'Vault', heading: 'The vault' },
]

export const home = {
  greeting: 'Happy birthday,',
  line: `You’re ${age}. I’m still processing.`,
  start: 'Start exploring',
}

export const photos = {
  doorway: {
    src: '/photos/doorway.webp', alt: `${name} smiling by an old wooden door in a patterned sari`,
    caption: 'The birthday girl', aside: 'The one that made the cover.',
  },
  sunglasses: {
    src: '/photos/sunglasses.webp', alt: 'Adjusting sunglasses beside a bed of yellow flowers',
    caption: 'Very candid', aside: 'The sunglasses had their own rehearsal.',
  },
  lawn: {
    src: '/photos/lawn.webp', alt: 'In orange, walking across a sunny lawn',
    caption: 'A short walk', aside: 'Approximately four thousand steps in the wrong direction.',
  },
  lights: {
    src: '/photos/lights.webp', alt: 'In a red top by a brick wall under strings of lights',
    caption: 'Home by ten', aside: 'We didn’t specify a time zone.',
  },
  green: {
    src: '/photos/green.webp', alt: 'Laughing in a deep pink outfit under green trees',
    caption: 'Mid-laugh', aside: 'I’d love to take credit for the joke.',
  },
  rooftop: {
    src: '/photos/rooftop.webp', alt: 'A rooftop selfie in a yellow and red sari',
    caption: 'Up on the roof', aside: 'You were right about the light.',
  },
  path: {
    src: '/photos/path.webp', alt: 'In a bright pink sari beside a tree-lined path',
    caption: 'A little detour', aside: 'The scenic route was your idea.',
  },
  shutters: {
    src: '/photos/shutters.webp', alt: 'Looking to the side by a pair of old blue shutters',
    caption: 'Looking casual', aside: 'The door got a second booking.',
  },
  portrait: {
    src: '/photos/portrait.webp', alt: 'Smiling indoors in white with a floral scarf',
    caption: 'Just because', aside: 'I like this one. That’s the caption.',
  },
  peace: {
    src: '/photos/peace.webp', alt: 'Making two peace signs against a blue sky',
    caption: 'Twice the peace', aside: 'Still some way to go on the quiet.',
  },
}

export type Photo = (typeof photos)[keyof typeof photos]
export const archive: Photo[] = Object.values(photos)
export const cover = [photos.doorway, photos.sunglasses, photos.green, photos.rooftop, photos.peace]

// Sample anecdotes. Change these and the letter to your own memories.
export const memories = [
  {
    title: 'The scenic route', photo: photos.lawn,
    text: 'You were so sure the exit was on the other side of the park. It took us a full lap to end up at the exact gate we’d come in through. I still take the long way when we go for walks.',
  },
  {
    title: 'Five more minutes', photo: photos.lights,
    text: 'We’d already said goodbye. Then you remembered one last thing and we stood by that wall talking for another forty minutes. I missed my bus. Worth it.',
  },
  {
    title: 'The sunglasses bit', photo: photos.sunglasses,
    text: 'You asked for a candid, so naturally we spent ten minutes working out what to do with your hands. We settled on the sunglasses. Excellent work from everyone involved.',
  },
  {
    title: 'Our spot upstairs', photo: photos.rooftop,
    text: 'We went up to the roof for a photo and stayed until the neighbours switched their lights on. I can’t remember what we talked about. I do remember going back up the next day.',
  },
]

export const letter = {
  greeting: `Dear ${name},`,
  paragraphs: [
    'I sat down to write something quite serious for your birthday. Then you sent me a picture of a dog that apparently looks like our old maths teacher.',
    'He does, actually.',
    'I’ve been thinking about how often I see something in the middle of a perfectly ordinary day and immediately want to tell you about it. Sometimes it’s actual news. Usually it’s a slightly unfortunate sign outside a shop.',
    'I like having someone who wants to hear both.',
    'You remember the things I mention once, in passing. You’ll text me on the morning of something I was nervous about a month ago, often before I’ve even had a chance to be nervous again. I notice every time. I don’t think I’ve ever properly thanked you for that.',
    'So, thank you. I’m really glad we’re friends.',
    `Happy ${age}th, ${name}. Let’s get coffee this week. I’ve got about six things to tell you and one of them is even quite important.`,
  ],
  signature: 'See you at coffee.',
}

export const vault = {
  intro: 'There’s one more thing in here.',
  hold: 'Hold to unlock',
  title: 'Dinner on me',
  detail: 'You pick the place. I’ll book the table and take care of the bill. Dessert is assumed.',
  finePrint: 'Valid for one dinner. No expiry date.',
}
