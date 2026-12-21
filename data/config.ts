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

// Sample anecdotes. Replace these with your own memories.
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
    'Twenty, huh? I still think we need an adult around sometimes, and apparently, that’s us now. Slightly concerning.',
    'Jokes aside, there’s something I probably don’t say often enough.',
    'Somewhere along the way, you became family to me. I couldn’t tell you exactly when it happened, but I know that I love you the way I love my own family. And I hope you never have to question that.',
    'Whenever the world gets a little too mean, come to me. You don’t have to pretend you’re okay, explain everything perfectly, or worry about being a burden. You can cry, rant, complain, or just sit in silence. We’ll figure it out together.',
    'And please, give yourself a little more credit.',
    'You’re capable of so much more than you sometimes allow yourself to believe. Take chances. Make mistakes. Change your mind. Start over if you need to. You’re twenty, and you have plenty of time to become the person you want to be.',
    'Don’t let a few bad days convince you that you have a bad life. And don’t let someone else’s inability to see your worth make you forget it yourself.',
    'I’m proud of you, even on the days when you aren’t particularly proud of yourself.',
    'I hope you build a life that feels like yours. One where you laugh often, sleep peacefully, and have people around you who make being yourself feel easy.',
    'And wherever life takes us, remember that you’ll always have someone in your corner.',
  ],
  closing: `Happy ${age}th birthday, ${name}.`,
  signature: 'love you , piggy',
}

export const vault = {
  intro: 'There’s one more thing in here.',
  hold: 'Hold to unlock',
  title: 'Dinner’s on you',
  detail: 'You pick the place. I’ll book the table. You pay the bill. I made the website.',
  finePrint: 'Valid for one dinner. No expiry date.',
}
