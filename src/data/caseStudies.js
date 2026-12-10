// Case studies for /projects/. One entry per real, client-approved project;
// /projects/<slug>/ is built from each entry and the /projects/ index lists
// them in this order.
//
// Rules for what goes in here:
// - Only projects the client has agreed to show and name.
// - Photos must be ours, from the actual site. A render is allowed only as
//   `render`, which the page labels "Artist's impression" every time it is
//   shown -- it is never a card image, a hero or the share image.
// - Facts (build time, scope) come from the projects team, not from guesses.
// - Light Gauge Steel is always written in full, never "LGS".
const dir = '/assets/projects/karen-a-frame';
const kakamega = '/assets/projects/kakamega-shed';

export const caseStudies = [
  {
    slug: 'karen-a-frame',
    title: 'Karen A-Frame',
    seoTitle: 'Karen A-Frame: Light Gauge Steel Resort Unit',
    sector: 'Hospitality',
    location: 'Karen, Nairobi',
    summary:
      'An A-frame resort unit in Karen, framed in Light Gauge Steel and lined with fiber cement boards. Assembly, installation and cladding took about five weeks.',
    metaDescription:
      'A Light Gauge Steel A-frame resort unit in Karen, Nairobi: framed, clad and lined with fiber cement boards in about five weeks. See the build stage by stage.',
    heroImage: `${dir}/karen-a-frame-standing-seam-cladding.webp`,
    // JPEG, not WebP: WhatsApp link previews do not reliably show WebP.
    shareImage: `${dir}/karen-a-frame-share.jpg`,
    cardImage: `${dir}/karen-a-frame-truss-erection-2.webp`,
    cardAlt: 'Light Gauge Steel A-frame trusses standing over the floor frame of the Karen resort unit',
    scope: ['Light Gauge Steel frame', 'Fiber cement boards', 'About 5 weeks on site'],
    facts: [
      { icon: 'fa-location-dot', title: 'Location', desc: 'Karen, Nairobi' },
      { icon: 'fa-hotel', title: 'Use', desc: 'Resort unit' },
      { icon: 'fa-calendar-check', title: 'Build Time', desc: 'About 5 weeks for assembly, installation and cladding' },
      { icon: 'fa-layer-group', title: 'Our Scope', desc: 'Light Gauge Steel frame and fiber cement boards' },
    ],
    intro:
      'This A-frame unit was built for a resort in Karen, on a wooded site. We built the floor, walls and steep roof trusses in <a href="/products/light-gauge-steel/">Light Gauge Steel</a>, then lined the interior with <a href="/products/fiber-cement/">fiber cement boards</a>. The outside is finished in standing seam metal, with a skylight framed into the roof. Assembly, installation and cladding took about five weeks.',
    stages: [
      { img: `${dir}/karen-a-frame-setting-out.webp`, title: '1. Setting Out', desc: 'The steel floor frame is set out and levelled on concrete plinths.' },
      { img: `${dir}/karen-a-frame-assembly.webp`, title: '2. Assembly', desc: 'Light Gauge Steel wall panels and trusses are assembled on site.' },
      { img: `${dir}/karen-a-frame-wall-frame-erection.webp`, title: '3. Wall Frame', desc: 'The wall panels stand on the floor frame, ready for the roof.' },
      { img: `${dir}/karen-a-frame-truss-erection-1.webp`, title: '4. Roof Trusses', desc: 'The steep A-frame trusses go up and give the building its shape.' },
      { img: `${dir}/karen-a-frame-skylight-framing.webp`, title: '5. Purlins and Skylight', desc: 'Purlins run across the trusses, with an opening framed for the skylight.' },
      { img: `${dir}/karen-a-frame-standing-seam-cladding.webp`, title: '6. Exterior Cladding', desc: 'Standing seam metal goes onto the walls and roof.' },
      { img: `${dir}/karen-a-frame-fibre-cement-interior.webp`, title: '7. Interior Boards', desc: 'Fiber cement boards line the inside walls.' },
    ],
    gallery: [
      { src: `${dir}/karen-a-frame-truss-erection-2.webp`, alt: 'Workers inside the Light Gauge Steel frame as the A-frame trusses go up' },
      { src: `${dir}/karen-a-frame-purlin-installation.webp`, alt: 'Purlins being fixed along the Light Gauge Steel A-frame trusses' },
      { src: `${dir}/karen-a-frame-gable-frame.webp`, alt: 'The gable end of the Karen A-frame in bare Light Gauge Steel' },
    ],
    render: {
      src: `${dir}/karen-a-frame-render.webp`,
      alt: "Artist's impression of the finished Karen A-frame: dark standing seam roof with skylights, glazed gable and an entrance deck with stairs",
      caption: "Artist's impression of the finished design. Not a photograph of the site.",
    },
    relatedProducts: ['a-frame-structures', 'light-gauge-steel', 'fiber-cement'],
  },
  {
    slug: 'kakamega-multipurpose-shed',
    title: 'Kakamega Multipurpose Shed',
    seoTitle: 'Kakamega Multipurpose Shed: Light Gauge Steel',
    sector: 'Events',
    location: 'Kakamega',
    summary:
      'A multipurpose shed in Kakamega, used mostly for events. We designed, supplied and installed the Light Gauge Steel structure, and it was finished, roof cover included, in about 21 days.',
    metaDescription:
      'A Light Gauge Steel events shed in Kakamega, designed, supplied and installed by Pavilion and finished in about 21 days, roof cover included.',
    heroImage: `${kakamega}/kakamega-shed-finished-interior-view.webp`,
    shareImage: `${kakamega}/kakamega-shed-share.jpg`,
    cardImage: `${kakamega}/kakamega-shed-finished.webp`,
    cardAlt: 'The finished Kakamega multipurpose shed, an open-sided Light Gauge Steel structure with a green roof',
    scope: ['Light Gauge Steel design', 'Supply and installation', 'About 21 days, start to finish'],
    facts: [
      { icon: 'fa-location-dot', title: 'Location', desc: 'Kakamega' },
      { icon: 'fa-people-group', title: 'Use', desc: 'Multipurpose shed, mostly for events' },
      { icon: 'fa-calendar-check', title: 'Build Time', desc: 'About 21 days from start to finish, including the roof cover' },
      { icon: 'fa-layer-group', title: 'Our Scope', desc: 'Designed, supplied and installed the Light Gauge Steel structure' },
    ],
    intro:
      'This open-sided shed in Kakamega is used mostly for events. We designed the <a href="/products/light-gauge-steel/">Light Gauge Steel</a> roof trusses in FRAMECAD software, then supplied and installed the steel structure on site. From start to finish, including the roof cover, it took about 21 days.',
    stages: [
      { img: `${kakamega}/kakamega-shed-truss-design.webp`, title: '1. Design', desc: 'The roof trusses are designed in FRAMECAD software before anything is made.' },
      { img: `${kakamega}/kakamega-shed-erection.webp`, title: '2. Erection', desc: 'The columns and first trusses go up on site.' },
      { img: `${kakamega}/kakamega-shed-trusses.webp`, title: '3. Trusses', desc: 'The full set of Light Gauge Steel trusses spans the shed.' },
      { img: `${kakamega}/kakamega-shed-battening.webp`, title: '4. Battening', desc: 'Battens are fixed across the trusses to carry the roof sheets.' },
      { img: `${kakamega}/kakamega-shed-roof-covering.webp`, title: '5. Roof Cover', desc: 'The roof sheets go on, with clear panels to let in daylight.' },
      { img: `${kakamega}/kakamega-shed-finished.webp`, title: '6. Finished', desc: 'The shed is complete and ready for events.' },
    ],
    gallery: [
      { src: `${kakamega}/kakamega-shed-batten-installation.webp`, alt: 'Installers fixing battens across the Light Gauge Steel trusses of the Kakamega shed' },
      { src: `${kakamega}/kakamega-shed-roof-cover-nearly-complete.webp`, alt: 'The Kakamega shed with its green roof cover nearly complete' },
      { src: `${kakamega}/kakamega-shed-finished-interior-view.webp`, alt: 'Looking up at the finished Kakamega shed roof, with green sheets and clear daylight panels' },
    ],
    relatedProducts: ['light-gauge-steel', 'alternative-building'],
  },
];
