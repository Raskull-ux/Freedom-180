// Static content: journal prompts, help lines, small-step ideas.
// Help lines were checked against official sources on Dec 11, 2026 (see docs/SOURCES.md).

export const PROMPTS = [
  'What almost pulled you off track today, and what kept you on?',
  'What does a good day look like for you right now? Be specific.',
  'Who do you trust enough to text when it gets hard? What stops you from texting them?',
  'What were you trying to fix or protect the first time you used?',
  'Name one thing you did today that the old you would not have done.',
  'What time of day is hardest for you? What could you put in that slot instead?',
  'What would you tell someone on day one of what you are doing?',
  'What are you still carrying that is not yours to carry?',
  'Write about a person you want to show up for. What does showing up look like?',
  'What does your body need from you this week?',
  'What is one promise you can keep to yourself tomorrow?',
  'What feeling do you try hardest to avoid? Where do you feel it in your body?',
  'What are you proud of that nobody else knows about?',
  'Describe a place where you feel calm. When were you last there?',
  'What would change in your life if you stopped hiding this part of it?',
  'What did a rough day teach you that a good day could not?',
  'Who do you owe an apology to, including yourself? What would you say?',
  'What is money, time or energy going to now that used to go somewhere else?',
  'Write the text you wish someone would send you today.',
  'What does "freedom" mean to you, in your own words?',
  'What triggered you this week? Was it a person, a place, a feeling or a time?',
  'List three small things that made today a little easier.',
  'What would you do with an extra hour of clear head every day?',
  'Where are you being too hard on yourself? Where are you letting yourself off easy?',
  'What does help look like for you, and what does it not look like?',
  'Write about the last time you laughed for real.',
  'What is one boundary you need to set, and with who?',
  'If this month was a chapter in your story, what would it be called?',
  'What are you building that is bigger than a streak?',
  'What would you want your kid, your friend or your younger self to know about this?',
];

export function promptForDate(key) {
  // Same prompt all day, changes daily, cycles through the list.
  const n = key.split('-').reduce((a, b) => a * 31 + Number(b), 7);
  return { id: Math.abs(n) % PROMPTS.length, text: PROMPTS[Math.abs(n) % PROMPTS.length] };
}

export const HELP_LINES = [
  {
    name: 'Emergency',
    detail: 'Someone is not breathing, will not wake up, or is in danger right now.',
    actions: [{ label: 'Call 911', href: 'tel:911' }],
  },
  {
    name: '988 Suicide and Crisis Lifeline',
    detail: 'Free, 24/7. Call, text or chat. Covers thoughts of suicide, emotional distress, and problems with drug or alcohol use.',
    actions: [
      { label: 'Call 988', href: 'tel:988' },
      { label: 'Text 988', href: 'sms:988' },
      { label: 'Chat online', href: 'https://chat.988lifeline.org' },
    ],
  },
  {
    name: 'SAMHSA National Helpline',
    detail: 'Free, confidential, 24/7, 365 days a year. Treatment referral and information in English and Spanish. TTY 1-800-487-4889. You can also text your ZIP code to 435748 (English only).',
    actions: [
      { label: 'Call 1-800-662-4357', href: 'tel:18006624357' },
      { label: 'Text ZIP to 435748', href: 'sms:435748' },
    ],
  },
  {
    name: 'Never Use Alone',
    detail: 'Peer-run, 24/7. If you are going to use alone, call. They stay on the line, and if you stop responding they send EMS to the location you gave. No judgment, no lecture.',
    actions: [
      { label: 'Call 800-484-3731', href: 'tel:8004843731' },
      { label: 'Backup 877-696-1996', href: 'tel:8776961996' },
    ],
  },
];

export const SMALL_STEP_IDEAS = [
  'Drink a full glass of water before noon',
  'Walk for 10 minutes',
  'Text one person you trust',
  'Write three lines in the journal',
  'Go to bed 30 minutes earlier',
  'Eat one real meal before 2 PM',
  'Delete one number or app that pulls you back',
  'Put the next appointment in your phone calendar',
];

export const DISCLAIMER =
  'Freedom 180 is a peer support and self-tracking tool. It is not medical care, therapy or a treatment program, and it does not give medical advice. Talk to your doctor or care team about medication and treatment decisions.';
