// Case studies for /projects/. One entry per real, client-approved project;
// /projects/<slug>/ is built from each entry and the /projects/ index lists
// them in this order.
//
// Rules for what goes in here:
// - Only projects the client has agreed to show and name.
// - Photos must be ours, from the actual site. A render is allowed only as
//   `render`, which the page labels "Artist's impression" every time it is
//   shown -- it is never a card image, a hero or the share image.
// - Name the -logo file of each photo. scripts/mark-photos.py makes it, along
//   with the small copy that cards and banners use. Never commit an unmarked
//   full-size photo: this repository is public.
// - Facts (build time, scope) come from the projects team, not from guesses.
// - Light Gauge Steel is always written in full, never "LGS".
// - Some clients must not be named at all. Give those projects a generic title,
//   slug, alt text and image file names (e.g. "Nairobi Housing Development").
//
// Two optional fields:
// - `href`: the project's write-up lives elsewhere (e.g. a blog post), so no
//   /projects/<slug>/ page is built; the card links there instead. Such an
//   entry needs only the card fields (title, sector, location, summary,
//   cardImage, cardAlt, scope, cta?).
// - `homepage: false`: listed on /projects/ but not in the homepage grid,
//   which is designed for exactly four cards.
const dir = '/assets/projects/karen-a-frame';
const kakamega = '/assets/projects/kakamega-shed';
const toa = '/assets/projects/toa-corporation';
const housing = '/assets/projects/nairobi-housing';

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
    heroImage: `${dir}/karen-a-frame-standing-seam-cladding-logo.webp`,
    // JPEG, not WebP: WhatsApp link previews do not reliably show WebP.
    shareImage: `${dir}/karen-a-frame-share-logo.jpg`,
    cardImage: `${dir}/karen-a-frame-truss-erection-2-v2-logo.webp`,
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
      { img: `${dir}/karen-a-frame-setting-out-logo.webp`, title: '1. Setting Out', desc: 'The steel floor frame is set out and levelled on concrete plinths.' },
      { img: `${dir}/karen-a-frame-assembly-logo.webp`, title: '2. Assembly', desc: 'Light Gauge Steel wall panels and trusses are assembled on site.' },
      { img: `${dir}/karen-a-frame-wall-frame-erection-logo.webp`, title: '3. Wall Frame', desc: 'The wall panels stand on the floor frame, ready for the roof.' },
      { img: `${dir}/karen-a-frame-truss-erection-1-logo.webp`, title: '4. Roof Trusses', desc: 'The steep A-frame trusses go up and give the building its shape.' },
      { img: `${dir}/karen-a-frame-skylight-framing-logo.webp`, title: '5. Purlins and Skylight', desc: 'Purlins run across the trusses, with an opening framed for the skylight.' },
      { img: `${dir}/karen-a-frame-standing-seam-cladding-logo.webp`, title: '6. Exterior Cladding', desc: 'Standing seam metal goes onto the walls and roof.' },
      { img: `${dir}/karen-a-frame-fibre-cement-interior-logo.webp`, title: '7. Interior Boards', desc: 'Fiber cement boards line the inside walls.' },
    ],
    gallery: [
      { src: `${dir}/karen-a-frame-truss-erection-2-v2-logo.webp`, alt: 'Workers inside the Light Gauge Steel frame as the A-frame trusses go up' },
      { src: `${dir}/karen-a-frame-purlin-installation-logo.webp`, alt: 'Purlins being fixed along the Light Gauge Steel A-frame trusses' },
      { src: `${dir}/karen-a-frame-gable-frame-logo.webp`, alt: 'The gable end of the Karen A-frame in bare Light Gauge Steel' },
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
    heroImage: `${kakamega}/kakamega-shed-finished-interior-view-logo.webp`,
    shareImage: `${kakamega}/kakamega-shed-share-logo.jpg`,
    cardImage: `${kakamega}/kakamega-shed-finished-logo.webp`,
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
      { img: `${kakamega}/kakamega-shed-truss-design-logo.webp`, title: '1. Design', desc: 'The roof trusses are designed in FRAMECAD software before anything is made.' },
      { img: `${kakamega}/kakamega-shed-erection-logo.webp`, title: '2. Erection', desc: 'The columns and first trusses go up on site.' },
      { img: `${kakamega}/kakamega-shed-trusses-logo.webp`, title: '3. Trusses', desc: 'The full set of Light Gauge Steel trusses spans the shed.' },
      { img: `${kakamega}/kakamega-shed-battening-logo.webp`, title: '4. Battening', desc: 'Battens are fixed across the trusses to carry the roof sheets.' },
      { img: `${kakamega}/kakamega-shed-roof-covering-logo.webp`, title: '5. Roof Cover', desc: 'The roof sheets go on, with clear panels to let in daylight.' },
      { img: `${kakamega}/kakamega-shed-finished-logo.webp`, title: '6. Finished', desc: 'The shed is complete and ready for events.' },
    ],
    gallery: [
      { src: `${kakamega}/kakamega-shed-batten-installation-logo.webp`, alt: 'Installers fixing battens across the Light Gauge Steel trusses of the Kakamega shed' },
      { src: `${kakamega}/kakamega-shed-roof-cover-nearly-complete-logo.webp`, alt: 'The Kakamega shed with its green roof cover nearly complete' },
      { src: `${kakamega}/kakamega-shed-finished-interior-view-logo.webp`, alt: 'Looking up at the finished Kakamega shed roof, with green sheets and clear daylight panels' },
    ],
    relatedProducts: ['light-gauge-steel', 'alternative-building'],
  },
  {
    slug: 'toa-corporation-mombasa',
    homepage: false,
    title: 'TOA Corporation Office Complex',
    seoTitle: 'TOA Corporation Mombasa: Light Gauge Steel Offices',
    sector: 'Commercial',
    location: 'Mombasa',
    summary:
      'A large office complex on the Mombasa waterfront, built in phases over about five months. We designed, supplied and installed the Light Gauge Steel, insulated the walls and clad the buildings in fiber cement boards inside and out.',
    metaDescription:
      'A Light Gauge Steel office complex on the Mombasa waterfront for TOA Corporation, with rockwool wall insulation and fiber cement cladding inside and out.',
    heroImage: `${toa}/toa-corporation-cladding-at-dusk-logo.webp`,
    shareImage: `${toa}/toa-corporation-share-logo.jpg`,
    cardImage: `${toa}/toa-corporation-finished-waterfront-logo.webp`,
    cardAlt: 'The finished TOA Corporation office blocks in Mombasa, white with blue roofs, with the port and the ocean behind',
    scope: ['Light Gauge Steel design, supply and installation', 'Rockwool wall insulation', 'Fiber cement cladding and eaves'],
    facts: [
      { icon: 'fa-location-dot', title: 'Location', desc: 'Mombasa, on the waterfront' },
      { icon: 'fa-building', title: 'Use', desc: 'Office complex' },
      { icon: 'fa-calendar-check', title: 'Build Time', desc: 'About 5 months, built in phases' },
      { icon: 'fa-layer-group', title: 'Our Scope', desc: 'Light Gauge Steel, rockwool wall insulation, and fiber cement boards for internal and external cladding and eaves' },
    ],
    intro:
      'TOA Corporation&rsquo;s office complex sits on the waterfront in Mombasa. It is a very large project, so it was built in phases over about five months. We designed, supplied and installed the <a href="/products/light-gauge-steel/">Light Gauge Steel</a> structure for the office blocks, insulated the walls with rockwool, and clad the buildings inside and out with <a href="/products/fiber-cement/">fiber cement boards</a>, eaves included.',
    stages: [
      { img: `${toa}/toa-corporation-setting-out-logo.webp`, title: '1. Setting Out', desc: 'The first Light Gauge Steel wall frames are set out along the slab.' },
      { img: `${toa}/toa-corporation-assembly-1-logo.webp`, title: '2. Panel Assembly', desc: 'Wall panels are assembled on site from Light Gauge Steel sections.' },
      { img: `${toa}/toa-corporation-erection-1-logo.webp`, title: '3. Erection', desc: 'The wall frames go up across each block.' },
      { img: `${toa}/toa-corporation-roof-trusses-logo.webp`, title: '4. Roof Trusses', desc: 'Light Gauge Steel roof trusses carry the roof sheets, and the cladding begins.' },
      { img: `${toa}/toa-corporation-rockwool-insulation-logo.webp`, title: '5. Insulation', desc: 'Rockwool goes into the walls between the steel studs.' },
      { img: `${toa}/toa-corporation-cladding-at-dusk-logo.webp`, title: '6. Cladding', desc: 'Fiber cement boards go on outside and in, eaves included, with the next wall panels stacked ready.' },
      { img: `${toa}/toa-corporation-finished-waterfront-logo.webp`, title: '7. Finished', desc: 'The completed office blocks, with the port and the ocean behind.' },
      { img: `${toa}/toa-corporation-finished-hall-logo.webp`, title: '8. Inside', desc: 'A finished hall, set with tables and chairs under the exposed roof trusses.' },
    ],
    gallery: [
      { src: `${toa}/toa-corporation-panels-logo.webp`, alt: 'Light Gauge Steel sections laid out on site at the TOA Corporation project' },
      { src: `${toa}/toa-corporation-assembly-2-logo.webp`, alt: 'An installer joining Light Gauge Steel members for a TOA Corporation wall panel' },
      { src: `${toa}/toa-corporation-assembly-3-logo.webp`, alt: 'Light Gauge Steel wall panels being screwed together on site in Mombasa' },
      { src: `${toa}/toa-corporation-assembly-4-logo.webp`, alt: 'Close-up of a Light Gauge Steel panel joint being fixed' },
      { src: `${toa}/toa-corporation-erection-2-logo.webp`, alt: 'Light Gauge Steel wall frames standing on the slab of a TOA Corporation office block' },
      { src: `${toa}/toa-corporation-erection-4-logo.webp`, alt: 'Light Gauge Steel wall framing going up at the TOA Corporation site' },
      { src: `${toa}/toa-corporation-men-at-work-logo.webp`, alt: 'Installers at work on the TOA Corporation office blocks' },
      { src: `${toa}/toa-corporation-fiber-cement-boards-logo.webp`, alt: 'Fiber cement boards stacked on site, ready for cladding' },
      { src: `${toa}/toa-corporation-eaves-1-logo.webp`, alt: 'Fiber cement eaves boards fixed under the roof edge' },
      { src: `${toa}/toa-corporation-external-cladding-logo.webp`, alt: 'Fiber cement boards being fixed to the outside of a TOA Corporation block' },
      { src: `${toa}/toa-corporation-finished-blocks-logo.webp`, alt: 'The finished TOA Corporation office blocks, white with blue trim' },
      { src: `${toa}/toa-corporation-finished-hall-2-logo.webp`, alt: 'Rows of tables and chairs in a finished hall at the TOA Corporation complex' },
    ],
    relatedProducts: ['light-gauge-steel', 'fiber-cement', 'alternative-building'],
  },
  {
    slug: 'nairobi-housing-development',
    title: 'Nairobi Housing Development',
    seoTitle: 'Nairobi Housing: Light Gauge Steel Roofs and DRS Tiles',
    sector: 'Residential',
    location: 'Nairobi',
    summary:
      'A housing development of three- and four-bedroom houses in Nairobi. We built the Light Gauge Steel roof structure and supplied the DRS stone-coated roofing tiles on every house, at about 21 days per roof.',
    metaDescription:
      'Light Gauge Steel roofs with DRS stone-coated tiles for a Nairobi housing development of three- and four-bedroom houses, at about 21 days per roof.',
    heroImage: `${housing}/nairobi-housing-finished-row-logo.webp`,
    shareImage: `${housing}/nairobi-housing-share-logo.jpg`,
    cardImage: `${housing}/nairobi-housing-finished-house-logo.webp`,
    cardAlt: 'Finished two-storey houses in a Nairobi housing development, with red stone-coated steel roof tiles',
    scope: ['Light Gauge Steel roof structure', 'DRS stone-coated roofing tiles', 'About 21 days per roof'],
    facts: [
      { icon: 'fa-location-dot', title: 'Location', desc: 'Nairobi' },
      { icon: 'fa-house', title: 'Use', desc: 'Housing development of three- and four-bedroom houses' },
      { icon: 'fa-calendar-check', title: 'Build Time', desc: 'About 21 days per roof, from steel delivery to tiles, fascia boards and gutters' },
      { icon: 'fa-layer-group', title: 'Our Scope', desc: 'Light Gauge Steel roof structure and DRS stone-coated roofing tiles, on every house' },
    ],
    intro:
      'This housing development in Nairobi is made up of three- and four-bedroom houses, built in phases. The walls are block; the roofs are ours. On every house we built the <a href="/products/light-gauge-steel/">Light Gauge Steel</a> roof structure and supplied the <a href="/products/drs-roofing-tiles/">DRS stone-coated steel roofing tiles</a>, made by Longbow International in England and backed by a 40-year transferable warranty. Each roof takes about 21 days, from delivery of the steel to the tiles, fascia boards and gutters.',
    stages: [
      { img: `${housing}/nairobi-housing-truss-assembly-1-logo.webp`, title: '1. Truss Assembly', desc: 'Light Gauge Steel trusses are assembled on the ground beside the houses.' },
      { img: `${housing}/nairobi-housing-labelled-truss-joint-logo.webp`, title: '2. Screw-Fixed Joints', desc: 'Every member is labelled, and the joints are screw-fixed.' },
      { img: `${housing}/nairobi-housing-fixing-wall-plate-logo.webp`, title: '3. Wall Plate', desc: 'A steel wall plate is fixed along the top of the block walls.' },
      { img: `${housing}/nairobi-housing-truss-lifting-logo.webp`, title: '4. Lifting', desc: 'Each truss is lifted up onto the walls.' },
      { img: `${housing}/nairobi-housing-truss-erection-logo.webp`, title: '5. Erection', desc: 'The trusses are stood up and fixed in place.' },
      { img: `${housing}/nairobi-housing-trusses-erected-logo.webp`, title: '6. Roof Structure', desc: 'The full Light Gauge Steel roof structure, ready for tiles.' },
      { img: `${housing}/nairobi-housing-finished-house-logo.webp`, title: '7. Finished', desc: 'DRS stone-coated tiles, fascia boards and gutters complete the roof.' },
    ],
    gallery: [
      { src: `${housing}/nairobi-housing-truss-assembly-2-logo.webp`, alt: 'Light Gauge Steel trusses laid out for assembly on site in Nairobi' },
      { src: `${housing}/nairobi-housing-screw-joining-logo.webp`, alt: 'Screw-fixed joint on a Light Gauge Steel roof truss' },
      { src: `${housing}/nairobi-housing-walls-before-trusses-logo.webp`, alt: 'Block-built houses waiting for their roofs while trusses are assembled' },
      { src: `${housing}/nairobi-housing-site-supervision-logo.webp`, alt: 'Pavilion site supervisor checking the roof work' },
      { src: `${housing}/nairobi-housing-truss-beside-house-logo.webp`, alt: 'An assembled Light Gauge Steel truss standing beside a house, ready to lift' },
      { src: `${housing}/nairobi-housing-truss-lifted-logo.webp`, alt: 'A Light Gauge Steel truss lifted onto the top of the walls' },
      { src: `${housing}/nairobi-housing-truss-from-inside-logo.webp`, alt: 'Looking up through the house at a newly fixed truss' },
      { src: `${housing}/nairobi-housing-trusses-erected-inside-logo.webp`, alt: 'The completed Light Gauge Steel roof structure seen from inside' },
      { src: `${housing}/nairobi-housing-finished-row-logo.webp`, alt: 'A row of finished houses with red stone-coated steel roofs' },
      { src: `${housing}/nairobi-housing-finished-row-next-to-site-logo.webp`, alt: 'Finished houses from the previous phase, next to the current site' },
      { src: `${housing}/nairobi-housing-finished-row-behind-fence-logo.webp`, alt: 'Finished houses behind the site fence' },
      { src: `${housing}/nairobi-housing-finished-rows-towards-gate-logo.webp`, alt: 'Rows of finished houses with stone-coated steel roofs' },
    ],
    relatedProducts: ['light-gauge-steel', 'drs-roofing-tiles'],
  },
  {
    // Mixx interior, written up as a blog post; the card links there. Named
    // as the owner asked: a bathroom in Garden Estate, Nairobi.
    slug: 'garden-estate-bathroom',
    href: '/blog/almasi-woods-shower-room-mixx-cement/',
    cta: 'Read the Project',
    title: 'Garden Estate Bathroom',
    sector: 'Interiors',
    location: 'Garden Estate, Nairobi',
    summary:
      'A bathroom in Garden Estate taken from bare plaster to a seamless Mixx Cement shower room, floor and vanity by our own installers in four days.',
    cardImage: '/assets/projects/garden-estate-bathroom/garden-estate-bathroom-card-logo.webp',
    cardAlt: 'A curved shower wall finished in seamless Mixx Cement in a Garden Estate bathroom',
    scope: ['Mixx Cement walls, floor and vanity', 'Supreme Seal in the shower', 'Four days on site'],
  },
];

// Where a project's card links: its own case-study page, or its write-up.
export const projectUrl = (p) => p.href ?? `/projects/${p.slug}/`;

// Projects that get a /projects/<slug>/ page of their own.
export const projectPages = caseStudies.filter((p) => !p.href);

// The four shown in the homepage grid.
export const homepageProjects = caseStudies.filter((p) => p.homepage !== false);
