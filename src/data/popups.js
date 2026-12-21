// The popup box on the homepage. Each visitor sees a message once, the first
// time they open the homepage while it is running. Add one by adding a block to
// the list below; nothing else needs to change.
//
//   id       A short name of its own, such as 'decra-offer-2027'. A visitor who
//            has seen an id won't see it again for six months, so give a new
//            message a new id.
//   start,   First and last day shown, both included. 'YYYY-MM-DD' runs once.
//   end      'MM-DD' comes round every year, and can have a time, such as
//            '12-31 23:59'. In a visitor's own time zone.
//   logo     true shows our logo at the top.
//   image    A photo or poster under public/, such as '/assets/popups/offer.jpg'.
//            With no title or text, the poster fills the box. A changed picture
//            needs a new file name, because browsers keep the old one for a year.
//   imageAlt What the picture says, for people who can't see it. Needed with
//            image; if it is a poster, include the words on it.
//   title, text, signOff
//            The message. text can be a list, with one entry for each paragraph.
//   notice   An extra line that drops off by itself after its last day, such as
//            office closing dates: { text: '...', until: 'YYYY-MM-DD' }. The rest
//            of the message carries on. Update it each year. \u00a0 is a space that keeps
//            a date on one line.
//   button   An optional button, such as { label: 'Get a Quote', href: '/#contact' }.
//   theme    'christmas' or 'new-year' adds drawings. Leave it out for a plain box.
//
// Only one box shows at a time: if dates overlap, the first in the list wins.
// To look at one before its dates, open the homepage with ?popup=<id>, such as
// /?popup=christmas.
//
// An example offer:
//
//   {
//     id: 'mixx-offer-march-2027',
//     start: '2027-03-01',
//     end: '2027-03-31',
//     image: '/assets/popups/mixx-offer-march-2027.jpg',
//     imageAlt: 'A bathroom finished in Mixx Cement',
//     title: 'The offer in a few words',
//     text: 'What the visitor gets, and until when.',
//     button: { label: 'Get a Quote', href: '/?service=Mixx%20Cement#contact' },
//   },
export const popups = [
  {
    id: 'christmas',
    start: '12-01',
    end: '12-26',
    theme: 'christmas',
    logo: true,
    title: 'Merry Christmas',
    text: [
      'To our clients, partners and friends: thank you for your trust and support this year.',
      'We wish you and your family a joyful Christmas and a happy New Year.',
    ],
    notice: {
      text: 'Our last working day is Wednesday 23\u00a0December. We reopen on Monday 4\u00a0January\u00a02027.',
      until: '2026-12-26',
    },
    signOff: 'From all of us at Pavilion Master Builders',
  },
  // Same dates as the fireworks (NewYear in BaseLayout.astro). On a visitor's
  // first page the fireworks spell out their message, then this box opens.
  {
    id: 'new-year',
    start: '12-31 23:59',
    end: '01-10',
    theme: 'new-year',
    logo: true,
    title: 'Happy New Year',
    text: [
      'Thank you for being part of our journey over the past year.',
      'We wish you and your family good health, happiness and success in the year ahead.',
    ],
    notice: { text: 'Our office reopens on Monday 4\u00a0January\u00a02027.', until: '2027-01-03' },
    signOff: 'From all of us at Pavilion Master Builders',
  },
];
