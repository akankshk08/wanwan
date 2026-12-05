/**
 * ─────────────────────────────────────────────────────────────
 *  WEDDING CONFIGURATION — edit this file to personalise the
 *  invitation. Everything shown on screen comes from here.
 * ─────────────────────────────────────────────────────────────
 *  • Replace every value in [square brackets] with real details.
 *  • Leave a field as an empty string '' to hide that line.
 *  • Text is shown as plain text (HTML is not interpreted).
 */
const weddingConfig = {
  bride: {
    name: "Bride's Name", // short name used in calligraphy, e.g. first name
    fullName: "[Bride's Full Name]",
    parents: "[Daughter of Mr. & Mrs. Bride's Parents]",
  },
  groom: {
    name: "Groom's Name",
    fullName: "[Groom's Full Name]",
    parents: "[Son of Mr. & Mrs. Groom's Parents]",
  },

  // Scene 1 — The Welcome
  welcome: {
    eyebrow: 'Shubha Vivaha',
    title: 'A Royal Wedding Invitation',
    subtitle: 'An auspicious celebration of love',
  },

  // Scene 3 — The Invitation Reveal
  invitation: {
    blessing: 'With the blessings of our elders',
    message: 'we joyfully invite you to the wedding ceremony of',
  },

  // Scene 4 — Wedding Details
  ceremony: {
    title: 'Wedding Ceremony',
    dateDisplay: '[Day, Date Month Year]', // shown exactly as written
    muhurtham: '[Muhurtham Time]', // e.g. '9:30 AM – 10:30 AM'
    message: 'Your presence and blessings will make our celebration complete.',
    // Optional — fill these in to show an "Add to calendar" button on the last scene.
    // Use 24-hour local time in the format YYYY-MM-DDTHH:MM (no time zone).
    calendarStart: '', // e.g. '2027-02-14T09:30'
    calendarEnd: '', // e.g. '2027-02-14T12:00'
  },

  venue: {
    name: '[Venue Name]',
    address: '[Venue Address]',
    city: '[City, State]',
    // Optional https:// link to the venue on a map service. Leave '' to hide the button.
    mapUrl: '',
  },

  // Scene 6 — The Couple
  couple: {
    line: 'Two hearts, one sacred journey',
  },

  // Scene 7 — Save the Date
  saveTheDate: {
    heading: 'Save the Date',
    dateDisplay: '[Wedding Date]',
  },

  // Scene 8 — Closing
  closing: {
    message: 'We look forward to your gracious presence',
    signOff: 'With love and gratitude',
    hashtag: '', // optional, e.g. '#ForeverTogether'
  },

  music: {
    enabled: true,
    // Optional: put your own track in public/assets/audio/ and set e.g. '/assets/audio/theme.mp3'.
    // When empty, a gentle built-in tanpura & bell ambience is generated in the browser.
    src: '',
    volume: 0.55, // 0 – 1
  },

  // Seconds each scene stays on screen before the invitation moves on automatically.
  timing: {
    welcome: 7,
    entrance: 7,
    invitation: 9,
    details: 10,
    venue: 8,
    couple: 8,
    saveTheDate: 8,
    closing: 0, // 0 = stay on the final scene
  },

  meta: {
    pageTitle: 'Wedding Invitation',
  },
};

export default weddingConfig;
