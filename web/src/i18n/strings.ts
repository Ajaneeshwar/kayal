/*
  English source strings for every screen. The Malayalam lives in ml.json and comes from
  sarvam-translate:v1: run `node web/scripts/translate.mjs` on gon after adding or changing a
  string here, then copy ml.json back. Never write Malayalam by hand.

  This file must stay plain data (Node strips the types when the script imports it).
*/
export const en = {
  boatSearch: 'Search boats by name or registration',
  boatMatches: '{count} matching boats',
  showMore: 'Show {count} more',
  noBoatMatches: 'No boat matches',
  tagline: 'Proof of where fishing boat waste went',
  pageMissing: 'This page does not exist',
  chooseDoorHelp: 'Go back to the start and choose a door.',
  goHome: 'Go to the start',
  pickBoatFirst: 'Pick your boat first',
  inspectorFirst: 'Sign in as inspector',

  howTitle: 'How it works',
  sayTitle: 'Say it',
  sayBody: 'The crew says in Malayalam which waste they handed over, and where.',
  proveTitle: 'Prove it',
  proveBody: 'The phone’s location and a photo of the receipt back up the entry.',
  showTitle: 'Show it',
  showBody: 'Tourists and inspectors see the boat’s record, with a seal anyone can read.',

  footerBuiltFor: 'Built for India’s coast and fishing harbours',
  footerGoal: 'Cleaner harbours and coastal waters, one recorded handover at a time.',
  footerSource: 'Source on GitHub',
  footerBuiltWith: 'Built with',

  // The credits row above the footer (landing/Partners.tsx).
  creditsTitle: 'Powered by',
  partnerLabel: 'Hackathon partner',
  partnerSarvamNote: 'Runs speech, translation, Bulbul v4 Flash voice and model hosting in Kayal Log',

  signinTitle: 'Choose your door',
  signinSheetTitle: 'Sign in to Kayal Log',
  close: 'Close',
  crewTitle: 'Crew',
  crewBody: 'Log a waste handover by voice for your boat.',
  inspectorTitle: 'Inspector',
  inspectorBody: 'See every boat on one map, most overdue first.',
  guestTitle: 'Guest',
  guestBody: 'See any boat’s public record. No sign-in needed.',
  loggedDaysAgo: 'Logged {days} days ago',
  loggedDayAgo: 'Logged 1 day ago',

  yourBoat: 'Your boat',
  loadingBoats: 'Loading boats…',
  openCrew: 'Open the crew page',
  pinLabel: 'Inspector PIN',
  signIn: 'Sign in',
  pinWrong: 'That PIN is wrong. Check it and try again.',

  language: 'Language',
  langTitle: 'Choose your language',
  langEnNote: 'Everything in English',
  langMlNote: 'Everything in Malayalam',
  langBothNote: 'English, with Malayalam beside it',
  langLater: 'You can change this at the top of any page.',

  verified: 'Verified',
  declared: 'Declared only',
  overdue: 'Overdue',
  confirmed: 'Confirmed',
  disputed: 'Disputed',

  // The receiver door (landing/ReceiverDoor.tsx).
  receiverTitle: 'Receiver',
  receiverBody: 'Treatment plant desks, suction trucks and waste collectors confirm the handovers they received.',
  receiverPick: 'Your name',
  receiverCode: 'Your code',
  receiversLoading: 'Loading receivers…',
  receiversNone: 'No receivers are registered yet. Ask the inspector to add you.',
  receiversLoadFail: 'Could not load the receivers.',
  receiversRetry: 'Try again',
  receiverCodeEmpty: 'Enter your code first.',
  receiverCodeWrong: 'That code is wrong. Check it and try again.',
  receiverGone: 'That receiver is no longer registered. Pick your name again.',
  receiverOffline: 'Could not reach Kayal Log. Check the connection and try again.',
  receiverSlow: 'Kayal Log took too long to answer. Check the connection and try again.',
} as const;

export type StringKey = keyof typeof en;
