/* ============================================================================
   EVERY WORD OF THE SITE LIVES IN THIS FILE.

   How to edit
   - Change only the text between the quotes '...'.
   - If your text contains an apostrophe, use double quotes: "It's us".
   - Anything that looks like [ADD SOMETHING] is a placeholder. Replace the
     whole thing, brackets included. Placeholders are NEVER shown to the
     visitor: the site hides them or uses a general line instead.
   - Run  npm run content  to list the placeholders you have left.
   ========================================================================== */

export type Speaker = 'me' | 'friend'

export type ChatItem =
  | { type: 'note'; text: string } //                    narration, centred
  | { type: 'message'; from: Speaker; text: string } //  a chat bubble
  | { type: 'hesitate'; from: Speaker } //               typing dots that give up

export interface Milestone {
  title: string
  /** Optional, e.g. 'Autumn 2024'. Leave '' to hide it. */
  date: string
  /** Shown when the milestone is tapped. */
  message: string
  /** Shown instead while `message` is still a placeholder. */
  fallback: string
}

export interface Question {
  prompt: string
  options: string[]
  /** Position of the right answer: 0 is the first option. Use null if every answer is fine. */
  correct: number | null
  right: string
  wrong: string
}

export const story = {
  /* ---------------------------------------------------------------- NAMES */
  names: {
    me: '[ADD YOUR NAME]',
    friend: '[ADD HER NAME]',
  },

  /* ------------------------------------------------------- SCENE 1: INTRO */
  intro: {
    title: 'What if we never met?',
    subtitle: 'Two years. Thousands of messages. One unexpected friendship.',
    button: 'Begin our story',
  },

  /* --------------------------------------------------- SCENE 2: CLASSROOM */
  classroom: {
    lesson: "Today's lesson: the third conditional",
    rule: 'if + had + past participle',
    lines: [
      'It started somewhere ordinary...',
      'An English course.',
      "Two people who didn't know how much a simple meeting could change.",
    ],
    next: 'Continue',
    button: 'Then came the messages',
  },

  /* ---------------------------------------------------- SCENE 3: MESSAGES
     Put your REAL messages here. Until you do, a message shows up as a
     wordless bubble, so nothing invented is ever passed off as real.
     You can add, remove or reorder lines freely.                          */
  chat: {
    title: 'The chat',
    status: 'Two years and still going',
    // Part 1
    opening: [
      { type: 'note', text: 'Every long chat starts with someone going first.' },
      { type: 'message', from: 'me', text: '[ADD THE WAY YOU USUALLY START A CHAT]' },
      { type: 'message', from: 'friend', text: '[ADD A TYPICAL REPLY OF HERS]' },
      { type: 'note', text: 'At this point, it still looked like a normal conversation.' },
    ] as ChatItem[],
    openingButton: 'Keep reading',
    // Part 2
    middle: [
      { type: 'message', from: 'friend', text: '[ADD A REAL INSIDE JOKE]' },
      { type: 'message', from: 'me', text: '[ADD A FUNNY MEMORY]' },
      { type: 'message', from: 'me', text: '[ADD A TYPICAL PHRASE]' },
      { type: 'message', from: 'friend', text: '[ADD A MESSAGE THAT ALWAYS MAKES YOU LAUGH]' },
      { type: 'note', text: 'It made sense to exactly two people.' },
      { type: 'note', text: 'A new message just arrived. What do you do?' },
    ] as ChatItem[],
    // The playful choice. Both reactions lead back to the story.
    choice: [
      {
        label: 'Leave it on read',
        effect: 'flicker' as const,
        reaction: [
          { type: 'note', text: 'Seen.' },
          { type: 'hesitate', from: 'me' },
          { type: 'hesitate', from: 'me' },
          { type: 'note', text: 'Somewhere, a joke is slowly losing its confidence.' },
        ] as ChatItem[],
      },
      {
        label: 'Reply in 0.4 seconds',
        effect: 'burst' as const,
        reaction: [
          { type: 'note', text: 'Replied before the message finished arriving.' },
          { type: 'note', text: '"Sorry, I was busy" is no longer available as an excuse.' },
        ] as ChatItem[],
      },
    ],
    // Part 3
    ending: [
      { type: 'message', from: 'me', text: '[ADD SOMETHING ONLY YOU WOULD SAY]' },
      { type: 'message', from: 'friend', text: '[ADD SOMETHING ONLY SHE WOULD SAY]' },
      { type: 'note', text: 'And so it went, message after message.' },
      { type: 'note', text: 'But somebody had to type first.' },
    ] as ChatItem[],
    endingButton: 'What if nobody had?',
  },

  /* --------------------------------------------------- SCENE 4: TWO PATHS */
  paths: {
    question: 'What if we had never met?',
    alternate: 'What if we had never crossed paths?',
    real: 'Show me our real story.',
    visited: 'Visited',
  },

  alternate: {
    label: 'Imagined',
    rule: 'Third conditional: for things that never happened.',
    beats: [
      {
        left: 'One of them picks a different course.',
        right: 'The other picks a different evening.',
        text: 'Two ordinary lives, both perfectly on schedule.',
        distance: 0.36, // how far apart the two lights drift (0 to 0.4)
      },
      {
        left: 'A good joke, and nobody to send it to.',
        right: 'A long day, and a quiet phone.',
        text: "Nothing is wrong. Something just doesn't have a name.",
        distance: 0.4,
      },
      {
        left: 'One side of the street.',
        right: 'The other side of the street.',
        text: 'Once, they walk right past each other. Neither looks up.',
        distance: 0.07,
      },
      {
        left: '',
        right: '',
        text: 'And they go on being strangers, without ever finding out.',
        distance: 0.38,
      },
    ],
    next: 'Keep watching',
    ending: "But that's not the story we got.",
    button: 'Show me our real story',
    back: 'Back to the two paths',
  },

  /* ---------------------------------------------------- SCENE 5: TIMELINE
     Add, delete or reorder the { ... } blocks as you like.                */
  timeline: {
    rule: 'Past simple: for things that really happened.',
    title: 'Two years of friendship',
    hint: 'Tap a moment to open it.',
    milestones: [
      {
        title: 'The day we met',
        date: '',
        message: '[ADD WHAT YOU REMEMBER ABOUT THE DAY YOU MET]',
        fallback: 'A classroom, a seat, a hello. It looked like any other day, which is exactly how it got past us.',
      },
      {
        title: 'The first conversation',
        date: '',
        message: '[ADD HOW YOU STARTED TALKING]',
        fallback: 'Nobody writes down the first thing they say to a future best friend. Nobody knows they should.',
      },
      {
        title: 'The inside jokes',
        date: '',
        message: '[ADD YOUR BEST INSIDE JOKE]',
        fallback: 'Impossible to explain to anyone else. That is how you know they are good ones.',
      },
      {
        title: 'The messages that lasted longer than expected',
        date: '',
        message: '[ADD A CHAT THAT WENT ON FOREVER]',
        fallback: 'Some conversations end with goodnight. Others say goodnight and then keep going.',
      },
      {
        title: 'The moments that became memories',
        date: '',
        message: '[ADD A MOMENT YOU STILL THINK ABOUT]',
        fallback: 'They never announce themselves. You only notice later, when you catch yourself smiling.',
      },
      {
        title: 'Two years later',
        date: '',
        message: '[ADD WHERE YOU ARE NOW]',
        fallback: 'Still talking. Still laughing. Still not out of things to say.',
      },
    ] as Milestone[],
    button: 'Take the final test',
    back: 'See the other path again',
  },

  /* -------------------------------------------------------- SCENE 6: QUIZ
     Up to three questions. A question is used once its prompt and at least
     two of its options are real. Until then the site plays the generic
     English-test mini-game below, which claims to know nothing private.   */
  quiz: {
    title: 'Pop quiz',
    intro: 'You met in an English class. There was always going to be a test.',
    start: 'Pick up the pen',
    skip: 'Skip the test',
    next: 'Next question',
    handIn: 'Hand it in',
    passed: 'Passed, with distinction.',
    passedNote: 'Your prize is a letter.',
    button: 'Open the letter',

    custom: [
      {
        prompt: '[ADD QUESTION: which of these is our inside joke?]',
        options: ['[ADD OPTION 1]', '[ADD OPTION 2]', '[ADD OPTION 3]'],
        correct: 0,
        right: 'Of course you knew.',
        wrong: 'Really? Try again.',
      },
      {
        prompt: '[ADD QUESTION: which phrase do I say far too often?]',
        options: ['[ADD OPTION 1]', '[ADD OPTION 2]', '[ADD OPTION 3]'],
        correct: 0,
        right: 'Guilty as charged.',
        wrong: 'Close. Try again.',
      },
      {
        prompt: '[ADD QUESTION: which shared memory is the funniest?]',
        options: ['[ADD OPTION 1]', '[ADD OPTION 2]', '[ADD OPTION 3]'],
        correct: null,
        right: 'Every answer here is correct.',
        wrong: '',
      },
    ] as Question[],

    generic: [
      {
        prompt: 'If we had never met, my phone battery ____ a lot longer.',
        options: ['would have lasted', 'will lasted', 'had would last'],
        correct: 0,
        right: 'Correct. Your grammar is great. The battery is not.',
        wrong: 'Somewhere, an English teacher just sighed. Try again.',
      },
      {
        prompt: 'We ____ friends for two years.',
        options: ['are being', 'have been', 'was'],
        correct: 1,
        right: 'Correct. It started in the past and it is still going.',
        wrong: 'Grammatically brave. Try again.',
      },
      {
        prompt: 'It is too late now. You ____ get rid of this friendship.',
        options: ["can't", "couldn't if you tried", 'are not allowed to'],
        correct: null,
        right: 'All three are correct. The examiner is biased.',
        wrong: '',
      },
    ] as Question[],
  },

  /* ------------------------------------------------------ SCENE 7: LETTER */
  letter: {
    greeting: '[ADD A GREETING, e.g. Dear ...]',
    paragraphs: [
      'Two years ago, we were just two people who happened to meet at an English course.',
      'Neither of us knew that ordinary beginning would turn into so many conversations, jokes, and memories.',
      "It's funny how something so simple can become such an important part of your life.",
      'Thank you for all the conversations, all the laughs, and all the moments that made these two years special.',
      "I'm genuinely glad we met.",
      'Happy two years of friendship.',
      'And if I could go back to that day, I would still want our paths to cross.',
    ],
    signature: '[ADD YOUR SIGNATURE]',
    showAll: 'Show the whole letter',
    button: 'One last thing',
  },

  finale: {
    rule: "Present perfect: for things that started in the past and aren't over.",
    lines: ['Two years down.', 'Our story continues.'],
    days: 730, // one star per day
    daysNote: 'Every star up there is one day of it. All 730.',
    replay: 'Start again from the beginning',
  },

  /* ------------------------------------------------------- MUSIC (OPTIONAL)
     1. Put an audio file you have the right to use in the  public  folder.
     2. Write its name here, e.g. 'music.mp3'. Leave '' for no music.      */
  music: '',
}
