import { whatsapp, waLink } from './site.js';

// ============================================================================
// Product detail content. One entry per product, keyed by slug.
// Each page is generated from this file by src/pages/products/[slug].astro,
// so all product pages share one template and stay visually consistent.
//
// A product has: slug, title, tag, tagline, heroImage, intro, highlights[],
// and an ordered `sections` array. Supported section `type`s:
//   feature-grid : heading, intro?, items:[{img?|icon?|step?, title, desc?, spec?}]
//                  `icon` is a Font Awesome 6 solid class name, e.g. 'fa-bolt';
//                  `step` is a number, rendered as a numbered process stage.
//                  cols?: 3|4 fixes the column count; fit?: 'contain' shows
//                  whole tile strips on a light panel instead of cropping.
//                  Items may carry swatches:[{name, img}] (colour chips).
//   spec-table   : heading, intro?, columns:[], rows:[[]], collapsible?: 'Label'
//                  (collapsible starts the table closed behind that label)
//   colour       : heading, intro?, images:[{src, caption?}]
//   split        : heading, intro?, image, imageAlt, caption?, items:[]
//   benefits     : heading, intro?, columns?:1|2, items:[]
//   gallery      : heading?, intro?, images:[]   (src strings or {src, alt})
// A product may also set shareImage (JPEG for link previews), ctaHeading and
// ctaBody. Add or remove sections freely: the template renders what's present.
// ============================================================================

// Decra colour chips for a profile card: names as printed in the colour guide,
// images cropped from it into /assets/roofing-decra/colours/.
const decraColours = (key, names) => names.map((name) => ({
  name,
  img: `/assets/roofing-decra/colours/decra-${key}-${name.replace(' (patched)', '').toLowerCase().replace(/ /g, '-')}.webp`,
}));

// Mixx colour chips for a finish card: names as printed on the Pavilion colour
// charts (Vogue Green is printed "Vouge"), images cropped from them.
const mixxColours = (range, names) => names.map((name) => ({
  name,
  img: `/assets/mixx-cement/colours/mixx-${range}-${name.toLowerCase().replace(/ /g, '-')}.webp`,
}));

// DRS colour chips, cropped from the DRS colour chart (every profile comes in
// every colour, so the page shows them once for the whole profile section).
const drsColours = (names) => names.map((name) => ({
  name,
  img: `/assets/roofing-drs/colours/drs-${name.toLowerCase().replace(/ /g, '-')}.webp`,
}));

export const productDetails = {
  // Rebuilt Dec 2026 around why to buy genuine Decra from Pavilion, rather than
  // the brochure. Owner-confirmed: Pavilion is the exclusive genuine Decra
  // distributor in Kenya and supplies AND installs; genuine tiles carry a DECRA
  // stamp on the back; Decra's own photos may be used. The warranty is 50 years
  // (owner, Dec 2026); no lifespan figure is given. Written for search on
  // "Decra roofing Kenya", "genuine Decra" and "Decra roofing price in Kenya".
  // Profile specs and colour names come from the Pavilion Decra colour guide
  // (/assets/roofing-decra/decra-colour-guide.jpeg).
  'decra-roofing': {
    slug: 'decra-roofing',
    brand: 'Decra',
    title: 'Decra Roofing',
    h1: 'Genuine Decra Roofing in Kenya',
    seoTitle: 'Genuine Decra Roofing in Kenya',
    tag: 'Exclusive Genuine Decra Distributor',
    tagline: 'Genuine Decra stone-coated steel roofing, supplied and installed by Kenya\u2019s exclusive Decra distributor, with a 50-year warranty.',
    metaDescription: 'Genuine Decra roofing tiles in Kenya, supplied and installed by the exclusive Decra distributor. Six profiles, 36 colours and a 50-year warranty. Free quote.',
    heroImage: '/assets/roofing-decra/decra-roof-example-01.jpeg',
    intro: 'Pavilion Master Builders is the exclusive distributor of genuine Decra roofing in Kenya. Decra roofing tiles are stone-coated steel: pressed from steel and coated in natural stone chips, so you get the look of a classic tile roof at a fraction of the weight, on a roof that resists rust, corrosion and UV. We supply the tiles from our Nairobi office and our own team installs them, from the site visit to the last ridge cap, with a 50-year warranty on the finished genuine Decra roof. Building new? Decra sits well on a <a href="/products/light-gauge-steel/">Light Gauge Steel</a> roof structure, which we also design and build.',
    highlights: [
      { icon: 'fa-certificate', title: 'Exclusive Distributor', desc: 'Genuine Decra in Kenya comes through us.' },
      { icon: 'fa-helmet-safety', title: 'Supplied & Installed', desc: 'One team from the quote to the finished roof.' },
      { icon: 'fa-shield-halved', title: '50-Year Warranty', desc: 'On genuine Decra tiles, fixed with Decra nails.' },
      { icon: 'fa-feather', title: 'Light Steel Roof', desc: 'About 6kg per m\u00b2, far lighter than clay tiles.' },
    ],
    ctaHeading: 'Ready for a Genuine Decra Roof?',
    ctaBody: 'Tell us about your roof and we\u2019ll arrange a site visit and a free quote.',
    faqs: [
      { q: 'How can I tell if Decra roofing is genuine?', a: 'Turn a tile over: every genuine Decra tile has the DECRA stamp on the back. In Kenya, genuine Decra comes through Pavilion Master Builders, the exclusive distributor, and only genuine Decra carries the 50-year Decra warranty.' },
      { q: 'Do you install Decra roofs, or only supply the tiles?', a: 'Both. We supply genuine Decra tiles and accessories, and our own team installs them, so one company is responsible for your roof from the quote to the finished job.' },
      { q: 'What warranty does a Decra roof have?', a: 'Genuine Decra roofing tiles come with a 50-year warranty when they are fixed with genuine Decra nails. Fake stone-coated tiles do not carry the Decra warranty, so check for the DECRA stamp on the back of the tile before you buy.' },
      { q: 'Can Decra go on a low-pitched roof?', a: 'The Heritage profile can be fitted on roofs pitched from 12\u00b0. The other five profiles need a pitch of at least 15\u00b0.' },
      { q: 'Is a Decra roof noisy in the rain?', a: 'No. The stone-chip coating softens the sound of rain, so a Decra roof is much quieter than bare metal sheets.' },
      { q: 'How much does Decra roofing cost in Kenya?', a: 'It depends on the profile, the size and pitch of your roof, and the trims and accessories needed to finish it. We visit the site and give you a free, itemised quote for supply and installation. Be wary of \u201cDecra\u201d sold far below the going price: it is often not genuine and carries no Decra warranty.' },
      { q: 'How many Decra tiles do I need per square metre?', a: 'About 2.15 tiles per square metre of roof for the Heritage, Shingle, Milano and Shake profiles, and 2 for the two Fortiza profiles, before allowing for cuts at hips and valleys. We measure your roof and work out the exact number in your quote.' },
      { q: 'Where can I buy genuine Decra roofing in Kenya?', a: 'From Pavilion Master Builders, the exclusive distributor of genuine Decra in Kenya. Contact our Nairobi office for a site visit and a free quote, or call +254 705 697 163.' },
      { q: 'Is every stone-coated tile Decra?', a: 'No. Decra is a brand, but many people in Kenya call any stone-coated steel tile \u201cDecra\u201d. Only genuine Decra has the DECRA stamp on the back of every tile and comes with the 50-year Decra warranty.' },
    ],
    sections: [
      {
        type: 'split',
        heading: 'Make Sure It\u2019s Genuine Decra',
        intro: 'Stone-coated tiles that look like Decra are sold all over Kenya. Only genuine Decra comes with the Decra warranty, so check before you buy.',
        image: '/assets/roofing-decra/profiles/decra-genuine-stamp.webp',
        imageAlt: 'The DECRA name stamped on the back of a genuine Decra tile',
        caption: 'The DECRA stamp on the back of every genuine tile',
        items: [
          'Turn a tile over: every genuine tile has the DECRA stamp on the back.',
          'Buy from Pavilion Master Builders, the exclusive distributor of genuine Decra in Kenya.',
          'Fix it with genuine Decra nails: they are required for the warranty.',
        ],
        cta: { href: '/blog/how-to-spot-fake-decra-roofing-tiles/', label: 'How to Spot Fake Decra' },
      },
      {
        type: 'feature-grid',
        heading: 'Choose Your Profile and Colour',
        intro: 'Six genuine Decra profiles, each with its own colour range. Patched colours have a mottled, multi-tone finish.',
        cols: 3,
        fit: 'contain',
        items: [
          { img: '/assets/roofing-decra/profiles/decra-heritage.webp', title: 'Heritage', desc: 'A classic curved tile, and the one for the lowest roofs: pitches from 12\u00b0.', swatches: decraColours('heritage', ['Garnet', 'Charcoal', 'Burgundy', 'Sage', 'Teak', 'Terracotta', 'Sapphire', 'Cedar', 'Pepper']) },
          { img: '/assets/roofing-decra/profiles/decra-shingle.webp', title: 'Shingle', desc: 'The layered look of a traditional shingle roof.', swatches: decraColours('shingle', ['Bark', 'Eclipse', 'Portland', 'Sunset', 'Ravine', 'Terracotta', 'Willow', 'Charcoal']) },
          { img: '/assets/roofing-decra/profiles/decra-milano.webp', title: 'Milano', desc: 'Deep, rounded barrels for a bold Mediterranean roofline.', swatches: decraColours('milano', ['Rosso', 'Burgundy', 'Charcoal']) },
          { img: '/assets/roofing-decra/profiles/decra-shake.webp', title: 'Shake', desc: 'The rugged texture of split timber shakes.', swatches: decraColours('shake', ['Teak', 'Pepper', 'Charcoal', 'Sage']) },
          { img: '/assets/roofing-decra/profiles/decra-fortiza-tile.webp', title: 'Fortiza Tile', desc: 'A wider tile with a clean, modern line.', swatches: decraColours('fortiza-tile', ['Dark Grey', 'Red', 'Green', 'Brown']) },
          { img: '/assets/roofing-decra/profiles/decra-fortiza-shingle.webp', title: 'Fortiza Shingle', desc: 'Wide shingles with a modern, patterned finish.', swatches: decraColours('fortiza-shingle', ['Bruno (patched)', 'Brown', 'Storm (patched)', 'Dark Grey', 'Lava (patched)', 'Red', 'Saffron (patched)', 'Bark (patched)']) },
        ],
      },
      {
        type: 'feature-grid',
        heading: 'How It Works With Pavilion',
        intro: 'One team takes your roof from the first visit to the warranty.',
        cols: 4,
        items: [
          { step: '1', title: 'Site Visit & Quote', desc: 'We measure the roof, help you choose a profile and colour, and send a free quote.' },
          { step: '2', title: 'Supply', desc: 'Genuine Decra tiles with the foil, nails, ridges, barges, flashings and valleys, all trims in your tile colour.' },
          { step: '3', title: 'Installation', desc: 'Our own installers fix the tiles, ridges, flashings and valleys.' },
          { step: '4', title: '50-Year Warranty', desc: 'Your finished genuine Decra roof is covered for 50 years.' },
        ],
      },
      {
        type: 'spec-table',
        heading: 'Decra, Mabati or Clay Tiles?',
        intro: 'How a genuine Decra roof compares with mabati sheets and the clay tiles Kenyan homes were roofed with before stone-coated steel.',
        columns: ['', 'Genuine Decra', 'Mabati Sheets', 'Clay Tiles'],
        rows: [
          ['Weight', 'About 6kg per m\u00b2', 'Very light', 'Heavy: around 40\u201360kg per m\u00b2'],
          ['Rain noise', 'Quiet: the stone chips soften the sound', 'Loud in heavy rain', 'Quiet'],
          ['Look', 'Tile look, in six profiles', 'Sheet look', 'Classic tile look'],
          ['Breakage', 'Steel tiles do not crack', 'Can dent', 'Brittle: can crack when walked on or struck'],
          ['Roof structure', 'Light timber or Light Gauge Steel', 'Light timber or Light Gauge Steel', 'Heavier trusses for the extra weight'],
          ['Warranty', '50 years on genuine Decra', 'Depends on brand and gauge', 'Depends on the manufacturer'],
        ],
      },
      {
        type: 'feature-grid',
        heading: 'Decra Roofing Price in Kenya',
        intro: 'We price every Decra roof from a site visit, in a free quote that lists the tiles, trims and installation. Four things set the price.',
        cols: 4,
        items: [
          { icon: 'fa-layer-group', title: 'Profile', desc: 'Each of the six Decra profiles is priced differently.' },
          { icon: 'fa-ruler-combined', title: 'Roof Size and Pitch', desc: 'About 2 tiles cover a square metre, so the roof area sets the tile count.' },
          { icon: 'fa-puzzle-piece', title: 'Trims and Accessories', desc: 'Ridges, barges, valleys, flashings, foil and Decra nails, all in your tile colour.' },
          { icon: 'fa-helmet-safety', title: 'Installation', desc: 'Fitted by our own team. Height, hips and valleys add to the work.', link: { href: '/?service=Decra%20Roofing#contact', label: 'Get a free Decra quote' } },
        ],
      },
      {
        type: 'gallery',
        heading: 'Genuine Decra Roofs',
        images: [
          { src: '/assets/roofing-decra/decra-roof-example-01.jpeg', alt: 'A house with a dark genuine Decra stone-coated steel roof' },
          { src: '/assets/roofing-decra/decra-roof-example-02.jpeg', alt: 'Close-up of red genuine Decra tiles' },
          { src: '/assets/roofing-decra/decra-roof-example-03.jpeg', alt: 'A two-storey house roofed in red genuine Decra tiles' },
          { src: '/assets/roofing-decra/decra-roof-example-04.jpeg', alt: 'A building with a steep genuine Decra shingle roof' },
        ],
      },
      {
        type: 'spec-table',
        heading: 'Full Specifications',
        collapsible: 'Show sizes, weights and minimum pitch for every profile',
        columns: ['Profile', 'Overall Length', 'Length of Cover', 'Cover Width', 'Weight / m\u00b2', 'Min. Pitch'],
        rows: [
          ['Heritage', '1320mm', '1260mm', '370mm', '6.4kg', '12\u00b0'],
          ['Shingle', '1310mm', '1250mm', '370mm', '6.6kg', '15\u00b0'],
          ['Milano', '1320mm', '1260mm', '370mm', '6.4kg', '15\u00b0'],
          ['Shake', '1320mm', '1260mm', '370mm', '6.6kg', '15\u00b0'],
          ['Fortiza Tile', '1335mm', '1250mm', '400mm', '5.8kg', '15\u00b0'],
          ['Fortiza Shingle', '1330mm', '1245mm', '400mm', '5.8kg', '15\u00b0'],
        ],
      },
    ],
  },
  // Rebuilt Dec 2026 around DRS supplied and installed by Pavilion, instead of
  // the brochure's spec tables. Specs come from Pavilion's DRS brochure; the
  // owner confirmed Pavilion supplies AND installs DRS and that no one else
  // sells it in Kenya. DRS costs less than Decra, but the owner does not want
  // that said: it is presented as an alternative, and the page offers to quote
  // both. Product shots are cropped from the brochure; the roof photos are our
  // own Nairobi housing development (never name that client).
  'drs-roofing-tiles': {
    slug: 'drs-roofing-tiles',
    brand: 'DRS',
    title: 'DRS Roofing Tiles',
    tag: 'Only From Pavilion in Kenya',
    tagline: 'Stone-coated steel roof tiles with a 40-year transferable warranty, supplied and installed by Pavilion Master Builders, the only source of DRS in Kenya.',
    metaDescription: 'DRS stone-coated steel roof tiles in Kenya, supplied and installed by Pavilion: six profiles, nine colours and a 40-year transferable warranty.',
    heroImage: '/assets/projects/nairobi-housing/nairobi-housing-finished-row.webp',
    // JPEG share image: WhatsApp link previews don't reliably show WebP.
    shareImage: '/assets/projects/nairobi-housing/nairobi-housing-share.jpg',
    intro: 'DRS roofing tiles are stone-coated steel: a light, strong steel core finished in natural stone chips, in six profiles and nine colours. They are made by Longbow International in England, and in Kenya they are available only from Pavilion Master Builders. We supply the tiles with every trim and accessory, and our own team installs them, on timber or on <a href="/products/light-gauge-steel/">Light Gauge Steel</a> roof structures. Every DRS roof carries a 40-year weatherproof warranty that passes to later owners of the property.',
    highlights: [
      { icon: 'fa-certificate', title: 'Only From Pavilion', desc: 'No one else in Kenya sells DRS.' },
      { icon: 'fa-helmet-safety', title: 'Supplied & Installed', desc: 'Tiles, trims and fitting by our own team.' },
      { icon: 'fa-shield-halved', title: '40-Year Warranty', desc: 'Transfers to later owners of the property.' },
      { icon: 'fa-feather', title: 'Light Steel Roof', desc: 'About 5.7kg per m², on a 0.4mm steel core.' },
    ],
    ctaHeading: 'Planning a DRS Roof?',
    ctaBody: 'Send us your roof plan or measurements and we’ll quote DRS supplied and installed. Weighing it up against Decra? We can quote both for the same roof.',
    faqs: [
      { q: 'Where can I buy DRS roofing tiles in Kenya?', a: 'Only from Pavilion Master Builders. We supply DRS tiles with all their trims and accessories, and our own team installs them.' },
      { q: 'Should I choose DRS or Decra?', a: 'Both are stone-coated steel roofs, and we supply and install both. Decra is the original stone-coated steel brand, with a 50-year warranty. DRS, made by Longbow International in England, is an alternative with a 40-year transferable warranty. Tell us about your roof and we can quote both so you can compare.' },
      { q: 'Can DRS tiles go on a Light Gauge Steel roof?', a: 'Yes. On our Nairobi housing development we built the Light Gauge Steel roof structures and roofed them in DRS. The tiles can also be fixed on a timber roof structure.' },
      { q: 'What warranty do DRS tiles have?', a: 'A 40-year limited weatherproof warranty and a 20-year surface-coating warranty, both starting on the date of installation and both transferable to later owners. The full cost of a valid claim is covered for the first 20 years of the weatherproof warranty and the first 10 years of the coating warranty; after that, the cost is shared on a pro-rata basis.' },
      { q: 'What are DRS roofing tiles made of?', a: 'A 0.4mm high-strength steel core, protected on both sides by an alu-zinc layer (AZ120) and a protective coat. On top, a basecoat bonds natural stone chips to the tile, and an acrylic resin finish seals them.' },
      { q: 'How many DRS tiles do I need per square metre?', a: 'About 2.1 tiles per square metre for every profile. Each tile weighs about 2.7kg, so the roof covering weighs about 5.7kg per square metre.' },
      { q: 'How much does a DRS roof cost in Kenya?', a: 'It depends on the profile, the size and pitch of your roof, and the trims and accessories needed to finish it. Send us your roof plan or measurements for a free quote for supply and installation.' },
    ],
    sections: [
      {
        type: 'gallery',
        heading: 'DRS on Our Projects',
        intro: 'We built the Light Gauge Steel roof structures for this housing development in Nairobi and roofed them in red DRS tiles.',
        images: [
          { src: '/assets/projects/nairobi-housing/nairobi-housing-finished-house.webp', alt: 'Two-storey houses in Nairobi with red DRS stone-coated steel roofs' },
          { src: '/assets/projects/nairobi-housing/nairobi-housing-finished-row-next-to-site.webp', alt: 'A row of finished houses with DRS roofs' },
          { src: '/assets/projects/nairobi-housing/nairobi-housing-finished-rows-towards-gate.webp', alt: 'Rows of houses roofed with DRS stone-coated steel tiles' },
          { src: '/assets/projects/nairobi-housing/nairobi-housing-finished-row-behind-fence.webp', alt: 'Finished houses with DRS roofs behind the site fence' },
        ],
        more: { href: '/projects/nairobi-housing-development/', label: 'See the whole project' },
      },
      {
        type: 'feature-grid',
        heading: 'Choose Your Profile and Colour',
        intro: 'Six profiles, and every one comes in all nine colours.',
        cols: 3,
        swatches: drsColours(['Clay Red', 'Red', 'Coffee', 'Orange', 'Green', 'Blue', 'Brown', 'Grey', 'Black']),
        items: [
          { img: '/assets/roofing-drs/drs-heritage.webp', title: 'Heritage', desc: 'A classic, gently curved tile that suits most homes.' },
          { img: '/assets/roofing-drs/drs-milano.webp', title: 'Milano', desc: 'Deep, rounded barrels for a bold, Mediterranean-style roofline.' },
          { img: '/assets/roofing-drs/drs-roman.webp', title: 'Roman', desc: 'The traditional Roman tile shape, in light steel.' },
          { img: '/assets/roofing-drs/drs-shake.webp', title: 'Shake', desc: 'The textured look of split timber shakes, without timber’s upkeep.' },
          { img: '/assets/roofing-drs/drs-shingle.webp', title: 'Shingle', desc: 'A flat, layered shingle look for modern homes.' },
          { img: '/assets/roofing-drs/drs-w-tile.webp', title: 'W-Tile', desc: 'A crisp W-shaped tile for a neat, modern roofline.' },
        ],
      },
      {
        type: 'feature-grid',
        heading: 'How It Works With Pavilion',
        intro: 'One team from the quote to the last ridge piece.',
        cols: 4,
        items: [
          { step: '1', title: 'Plans & Quote', desc: 'Send your roof plan or measurements and we quote supply and installation.' },
          { step: '2', title: 'Supply', desc: 'Tiles plus every trim: valleys, barges, hips, side flashing and flat sheet.' },
          { step: '3', title: 'Installation', desc: 'Our team fixes the roof on timber or Light Gauge Steel roof structures.' },
          { step: '4', title: '40-Year Warranty', desc: 'Weatherproof cover from the day of installation, transferable to later owners.' },
        ],
      },
      {
        type: 'split',
        heading: 'DRS or Decra?',
        intro: 'We supply and install both stone-coated steel roofs, so we can help you choose without pushing one brand.',
        image: '/assets/roofing-drs/drs-heritage.webp',
        imageAlt: 'A DRS Heritage stone-coated steel roof tile',
        items: [
          'Both are stone-coated steel: light, strong and finished in natural stone chips.',
          'Decra is the original stone-coated steel brand, with a 50-year warranty.',
          'DRS is made by Longbow International in England, with a 40-year transferable warranty.',
          'Not sure? We can quote both for the same roof so you can compare.',
        ],
        cta: { href: '/products/decra-roofing/', label: 'See Decra Roofing' },
      },
      {
        type: 'spec-table',
        heading: 'Full Specifications',
        intro: 'Every profile is 420mm wide, weighs about 2.7kg and needs about 2.1 tiles per square metre.',
        collapsible: 'Show sizes and coverage for every profile',
        columns: ['Profile', 'Tile Length', 'Installed Length', 'Installed Width', 'Coverage per Tile', 'Tiles per m²', 'Weight per Tile'],
        rows: [
          ['Heritage', '1,345mm', '1,280mm', '370mm', '0.473m²', '2.1', '2.7kg'],
          ['Milano', '1,345mm', '1,245mm', '370mm', '0.46m²', '2.1', '2.7kg'],
          ['Roman', '1,360mm', '1,280mm', '370mm', '0.473m²', '2.1', '2.7kg'],
          ['Shake', '1,355mm', '1,280mm', '370mm', '0.473m²', '2.1', '2.7kg'],
          ['Shingle', '1,345mm', '1,300mm', '370mm', '0.481m²', '2.1', '2.7kg'],
          ['W-Tile', '1,345mm', '1,280mm', '370mm', '0.473m²', '2.1', '2.7kg'],
        ],
      },
    ],
  },
  // Rebuilt Dec 2026 around Pavilion's own Light Gauge Steel projects instead
  // of FRAMECAD partner copy. Owner-confirmed: we make our frames in-house and
  // our projects team designs them in FRAMECAD software (don't feature the
  // machine); we offer design and drawings, frames for other contractors, or
  // the full build; "up to 40% faster" is our own estimate against traditional
  // materials and stays. Photos are all ours: the sharpest site photos (the case studies')
  // are used, not the framed lgs-01..03 screenshots. Never name the Nairobi housing client.
  'light-gauge-steel': {
    slug: 'light-gauge-steel',
    title: 'Light Gauge Steel',
    tag: 'Designed & Made In-House',
    tagline: 'Light Gauge Steel roof trusses, wall panels and floors, designed by our projects team and made in-house. We design it, supply the frames or build the whole thing.',
    metaDescription: 'Light Gauge Steel construction in Kenya: frames designed in FRAMECAD and made in-house by Pavilion. Design, frame supply or full build, up to 40% faster.',
    heroImage: '/assets/projects/toa-corporation/toa-corporation-men-at-work.webp',
    intro: 'Light Gauge Steel replaces timber and block in a building’s frame with light, galvanised steel: roof trusses, wall panels and floor joists. Our projects team designs every frame in FRAMECAD software and we make the frames in-house, so they arrive on site ready to stand up. We can provide the design and drawings, supply the frames to your contractor, or handle the whole build, as we have for a resort unit in Karen, an events shed in Kakamega, offices in Mombasa and a housing development in Nairobi. By our estimate, it builds up to 40% faster than traditional materials. <a href="/projects/">See all our projects</a>.',
    highlights: [
      { icon: 'fa-bolt', title: 'Up to 40% Faster', desc: 'Our estimate against traditional building materials.' },
      { icon: 'fa-industry', title: 'Made In-House', desc: 'Designed in FRAMECAD software by our projects team.' },
      { icon: 'fa-compass-drafting', title: 'Design to Build', desc: 'Drawings, frames for your builder, or the whole build.' },
      { icon: 'fa-shield-halved', title: 'Galvanised Steel', desc: 'Termites can’t eat it, and it won’t rot or warp.' },
    ],
    ctaHeading: 'Planning a Light Gauge Steel Build?',
    ctaBody: 'Send us your drawings or tell us about your project, and we’ll quote for the design, the frames or the whole build.',
    faqs: [
      { q: 'What is Light Gauge Steel construction?', a: 'Building a frame from cold-formed, galvanised steel sections instead of timber or block: roof trusses, wall panels and floor joists. Our projects team designs each frame in FRAMECAD software, and we make the frames in-house.' },
      { q: 'Is Light Gauge Steel faster than traditional construction?', a: 'Yes. By our estimate, a Light Gauge Steel build can be up to 40% faster than building with traditional materials, because the frames are designed and made before work starts on site. Our Kakamega multipurpose shed was finished, roof cover included, in about 21 days.' },
      { q: 'Do you make the frames yourselves?', a: 'Yes. Our projects team designs every frame in FRAMECAD software, and we make the trusses, wall panels and floor joists in-house.' },
      { q: 'Can you supply frames to my own contractor?', a: 'Yes. Depending on your project, we can provide the design and drawings only, make and deliver the frames for your contractor to assemble, or handle the whole build.' },
      { q: 'Can I use Light Gauge Steel roof trusses on a block house?', a: 'Yes. On our Nairobi housing development we built Light Gauge Steel roof structures on block-walled houses, at about 21 days per roof, and roofed them in stone-coated steel tiles.' },
      { q: 'Does Light Gauge Steel rust or get termites?', a: 'Termites can’t eat steel, and it won’t rot or warp the way timber can. The steel is galvanised to protect it from rust, and like any frame it should be detailed to keep water out.' },
      { q: 'How is a Light Gauge Steel building finished?', a: 'Like any frame, it is clad, lined and roofed. On our projects we have used fiber cement boards inside and out, Rockwool insulation in the walls, standing-seam sheets and stone-coated steel roof tiles.' },
      { q: 'How much does a Light Gauge Steel building cost?', a: 'It depends on the size and design of the building, and on whether you need the design, the frames or the whole build. Send us your drawings or describe your project for a free quote.' },
    ],
    sections: [
      {
        type: 'feature-grid',
        heading: 'Our Light Gauge Steel Projects',
        intro: 'Real builds, photographed on site, with how long each one took.',
        cols: 4,
        items: [
          { img: '/assets/projects/karen-a-frame/karen-a-frame-truss-erection-2-v2.webp', title: 'Karen A-Frame', desc: 'A resort unit in Karen, framed in Light Gauge Steel and lined with fiber cement boards.', spec: 'About 5 weeks', link: { href: '/projects/karen-a-frame/', label: 'View project' } },
          { img: '/assets/projects/kakamega-shed/kakamega-shed-finished.webp', title: 'Kakamega Multipurpose Shed', desc: 'An events shed we designed, supplied and installed, roof cover included.', spec: 'About 21 days', link: { href: '/projects/kakamega-multipurpose-shed/', label: 'View project' } },
          { img: '/assets/projects/toa-corporation/toa-corporation-finished-waterfront.webp', title: 'TOA Corporation Office Complex', desc: 'Waterfront offices in Mombasa: design, supply, installation, insulation and cladding.', spec: 'About 5 months, in phases', link: { href: '/projects/toa-corporation-mombasa/', label: 'View project' } },
          { img: '/assets/projects/nairobi-housing/nairobi-housing-finished-house.webp', title: 'Nairobi Housing Development', desc: 'Light Gauge Steel roof structures for three- and four-bedroom houses.', spec: 'About 21 days per roof', link: { href: '/projects/nairobi-housing-development/', label: 'View project' } },
        ],
      },
      {
        type: 'feature-grid',
        heading: 'What We Make',
        intro: 'Every frame is designed for its building and made in-house.',
        cols: 3,
        items: [
          { img: '/assets/projects/nairobi-housing/nairobi-housing-trusses-erected.webp', title: 'Roof Trusses', desc: 'For new Light Gauge Steel buildings, or on block walls in place of timber trusses.' },
          { img: '/assets/projects/karen-a-frame/karen-a-frame-wall-frame-erection.webp', title: 'Wall Panels', desc: 'Load-bearing and partition walls, made as panels that stand up on site.' },
          { img: '/assets/projects/karen-a-frame/karen-a-frame-setting-out.webp', title: 'Floors & Joists', desc: 'Floor panels and joists for raised and upper floors.' },
        ],
      },
      {
        type: 'feature-grid',
        heading: 'Design, Frames or the Whole Build',
        intro: 'Work with us at the stage your project needs.',
        cols: 3,
        items: [
          { icon: 'fa-compass-drafting', title: 'Design & Drawings', desc: 'Our projects team designs and engineers the frame in FRAMECAD software and produces the drawings.' },
          { icon: 'fa-truck', title: 'Frames for Your Builder', desc: 'We make the trusses, wall panels and floors in-house and deliver them ready for your contractor to assemble.' },
          { icon: 'fa-helmet-safety', title: 'The Whole Build', desc: 'We design, make and erect the frame, and can add the roofing, cladding and insulation.' },
        ],
      },
      {
        type: 'split',
        heading: 'Why It Builds Faster',
        intro: 'Most of the work on a Light Gauge Steel building happens before anyone reaches site.',
        image: '/assets/projects/toa-corporation/toa-corporation-assembly-1.webp',
        imageAlt: 'Light Gauge Steel wall panels stacked on site in Mombasa, ready to stand up',
        items: [
          'Every frame is designed in FRAMECAD software by our projects team.',
          'We make the frames in-house, and they arrive as wall panels and trusses ready to stand up.',
          'The frame needs no time to cure, so the roof can follow straight away.',
          'By our estimate, up to 40% faster than traditional materials. Our Kakamega shed took about 21 days, start to finish.',
        ],
        cta: { href: '/blog/why-light-gauge-steel-builds-faster/', label: 'Read Why It Builds Faster' },
      },
    ],
  },

  // Rebuilt Dec 2026 around redoing rooms over existing tiles, with Pavilion's
  // own installers and showroom, instead of the manufacturer's sales copy.
  // Owner-confirmed: one 12.5kg bag + 5L binder covers 17.5 m² at two coats
  // (35 m² is one coat); Pavilion installs AND sells for DIY; application
  // training is planned for 2027 (a plan: no dates); the non-Pavilion Mixx
  // photos are used with permission; the showcase job is "a bathroom in
  // Garden Estate, Nairobi". Colour names come from the three Pavilion charts.
  'mixx-cement': {
    slug: 'mixx-cement',
    title: 'Mixx Cement',
    tag: 'Decorative Micro-Cement',
    tagline: 'Seamless micro-cement walls, floors and showers, laid over your existing tiles. Applied by our own installers, or supplied for you to apply.',
    metaDescription: 'Mixx micro-cement in Kenya: seamless walls, floors and showers over existing tiles, no demolition. Applied by us or sold for DIY. See samples in Nairobi.',
    heroImage: '/assets/blog/almasi-woods-shower/curved-shower-wall.jpg',
    intro: 'Mixx is a decorative micro-cement: a thin, hand-trowelled coat that turns walls, floors, showers and worktops into one seamless surface, with no grout lines. Because it goes straight over existing tiles, plaster or screed, a dated bathroom or kitchen can be transformed without demolition, rubble or weeks of disruption. Pavilion Master Builders\u2019 own installers apply it, or we can supply everything for you to apply yourself. One 12.5kg bag with 5 litres of Neutral Binder covers about 17.5 m\u00b2 at the standard two coats.',
    highlights: [
      { icon: 'fa-layer-group', title: 'Over Existing Tiles', desc: 'No demolition and no rubble to clear.' },
      { icon: 'fa-calendar-check', title: 'Days, Not Weeks', desc: 'Our Garden Estate shower room took four days.' },
      { icon: 'fa-shower', title: 'Showers & Wet Areas', desc: 'Sealed with Supreme Seal for daily water.' },
      { icon: 'fa-palette', title: '24 Colours', desc: 'Across wall, floor and outdoor ranges.' },
    ],
    ctaHeading: 'Ready to Redo a Room With Mixx?',
    ctaBody: 'Send us photos of the space, or visit our Vision Plaza showroom, and we\u2019ll quote for your surfaces.',
    faqs: [
      { q: 'Can Mixx go over existing tiles?', a: 'Yes. Mixx goes directly over sound existing tiles, plaster or screed, so there is no demolition or rubble. Cracked, loose or moving surfaces must be repaired first, because a cement-based finish follows what is underneath it.' },
      { q: 'Can Mixx be used in a shower?', a: 'Yes. Showers and other wet areas get an extra coat of Supreme Seal, a two-part polyurethane sealer made for surfaces that are regularly exposed to water.' },
      { q: 'How much does Mixx cost per m\u00b2?', a: 'It depends on the surface, its condition, the finish and whether it is a wet area that needs Supreme Seal. As a guide, one 12.5kg bag with 5 litres of Neutral Binder covers about 17.5 m\u00b2 at two coats, and there is usually no demolition to pay for. Send us photos and rough measurements for an accurate quote.' },
      { q: 'Does Mixx crack?', a: 'Mixx is applied in thin coats with Neutral Binder, which improves its flexibility and limits shrinkage as it dries. Cracks in the surface underneath must be repaired before application, which is why preparation and an experienced installer matter as much as the product.' },
      { q: 'How do you clean Mixx?', a: 'Wipe it with warm water and a mild, pH-neutral cleaner using a soft cloth or mop. Avoid scouring pads, abrasive powders and strong acidic or bleach-based cleaners, which wear down the sealer.' },
      { q: 'Can I buy Mixx and apply it myself?', a: 'Yes. We sell Mixx plaster, Neutral Binder and every sealer for DIY projects, and can advise on the right finish and quantities. Hands-on application training is planned for 2027; ask us to let you know when dates are set.' },
    ],
    sections: [
      {
        type: 'gallery',
        heading: 'Our Work: A Garden Estate Bathroom',
        intro: 'Our installers took a bathroom in Garden Estate, Nairobi, from bare plaster to a seamless Mixx shower room, floor and vanity in four days.',
        images: [
          { src: '/assets/blog/almasi-woods-shower/curved-shower-wall.jpg', alt: 'A curved shower wall finished in seamless Mixx Cement, in a bathroom in Garden Estate, Nairobi' },
          { src: '/assets/blog/almasi-woods-shower/shower-floor-drain.jpg', alt: 'The Mixx Cement shower floor falling to a stainless-steel drain, with no grout lines' },
          { src: '/assets/blog/almasi-woods-shower/vanity-tile-insets.jpg', alt: 'A built-in Mixx Cement vanity with small hand-painted tile insets' },
          { src: '/assets/blog/almasi-woods-shower/installers-trowelling.jpg', alt: 'Two Pavilion Master Builders installers trowelling Mixx Cement onto a wall' },
        ],
        more: { href: '/blog/almasi-woods-shower-room-mixx-cement/', label: 'Read how we did it' },
      },
      {
        type: 'feature-grid',
        heading: 'Choose Your Finish and Colour',
        intro: 'Three ranges and 24 colours. See every colour full size at our showroom.',
        cols: 3,
        items: [
          { img: '/assets/mixx-cement/finishes/designer-wall.jpeg', title: 'Designer Wall', desc: 'For interior walls, ceilings, worktops and vanities, including showers.', swatches: mixxColours('designer-wall', ['Wish List', 'Vogue Green', 'Cutting Edge', 'Grey Matter', 'Midnight Charcoal', 'Old Soul', 'Blending In', 'Most Wanted', 'Just Cruising', 'Balancing Act']) },
          { img: '/assets/mixx-cement/finishes/easy-floor.jpeg', title: 'Easy Floor', desc: 'For floors: over existing tiles, new screed or previously coated floors.', swatches: mixxColours('easy-floor', ['Rain Queen', 'Cracked Clay', 'Wet Cement', 'Off Shutter', 'Head Over Heels', 'Steamed Milk', 'Coastal Plain', 'Bleached Linen']) },
          { img: '/assets/mixx-cement/finishes/outdoor-plaster.jpeg', title: 'Outdoor Plaster', desc: 'A tough exterior coat with a mottled finish, mixed with water instead of binder.', swatches: mixxColours('outdoor-plaster', ['Stone', 'Smoke', 'Ash', 'Shadow', 'Ivory', 'Bone']) },
        ],
      },
      {
        type: 'feature-grid',
        heading: 'How It Works With Pavilion',
        intro: 'Our installers handle every step, from the quote to the final coat of sealer.',
        cols: 4,
        items: [
          { step: '1', title: 'Photos & Quote', desc: 'Send photos and rough measurements, or visit the showroom, and we quote for your surfaces.' },
          { step: '2', title: 'Preparation', desc: 'We repair cracks and prepare the tiles, plaster or screed underneath.' },
          { step: '3', title: 'Two Coats', desc: 'Our installers trowel on two coats of Mixx in your chosen colour.' },
          { step: '4', title: 'Sealed', desc: 'Silly Seal on walls, Serious Seal on floors, and Supreme Seal in showers.' },
        ],
      },
      {
        type: 'split',
        heading: 'See It, Buy It, Learn It',
        intro: 'Micro-cement is best judged in person: the texture and the way it catches the light don\u2019t show in a photo. Finished samples of every range are on display at our Nairobi showroom.',
        image: '/assets/blog/almasi-woods-shower/neutral-binder-white-linen.jpg',
        imageAlt: 'A container of Mixx Neutral Binder beside a bag of Mixx plaster in the colour White Linen',
        items: [
          'Showroom: Vision Plaza, Mombasa Road, Nairobi.',
          'Doing it yourself? We sell Mixx plaster, Neutral Binder and every sealer.',
          'Hands-on application training is planned for 2027. Ask us to let you know when dates are set.',
        ],
        cta: { href: `${whatsapp.split('?')[0]}?text=${encodeURIComponent('Hello Pavilion Master Builders, I\u2019d like to ask about Mixx Cement.')}`, label: 'Ask About Mixx on WhatsApp' },
      },
      {
        type: 'gallery',
        heading: 'More Mixx Finishes',
        images: [
          { src: '/assets/mixx-cement/finishes/easy-floor-bathroom.jpeg', alt: 'A bathroom with a double vanity and a seamless Mixx Easy Floor finish' },
          { src: '/assets/mixx-cement/finishes/outdoor-plaster-aerial.jpeg', alt: 'An outdoor area finished in Mixx Outdoor Plaster, seen from above' },
          { src: '/assets/mixx-cement/applications/application-01.jpeg', alt: 'Close-up of a textured Mixx Cement wall finish' },
          { src: '/assets/mixx-cement/applications/application-05.jpeg', alt: 'A house exterior finished in Mixx Outdoor Plaster' },
        ],
      },
      {
        type: 'spec-table',
        heading: 'Application Guide',
        intro: 'Walls are sealed with Silly Seal, floors with the tougher Serious Seal, and showers and other wet areas get an extra coat of Supreme Seal, a two-part polyurethane.',
        collapsible: 'Show the mix, coverage and sealer for every surface',
        columns: ['Surface', 'Mix', 'Coverage (2 coats)', 'Sealer'],
        rows: [
          ['Internal wall', '12.5kg + 5L Neutral Binder', '17.5 m\u00b2', '2 coats Silly Seal'],
          ['Internal wall, wet area', '12.5kg + 5L Neutral Binder', '17.5 m\u00b2', '2 Silly Seal + 1 Supreme Seal'],
          ['Internal floor', '12.5kg + 5L Neutral Binder', '17.5 m\u00b2', '2 coats Serious Seal'],
          ['Internal floor, wet area', '12.5kg + 5L Neutral Binder', '17.5 m\u00b2', '2 Serious Seal + 1 Supreme Seal'],
          ['External wall', '25kg + 9L water (Outdoor Plaster)', '17.5 m\u00b2', '2 Silly Seal (optional Serious Seal)'],
          ['External floor', '12.5kg + 5L Neutral Binder', '17.5 m\u00b2', '2 Serious Seal + 1 Supreme Seal'],
        ],
      },
    ],
  },

  // Rebuilt Dec 2026 around fiber cement supplied and installed by Pavilion,
  // with real board thicknesses and our own projects, instead of a flyer.
  // Owner-confirmed: we supply AND install. The boards' maker and country must
  // never be named on the site (see the project memory). The wall figures are
  // the manufacturer's tests for a double layer of boards with Rockwool; brick
  // keeps the longer fire rating, so the page never claims board walls beat
  // brick on fire. The owner approves every photo change on this page.
  'fiber-cement': {
    slug: 'fiber-cement',
    title: 'Fiber Cement',
    tag: 'Supplied & Installed',
    tagline: 'Fiber cement boards for ceilings, walls, floors and wood-look cladding, supplied and installed by Pavilion Master Builders.',
    metaDescription: 'Fiber cement boards in Kenya for ceilings, walls, floors and cladding, supplied and installed by Pavilion. Fire-rated, quiet walls, half the weight of brick.',
    heroImage: '/assets/fiber-cement/fiber-cement-08.jpeg',
    intro: 'Fiber cement boards are thin, strong sheets of cement reinforced with fibres. They line ceilings and walls, make eaves and soffits, carry floors and clad outside walls in a wood-look finish, and they are the boards we fix to our <a href="/products/light-gauge-steel/">Light Gauge Steel</a> frames. Our team supplies them in the right thickness for each job and installs them, as on the <a href="/projects/toa-corporation-mombasa/">TOA Corporation offices in Mombasa</a>, clad inside and out, and the <a href="/projects/karen-a-frame/">Karen A-frame</a>. We can also supply boards on their own for your builder.',
    highlights: [
      { icon: 'fa-helmet-safety', title: 'Supplied & Installed', desc: 'The right boards, fixed and finished by our team.' },
      { icon: 'fa-fire-extinguisher', title: 'Fire-Rated Walls', desc: 'Up to 150 minutes in a double-layer wall with Rockwool.' },
      { icon: 'fa-volume-xmark', title: 'Quieter Than Brick', desc: 'Sound rating STC 61, against 45 for brick and mortar.' },
      { icon: 'fa-feather', title: 'Half the Weight', desc: 'A board wall is 2 to 2.25 times lighter than brick.' },
    ],
    ctaHeading: 'Planning Ceilings, Walls or Cladding?',
    ctaBody: 'Send us your drawings or measurements and we’ll quote the boards, supplied or supplied and installed.',
    faqs: [
      { q: 'What is fiber cement board?', a: 'A thin, strong building board made of cement reinforced with fibres. It is used for ceilings, walls and partitions, eaves and soffits, floors, and wood-look cladding, indoors and out.' },
      { q: 'Do you supply and install fiber cement boards?', a: 'Yes. We supply the boards in the right thickness and finish for each part of the building, and our team installs them. We can also supply boards on their own for your builder.' },
      { q: 'What thickness of fiber cement board do I need?', a: 'As a guide: 3.5 to 4mm for ceilings, 8 to 12mm for walls and partitions, 8 to 14mm for floor underlay and sub-roofing, and 16 to 20mm for structural floors. Tell us what you are building and we will recommend the right board.' },
      { q: 'Is fiber cement board fire resistant?', a: 'Yes. In the manufacturer’s tests, a wall with two layers of 12mm boards and Rockwool insulation achieved a 150-minute fire rating, and one with 10mm boards achieved 102 minutes. A brick and mortar wall rates longer, at 240 minutes, but a board wall is much lighter, quieter and better insulated.' },
      { q: 'Can fiber cement boards be used for floors?', a: 'Yes. 16, 18 and 20mm boards in 120 x 240cm sheets carry structural floor loads under tiles, laminate or parquet, and thinner 8 to 14mm boards are used as floor underlay.' },
      { q: 'Can fiber cement boards go on a Light Gauge Steel frame?', a: 'Yes, and that is how we use them most. At the TOA Corporation offices in Mombasa we clad the Light Gauge Steel walls with fiber cement boards inside and out, with Rockwool insulation in between.' },
      { q: 'Does fiber cement board contain asbestos, or attract termites?', a: 'No. Our boards are asbestos-free, and termites cannot eat cement board. An anti-mould grade is also available for damp areas.' },
      { q: 'How much does fiber cement board cost?', a: 'It depends on the board type and thickness, the area and whether you need installation. Send us your drawings or measurements for a free quote.' },
    ],
    sections: [
      {
        type: 'gallery',
        heading: 'Fiber Cement on Our Projects',
        intro: 'We clad the TOA Corporation offices in Mombasa in fiber cement inside and out, eaves included, and lined the Karen A-frame with it.',
        images: [
          { src: '/assets/projects/toa-corporation/toa-corporation-external-cladding.webp', alt: 'Fiber cement boards being fixed to the outside of a TOA Corporation office block' },
          { src: '/assets/projects/toa-corporation/toa-corporation-eaves-1.webp', alt: 'Fiber cement eaves boards fixed under the roof edge at TOA Corporation' },
          { src: '/assets/projects/karen-a-frame/karen-a-frame-fibre-cement-interior.webp', alt: 'Fiber cement boards lining the inside of the Karen A-frame' },
          { src: '/assets/projects/toa-corporation/toa-corporation-finished-blocks.webp', alt: 'The finished TOA Corporation office blocks, clad in fiber cement boards' },
        ],
        more: { href: '/projects/toa-corporation-mombasa/', label: 'See the TOA project' },
      },
      {
        type: 'feature-grid',
        heading: 'Choose Your Boards',
        intro: 'A board for every part of the building, with an anti-mould grade for damp areas.',
        cols: 3,
        items: [
          { img: '/assets/fiber-cement/fiber-cement-03.jpeg', title: 'Ceiling Boards', desc: 'Interior and exterior ceilings, plain or lined.', spec: '3.5–4mm · 60 x 120 and 60 x 240cm' },
          { img: '/assets/fiber-cement/fiber-cement-04.jpeg', title: 'Wood-Grain Ceilings', desc: 'The warmth of a timber ceiling without the upkeep.', spec: '3.5–4mm · wood-grain finish' },
          { img: '/assets/fiber-cement/board-vented-ceiling.jpg', title: 'Vented Eaves & Soffits', desc: 'Ventilated boards that let the roof space breathe.', spec: '3.5–4mm · ventilated' },
          { img: '/assets/fiber-cement/fiber-cement-01.jpeg', title: 'Wall & Partition Boards', desc: 'Interior partitions and exterior walls, square or tapered edge for smooth joints.', spec: '8–12mm' },
          { img: '/assets/projects/toa-corporation/toa-corporation-fiber-cement-boards.webp', title: 'Flooring & Underlay', desc: 'Structural floors under tiles, laminate or parquet, and underlay or sub-roofing.', spec: '16–20mm floors · 8–14mm underlay' },
          { img: '/assets/fiber-cement/board-cladding-plank.jpg', title: 'Wood-Look Planks & Siding', desc: 'Wood-look planks, trims and siding for exteriors and accents.', spec: 'Wood-grain finish' },
        ],
      },
      {
        type: 'spec-table',
        heading: 'How a Board Wall Compares With Brick',
        intro: 'The manufacturer’s test figures for a wall with two layers of boards and Rockwool insulation. A lower U-value keeps more heat out; a higher STC means a quieter room.',
        columns: ['Wall', 'Fire Rating', 'Sound (STC)', 'Heat (U-value, W/m²K)', 'Weight'],
        rows: [
          ['Two layers of 12mm boards with Rockwool', '150 minutes', '61', '0.453', '2.25 times lighter than brick'],
          ['Two layers of 10mm boards with Rockwool', '102 minutes', '61', '0.474', '2 times lighter than brick'],
          ['Brick and mortar', '240 minutes', '45', '3.558', '—'],
        ],
      },
      {
        type: 'spec-table',
        heading: 'Full Specifications',
        intro: 'Sizes and finishes for every board we supply.',
        collapsible: 'Show thicknesses, sizes and finishes',
        columns: ['Board', 'Thickness', 'Sheet Size', 'Edges & Finishes', 'Used For'],
        rows: [
          ['Ceiling boards', '3.5–4mm', '60 x 120cm, 60 x 240cm', 'Square edge, 3-inch square lining, wood grain, ventilated', 'Interior and exterior ceilings, eaves and soffits'],
          ['Wall & partition boards', '8–12mm', 'Ask us', 'Square edge, two-side tapered edge, 4-inch square lining', 'Interior partitions and exterior walls'],
          ['Flooring boards', '16, 18 and 20mm', '120 x 240cm', 'Ask us', 'Structural floors under tiles, laminate or parquet'],
          ['Underlay boards', '8–14mm', 'Ask us', 'Ask us', 'Floor underlay and sub-roofing'],
          ['Wood-look planks & trims', 'Ask us', 'Ask us', 'Wood grain', 'Exterior siding, trims and accents'],
        ],
      },
    ],
  },

  // Rebuilt Dec 2026 around uPVC gutters supplied and fixed by Pavilion, with
  // the real sizes and colours. Owner-confirmed: we supply AND fix, sell to
  // anyone, 125mm gutters and 74mm downpipes in 4m lengths, white, brown and
  // grey. No brand or warranty was given, so neither is named. Always "uPVC".
  // The two photos are our jobs, recovered from blob-shaped cut-outs; the
  // diagram is drawn for this page.
  'upvc-gutters': {
    slug: 'upvc-gutters',
    title: 'uPVC Gutters',
    tag: 'Supplied & Fixed',
    tagline: 'uPVC gutters and downpipes in white, brown and grey, supplied and fixed by Pavilion Master Builders on any building.',
    metaDescription: 'uPVC gutters and downpipes in Kenya: 125mm gutters and 74mm downpipes in 4m lengths, white, brown or grey. Supplied and fixed by Pavilion. Free quote.',
    heroImage: '/assets/upvc-gutters/upvc-gutter-and-downpipe.webp',
    intro: 'uPVC gutters carry rainwater off your roof and away from your walls. Ours come as a complete system: 125mm gutters and 74mm downpipes in 4m lengths, with every bracket, outlet and fitting to match, in white, brown or grey. We supply them and our team fixes them, on any building, whether we put the roof on or not. uPVC does not rust, and it is light and quick to fit, so it suits the <a href="/products/decra-roofing/">Decra</a> and <a href="/products/drs-roofing-tiles/">DRS</a> roofs we install as well as any other roof.',
    highlights: [
      { icon: 'fa-helmet-safety', title: 'Supplied & Fixed', desc: 'Fixed by our team, or supplied for your builder.' },
      { icon: 'fa-house', title: 'For Any Building', desc: 'On any roof, not only the ones we install.' },
      { icon: 'fa-shield-halved', title: 'Rust-Free', desc: 'uPVC does not rust, unlike metal gutters.' },
      { icon: 'fa-palette', title: 'Three Colours', desc: 'White, brown and grey.' },
    ],
    ctaHeading: 'Need Gutters for Your Roof?',
    ctaBody: 'Send us your roof plan or the length of your eaves and we’ll quote uPVC gutters, supplied or supplied and fixed.',
    faqs: [
      { q: 'Do you supply and fix uPVC gutters?', a: 'Yes. We supply uPVC gutters, downpipes and fittings, and our team fixes them. We sell to everyone, from homeowners to builders, for any building, not only roofs we install.' },
      { q: 'What sizes are your uPVC gutters?', a: 'The gutters are 125mm and the downpipes 74mm, both in 4m lengths, with brackets, outlets, clips and fittings made to match.' },
      { q: 'What colours do uPVC gutters come in?', a: 'White, brown and grey, so you can match the gutters to your roof, fascia or walls.' },
      { q: 'Why choose uPVC gutters over metal gutters?', a: 'uPVC does not rust, so there is no corrosion to treat and no painting to keep it looking good. It is also light, which makes it quick to fit.' },
      { q: 'Can uPVC gutters go on a Decra or DRS roof?', a: 'Yes. We fit them on the stone-coated steel roofs we install, and on any other roof.' },
      { q: 'What does a complete uPVC gutter system include?', a: 'Gutters, stop ends, brackets, joint brackets and running outlets along the roof edge, and downpipes, clips, branches, connectors and shoes down the wall.' },
      { q: 'How much do uPVC gutters cost?', a: 'It depends on the length of your eaves, the number of downpipes and corners, and whether you need us to fix them. Send us your roof plan or measurements for a free quote.' },
    ],
    sections: [
      {
        type: 'split',
        heading: 'One System, Roof to Ground',
        intro: 'Every part comes in matching uPVC and the same colour, so the run looks clean and fits together without gaps.',
        image: '/assets/upvc-gutters/upvc-gutter-system-diagram.svg',
        imageAlt: 'Diagram of a uPVC gutter system: gutter, stop end, brackets, joint bracket and running outlet at the roof edge, and a downpipe with clips, a branch, a connector and a shoe',
        items: [
          'Gutters: 125mm, in 4m lengths.',
          'Stop ends, brackets and joint brackets hold and seal the run.',
          'Running outlets take the water into the downpipe.',
          'Downpipes: 74mm, in 4m lengths, held to the wall with clips.',
          'Branches and connectors join downpipes; a shoe sends the water away from the wall.',
        ],
      },
      {
        type: 'gallery',
        heading: 'Gutters We’ve Fixed',
        images: [
          { src: '/assets/upvc-gutters/upvc-gutter-and-downpipe.webp', alt: 'A brown uPVC gutter and downpipe on a house with a stone-coated shingle roof' },
          { src: '/assets/upvc-gutters/upvc-gutter-in-rain.webp', alt: 'Rain running off a stone-coated roof into a uPVC gutter' },
        ],
      },
      {
        type: 'spec-table',
        heading: 'Sizes and Colours',
        columns: ['Part', 'Size', 'Length', 'Colours'],
        rows: [
          ['Gutter', '125mm', '4m', 'White, brown, grey'],
          ['Downpipe', '74mm', '4m', 'White, brown, grey'],
          ['Stop ends, brackets, joint brackets, running outlets', 'To fit 125mm gutter', '—', 'To match'],
          ['Clips, branches, connectors, shoes', 'To fit 74mm downpipe', '—', 'To match'],
        ],
      },
    ],
  },

  // Rebuilt Dec 2026 as an order page: genuine Neutrarust 661 in stock in
  // Nairobi, ordered on WhatsApp. Owner-confirmed: 1 litre and 5 litre packs;
  // delivered by Bolt or Uber at the buyer's cost, or collected at Vision
  // Plaza; Pavilion can also apply it, but most buyers do it themselves, many
  // restoring classic cars. Never say "authorised", "official" or "only
  // seller", and never name who Pavilion buys from. No prices were given.
  // Product facts come from the maker (neutrarust.co.uk); its images are used
  // with the maker's permission. It works on rusted ferrous metal only, never
  // galvanised mabati, so the old "metal roof sheets" use is gone.
  'rust-converter': {
    slug: 'rust-converter',
    title: 'Neutrarust 661 Rust Converter',
    brand: 'Neutrarust 661',
    tag: 'In Stock in Nairobi',
    tagline: 'Genuine British-made Neutrarust 661 in 1 litre and 5 litre packs. Order on WhatsApp for delivery in Nairobi, or collect from our office.',
    metaDescription: 'Genuine Neutrarust 661 rust converter in stock in Nairobi, in 1 and 5 litre packs, for classic cars, gates and steelwork. Order on WhatsApp for delivery.',
    heroImage: '/assets/rust-converter/neutrarust-01.jpeg',
    shareImage: '/assets/rust-converter/neutrarust-05.jpeg',
    order: {
      label: 'Order on WhatsApp',
      text: 'Hello Pavilion Master Builders, I’d like to order Neutrarust 661 rust converter. Please send the price and delivery details.',
    },
    intro: 'Neutrarust 661 is a British-made rust converter, used for over 40 years on ships, cars and machinery and approved by the UK Ministry of Defence and NATO. Brush it onto rusted steel or iron and it turns the rust into a hard, dark, sealed layer that works as a primer, so you don’t have to grind back to bare metal. It is water-based and free of mineral acids. We keep genuine Neutrarust 661 in stock in Nairobi. Most of our customers apply it themselves, many of them restoring classic cars, and our team can apply it for you if you prefer. For the full method, read our <a href="/blog/rust-converter-how-to-treat-rust/">step-by-step guide to treating rust</a>.',
    highlights: [
      { icon: 'fa-certificate', title: 'Genuine Neutrarust 661', desc: 'British-made, approved by the UK MOD and NATO.' },
      { icon: 'fa-box', title: 'In Stock in Nairobi', desc: '1 litre and 5 litre packs, ready to go.' },
      { icon: 'fa-car', title: 'For Car Restorations', desc: 'Treats rust in place on chassis, floors and panels.' },
      { icon: 'fa-truck-fast', title: 'Delivered or Collected', desc: 'Sent by Bolt or Uber at your cost, or collect from us.' },
    ],
    ctaHeading: 'Order Genuine Neutrarust 661',
    ctaBody: 'Message us on WhatsApp with the size you need. We’ll send it by Bolt or Uber at your cost, or you can collect it from our office at Vision Plaza, Mombasa Road.',
    faqs: [
      { q: 'Where can I buy Neutrarust 661 in Nairobi?', a: 'From us. We keep genuine Neutrarust 661 in stock in 1 litre and 5 litre packs. Order on WhatsApp on +254 705 697 163 and we’ll send it by Bolt or Uber at your cost, or collect it from our office at Vision Plaza, Mombasa Road.' },
      { q: 'How much Neutrarust 661 do I need?', a: 'The maker says one litre covers up to 12 m² per coat on smoother surfaces, less on rough or pitted rust, and you need 2 or 3 coats. As a guide, one litre treats about 4 to 6 m². The calculator on this page works out the litres and packs for your job.' },
      { q: 'Can I use Neutrarust 661 on a classic car?', a: 'Yes, on rusted steel such as the chassis, floors, sills and panels. Wire-brush off the loose rust, leave the hard rust in place, apply 2 or 3 thin coats, let it cure for 24 to 48 hours, then prime and paint. Don’t use it on aluminium or galvanised panels, or on parts that get hotter than 60°C, such as exhausts.' },
      { q: 'Do I have to remove all the rust first?', a: 'No. Remove only the loose, flaky rust and dirt. Neutrarust 661 needs the hard rust underneath to react with, so grinding back to bare metal stops it working.' },
      { q: 'Can I paint over Neutrarust 661?', a: 'Yes. Once it has dried hard, after 24 to 48 hours, it makes a good base for most paints. A primer is preferable but not essential, and it is worth testing your paint on a small area first.' },
      { q: 'Does it work on mabati, galvanised steel or aluminium?', a: 'No. It only works on rusted iron and steel. It does nothing on galvanised steel, aluminium, copper or stainless steel, or over sound paint.' },
      { q: 'Can you apply it for me?', a: 'Yes. Most of our customers apply it themselves, but our team can treat rust on gates, steelwork and steel roof parts for you. Send us the details for a free quote.' },
      { q: 'Is Neutrarust 661 safe to use at home?', a: 'It is water-based, free of mineral acids and classified as non-hazardous, and it cleans up with water and detergent. Wear gloves and eye protection, keep it away from children, and don’t swallow it.' },
    ],
    sections: [
      {
        type: 'feature-grid',
        heading: 'Order Neutrarust 661',
        intro: 'Order on WhatsApp and we’ll send it by Bolt or Uber at your cost, or collect it from our office at Vision Plaza, Mombasa Road.',
        fit: 'product',
        cols: 3,
        items: [
          { img: '/assets/rust-converter/neutrarust-03.jpeg', imgAlt: 'A 1 litre bottle of Neutrarust 661 rust converter', title: '1 Litre', desc: 'Treats about 4 to 6 m\u00b2 at 2 or 3 coats: grilles, railings or part of a restoration.', spec: 'Up to 12 m² per coat', link: { href: waLink('Hello Pavilion Master Builders, I\u2019d like to order Neutrarust 661, 1 litre. Please send the price and delivery details.'), label: 'Order 1 Litre', button: true } },
          { img: '/assets/rust-converter/neutrarust-04.jpeg', imgAlt: 'A 5 litre container of Neutrarust 661 rust converter', title: '5 Litres', desc: 'Treats about 20 to 30 m\u00b2 at 2 or 3 coats: a full restoration or large steelwork.', spec: 'Up to 60 m² per coat', link: { href: waLink('Hello Pavilion Master Builders, I\u2019d like to order Neutrarust 661, 5 litres. Please send the price and delivery details.'), label: 'Order 5 Litres', button: true } },
          { img: '/assets/rust-converter/neutrarust-06.jpeg', imgFit: 'cover', imgAlt: 'A rusted steel box gutter on a roof being treated for rust', title: 'We Apply It', desc: 'Rather not do it yourself? Our team can treat rust on gates, steelwork and steel roof parts.', spec: 'Free quote', link: { href: '/?service=Rust%20Converter%20(Neutrarust)#contact', label: 'Request a Quote' } },
        ],
      },
      {
        type: 'calculator',
        heading: 'How Much Do I Need?',
        intro: 'Enter the area of rusted metal and the number of coats.',
        rate: 10,
        packs: [{ litres: 5, label: '5 litre' }, { litres: 1, label: '1 litre' }],
        upgradeAt: 4,
        product: 'Neutrarust 661',
        defaultArea: 6,
        example: 'Example: a steel gate 2 m wide and 1.5 m high is 3 m² a side, so 6 m² for both sides.',
        note: 'We work it out at 10 m² per litre per coat, a little under the maker’s 12 m² for smooth surfaces, so you don’t run short. Rough or pitted rust can take more.',
      },
      {
        type: 'feature-grid',
        heading: 'How to Use It',
        intro: 'The maker’s method, in four steps.',
        cols: 4,
        items: [
          { step: '1', title: 'Prepare', desc: 'Wire-brush off loose, flaky rust and dirt, and wash off grease. Leave the hard rust in place.' },
          { step: '2', title: 'Apply', desc: 'Stir, don’t dilute. Brush on 2 or 3 thin coats, about 2 hours apart, between 5°C and 40°C.' },
          { step: '3', title: 'Let It Cure', desc: 'The rust turns dark as it converts. Leave it 24 to 48 hours to dry hard, out of the rain.' },
          { step: '4', title: 'Paint', desc: 'Prime and paint over it for lasting protection. Test your paint on a small area first.' },
        ],
      },
      {
        type: 'spec-table',
        heading: 'Where to Use It',
        intro: 'Neutrarust 661 works only on rusted iron and steel.',
        columns: ['Use it on', 'Don’t use it on'],
        rows: [
          ['Car chassis, floors, sills and panels', 'Galvanised steel, including mabati'],
          ['Gates, grilles, burglar bars and railings', 'Aluminium, copper or stainless steel'],
          ['Steel water tank stands, containers and trailers', 'Sound paint (scrape back to the rust first)'],
          ['Steel roof parts, such as box gutters and trusses', 'Clean metal with no rust (use a metal primer)'],
          ['Tractors, machinery and marine fittings', 'Parts hotter than 60°C, such as exhausts'],
        ],
      },
      {
        type: 'gallery',
        heading: 'Before and After',
        images: [
          { src: '/assets/rust-converter/neutrarust-05.jpeg', alt: 'Rusted machinery before and after treatment with Neutrarust 661' },
          { src: '/assets/rust-converter/neutrarust-01.jpeg', alt: 'A rusted steel surface, half of it treated with Neutrarust 661' },
        ],
      },
    ],
  },

  // Rebuilt Dec 2026 around complete steel-framed buildings, to stay distinct
  // from the Light Gauge Steel page, which is about frames. Owner-confirmed:
  // turnkey or structure and shell, as the client needs; less waste and water;
  // insulated walls. Never say it is cheaper than block: it costs more upfront
  // and saves through a faster, more precise build. Pavilion CAN build schools,
  // churches and clinics but has not yet, so never say we have. Lead the fire
  // copy with a frame and boards that don't burn. The wall
  // figures are the ones on the Fiber Cement page. Photos come from our named
  // projects only: alt-building-02 to 06 were not confirmed as ours.
  'alternative-building': {
    slug: 'alternative-building',
    title: 'Alternative Building',
    seoTitle: 'Alternative Building in Kenya: Steel-Framed Buildings',
    tag: 'Complete Buildings',
    tagline: 'Complete buildings on a Light Gauge Steel frame instead of block walls: homes, schools, clinics and offices. Designed in software, made to size and faster to put up.',
    metaDescription: 'Alternative building technology in Kenya: homes, schools, clinics and offices on a Light Gauge Steel frame, made to size and up to 40% faster. Free quote.',
    heroImage: '/assets/projects/toa-corporation/toa-corporation-finished-waterfront.webp',
    heroAlt: 'The finished TOA Corporation office blocks on the Mombasa waterfront, built on Light Gauge Steel frames',
    shareImage: '/assets/projects/toa-corporation/toa-corporation-share.jpg',
    intro: 'Alternative building means putting up a permanent building without block walls. We frame it in <a href="/products/light-gauge-steel/">Light Gauge Steel</a>, insulate the walls, line them with <a href="/products/fiber-cement/">fiber cement boards</a> and roof it. That is how we built the structure and walls of a <a href="/projects/toa-corporation-mombasa/">waterfront office complex in Mombasa</a>. We can hand over a finished building, or the structure and shell for your contractor to complete.',
    highlights: [
      { icon: 'fa-bolt', title: 'Up to 40% Faster', desc: 'Our estimate against traditional building materials.' },
      { icon: 'fa-ruler-combined', title: 'Precision Made', desc: 'Frames designed in software and made to size in-house.' },
      { icon: 'fa-temperature-low', title: 'Insulated Walls', desc: 'Rockwool between the studs helps keep heat out.' },
      { icon: 'fa-fire-extinguisher', title: 'Won’t Feed a Fire', desc: 'The steel frame and A1-rated boards don’t burn.' },
    ],
    ctaHeading: 'Planning a New Building?',
    ctaBody: 'Send us your drawings, or tell us what you want to build and where. We’ll quote for the shell or the finished building.',
    faqs: [
      { q: 'What is alternative building technology?', a: 'It is a way of putting up permanent buildings without block or stone walls. Ours uses a Light Gauge Steel frame, insulated walls lined with fiber cement boards, and a steel-framed roof.' },
      { q: 'What can you build this way?', a: 'We can build homes, schools, churches, clinics, offices, event halls and resort units. Our projects so far include an office complex in Mombasa, an events shed in Kakamega and an A-frame resort unit in Karen.' },
      { q: 'Do you do the whole building?', a: 'We can. Some clients want a finished building, from the foundation to the plumbing, electrics and finishes. Others want the structure and shell, and their own contractor does the rest. We agree the scope with you before we quote.' },
      { q: 'How does the cost compare with block?', a: 'The frame and boards can cost more upfront. The savings come during the build: frames made to size mean less waste and rework, and a shorter build means fewer weeks of labour and site costs, and a building you can use sooner. Send us your drawings for a free quote.' },
      { q: 'How long does it take?', a: 'By our estimate, up to 40% less time than traditional materials. Our events shed in Kakamega took about 21 days, the A-frame unit in Karen about five weeks, and the office complex in Mombasa about five months, built in phases.' },
      { q: 'Will a steel-framed building be hot or noisy?', a: 'Not with insulated walls. In the manufacturer’s tests, a wall with two layers of 10mm fiber cement boards and Rockwool let through far less heat than a brick wall, and blocked more sound.' },
      { q: 'How does it perform in a fire?', a: 'Unlike timber, the steel frame and the fiber cement boards don’t burn, so the structure adds no fuel to a fire. The boards are rated A1, the top class for materials that don’t burn. Strong heat can weaken steel, so the boards and Rockwool shield the frame: in the manufacturer’s tests, a wall with two layers of 10mm boards held for 102 minutes, and 150 minutes with 12mm boards. A brick wall was rated at 240 minutes. Tell us if your building needs a particular rating.' },
      { q: 'Can I use my own architect or contractor?', a: 'Yes. We can work from your architect’s drawings, and your contractor can finish the building once our structure and shell are up.' },
    ],
    sections: [
      {
        type: 'feature-grid',
        heading: 'Buildings We’ve Put Up',
        intro: 'Three of our steel-framed projects, with how long each one took.',
        cols: 3,
        items: [
          { img: '/assets/projects/toa-corporation/toa-corporation-finished-blocks.webp', imgAlt: 'Finished white and blue office blocks at the TOA Corporation complex in Mombasa', title: 'Offices in Mombasa', desc: 'A waterfront office complex for TOA Corporation. We did the steel structure, wall insulation and cladding.', spec: 'About 5 months, in phases', link: { href: '/projects/toa-corporation-mombasa/', label: 'View project' } },
          { img: '/assets/projects/kakamega-shed/kakamega-shed-finished-interior-view.webp', imgAlt: 'The finished Kakamega events shed, with green roof sheets and clear panels for daylight', title: 'Events Shed in Kakamega', desc: 'An open-sided shed we designed, supplied and installed, roof cover included.', spec: 'About 21 days', link: { href: '/projects/kakamega-multipurpose-shed/', label: 'View project' } },
          { img: '/assets/projects/karen-a-frame/karen-a-frame-standing-seam-cladding.webp', imgAlt: 'The Karen A-Frame resort unit with its dark standing seam cladding going on', title: 'Resort Unit in Karen', desc: 'An A-frame unit framed in steel, clad in standing seam and lined with boards.', spec: 'About 5 weeks', link: { href: '/projects/karen-a-frame/', label: 'View project' } },
        ],
      },
      {
        type: 'feature-grid',
        heading: 'What We Can Build',
        intro: 'The same steel frame suits most buildings.',
        cols: 4,
        items: [
          { icon: 'fa-house', title: 'Homes', desc: 'Family houses, guest houses and staff housing.' },
          { icon: 'fa-school', title: 'Schools and Churches', desc: 'Classrooms, halls and places of worship.' },
          { icon: 'fa-hospital', title: 'Clinics and Hospitals', desc: 'Consulting rooms, wards and health centres.' },
          { icon: 'fa-building', title: 'Offices, Halls and Resorts', desc: 'Office blocks, event halls and guest units.' },
        ],
      },
      {
        // Renders of our own 3D model, not photographs: the caption must keep
        // saying "Artist's impression", and they are never the hero, card or
        // share image. Replace them when there are photos of a real school.
        type: 'before-after',
        heading: 'A Steel-Framed School Block',
        intro: 'Three classrooms and a veranda, shown during the build and finished.',
        before: { label: 'During the build', src: '/assets/alternative-building/school-block-steel-frame-render.webp', alt: "Artist's impression of a school block being built: bare steel frame and roof trusses on one side, insulation, boards and a green roof on the other" },
        after: { label: 'Finished', src: '/assets/alternative-building/school-block-finished-render.webp', alt: "Artist's impression of the finished school block: three classrooms with white walls, a green roof and a veranda" },
        caption: "Artist's impression of a three-classroom block",
      },
      {
        type: 'feature-grid',
        heading: 'How the Building Goes Together',
        intro: 'What replaces the block wall, photographed at our Mombasa project.',
        cols: 4,
        items: [
          { img: '/assets/projects/toa-corporation/toa-corporation-setting-out.webp', imgAlt: 'Light Gauge Steel wall frames standing along the slab at the Mombasa offices', title: '1. Steel Frame', desc: 'Light Gauge Steel wall frames stand on the slab.' },
          { img: '/assets/projects/toa-corporation/toa-corporation-roof-trusses.webp', imgAlt: 'Steel roof trusses and blue roof sheets over a Mombasa office block', title: '2. Roof', desc: 'Steel trusses carry the roof, so the rest can be done under cover.' },
          { img: '/assets/projects/toa-corporation/toa-corporation-rockwool-insulation.webp', imgAlt: 'Rockwool insulation fitted between the steel wall studs', title: '3. Insulation', desc: 'Rockwool fills the walls between the steel studs.' },
          { img: '/assets/projects/toa-corporation/toa-corporation-external-cladding.webp', imgAlt: 'Fiber cement boards being fixed to the outside of a Mombasa office block', title: '4. Boards', desc: 'Fiber cement boards close the walls, inside and out.' },
        ],
      },
      {
        type: 'split',
        heading: 'The Shell or the Finished Building',
        intro: 'We agree how much we do before we quote.',
        image: '/assets/projects/toa-corporation/toa-corporation-finished-hall.webp',
        imageAlt: 'A finished hall with tables, chairs and exposed steel roof trusses at the TOA Corporation offices in Mombasa',
        caption: 'A finished hall at the Mombasa offices. Our part was the steel structure, insulation and cladding.',
        items: [
          'Structure and shell: the steel frame, roof, insulation and boards, ready for your contractor.',
          'Finished building: from the foundation to the plumbing, electrics and finishes.',
          'We can work from your architect’s drawings.',
          'Our projects team designs the steel frame, and we make it in-house.',
        ],
        cta: { href: '/projects/toa-corporation-mombasa/', label: 'See the Mombasa Offices' },
      },
      {
        type: 'spec-table',
        heading: 'Steel Frame or Block Walls?',
        intro: 'The build time is our own estimate. The wall figures are the manufacturer’s, for two layers of 10mm boards with Rockwool against a brick wall.',
        columns: ['Compare', 'Steel Frame and Boards', 'Brick or Block'],
        rows: [
          ['Build time', 'Up to 40% faster', 'Mortar and plaster need time to dry'],
          ['Accuracy', 'Designed in software, made to size', 'Measured and laid by hand on site'],
          ['Waste and water', 'Frames made to size, little wet work', 'Mortar and plaster mixed on site'],
          ['Heat (U-value, lower is better)', '0.474', '3.558'],
          ['Sound (STC, higher is quieter)', '61', '45'],
          ['Fire', 'Doesn’t burn. Rated 102 minutes', 'Doesn’t burn. Rated 240 minutes'],
          ['Wall weight', 'About half as heavy', 'Heavier'],
        ],
      },
    ],
  },

  // Rebuilt Dec 2026 around the Karen A-Frame, our own build, instead of
  // generic A-frame copy. Facts come from the Karen case study: Light Gauge
  // Steel floor, walls and roof trusses on concrete plinths; standing seam
  // outside, a framed skylight, fiber cement boards inside; about five weeks.
  // The render must always carry its "Artist's impression" caption and is
  // never the hero, card or share image.
  'a-frame-structures': {
    slug: 'a-frame-structures',
    title: 'A-Frame Structures',
    tag: 'Light Gauge Steel',
    tagline: 'Steep, striking A-Frames on a Light Gauge Steel frame we design and make in-house. Our Karen resort unit was framed, clad and lined in about five weeks.',
    metaDescription: 'Steel A-Frame buildings in Kenya, framed in Light Gauge Steel made in-house by Pavilion. Our Karen resort unit took about five weeks. Get a free quote.',
    heroImage: '/assets/projects/karen-a-frame/karen-a-frame-standing-seam-cladding.webp',
    // The /products/ index card falls back to this alt text.
    heroAlt: 'The Karen A-Frame resort unit being clad in dark standing seam metal over its Light Gauge Steel frame',
    intro: 'An A-Frame takes its shape from its steep, two-sided roof: it sheds rain fast and leaves a tall, open space inside. We build ours on a <a href="/products/light-gauge-steel/">Light Gauge Steel</a> frame. Our projects team designs it in FRAMECAD software and we make the floor, wall and roof frames in-house, so they arrive on site ready to stand up. For a resort in Karen, we framed, clad and lined an A-Frame unit in about five weeks. <a href="/projects/karen-a-frame/">See the Karen A-Frame, stage by stage</a>.',
    highlights: [
      { icon: 'fa-calendar-check', title: 'About 5 Weeks', desc: 'Our Karen unit, from assembly to cladding.' },
      { icon: 'fa-industry', title: 'Made In-House', desc: 'Frames designed in FRAMECAD software by our projects team.' },
      { icon: 'fa-shield-halved', title: 'Galvanised Steel', desc: 'Termites can’t eat it, and it won’t rot or warp.' },
      { icon: 'fa-layer-group', title: 'Clad and Lined', desc: 'Standing seam outside, fiber cement boards inside.' },
    ],
    ctaHeading: 'Planning an A-Frame?',
    ctaBody: 'Tell us about your site and what the A-Frame is for, and we’ll quote for the design, the frame or the whole build.',
    faqs: [
      { q: 'What is an A-Frame building?', a: 'A building whose steep, two-sided roof gives it the shape of the letter A. The roof sheds rain quickly and leaves a tall, open space inside. We build our A-Frames on a Light Gauge Steel frame.' },
      { q: 'How long does it take to build a steel A-Frame?', a: 'It depends on the size and the finishes. Our Karen resort unit took about five weeks for assembly, installation and cladding, because the frames were designed and made before work started on site.' },
      { q: 'Why build an A-Frame in Light Gauge Steel instead of timber?', a: 'Termites can’t eat steel, and it won’t rot or warp the way timber can. The steel is galvanised to protect it from rust, and every frame is designed in FRAMECAD software and made in-house, so it is ready to stand up when it reaches site.' },
      { q: 'What foundation does a steel A-Frame need?', a: 'On our Karen A-Frame, the steel floor frame sits on concrete plinths, which raise the floor off the ground. The right foundation for your A-Frame depends on your site and design, and we will advise on it when we quote.' },
      { q: 'How is a steel A-Frame finished inside and out?', a: 'In Karen we clad the roof and walls in standing seam metal, framed a skylight into the roof, and lined the inside with fiber cement boards. Tell us the finish you have in mind and we will quote for it.' },
      { q: 'Can you make the frame for my own builder?', a: 'Yes. We can provide the design and drawings only, make and deliver the frame for your contractor to put up, or handle the whole build.' },
      { q: 'How much does a steel A-Frame cost?', a: 'It depends on the size, the design, the finishes, and whether you need the design, the frame or the whole build. Tell us about your site and plans for a free quote.' },
    ],
    sections: [
      {
        type: 'split',
        heading: 'Our A-Frame in Karen',
        intro: 'A resort unit on a wooded site in Karen, Nairobi.',
        image: '/assets/projects/karen-a-frame/karen-a-frame-gable-frame.webp',
        imageAlt: 'The gable end of the Karen A-Frame in bare Light Gauge Steel, among the trees',
        items: [
          'Floor, walls and steep roof trusses framed in Light Gauge Steel.',
          'The floor frame sits on concrete plinths, raised off the ground.',
          'Standing seam metal on the roof and walls, with a skylight framed into the roof.',
          'Fiber cement boards line the inside walls.',
          'About five weeks for assembly, installation and cladding.',
        ],
        cta: { href: '/projects/karen-a-frame/', label: 'View the Karen A-Frame' },
      },
      {
        type: 'feature-grid',
        heading: 'From Floor Frame to Cladding',
        intro: 'How the Karen A-Frame went up, photographed on site.',
        cols: 4,
        items: [
          { img: '/assets/projects/karen-a-frame/karen-a-frame-setting-out.webp', imgAlt: 'The Light Gauge Steel floor frame of the Karen A-Frame, set out on concrete plinths', title: 'Floor Frame', desc: 'The steel floor frame is set out and levelled on concrete plinths.' },
          { img: '/assets/projects/karen-a-frame/karen-a-frame-truss-erection-1.webp', imgAlt: 'The steep A-Frame roof trusses being stood up in Karen', title: 'Roof Trusses', desc: 'The steep trusses go up and give the building its shape.' },
          { img: '/assets/projects/karen-a-frame/karen-a-frame-skylight-framing.webp', imgAlt: 'Purlins across the A-Frame trusses, with an opening framed for the skylight', title: 'Purlins and Skylight', desc: 'Purlins run across the trusses, with an opening framed for the skylight.' },
          { img: '/assets/projects/karen-a-frame/karen-a-frame-fibre-cement-interior.webp', imgAlt: 'Fiber cement boards lining the inside of the Karen A-Frame', title: 'Cladding and Lining', desc: 'Standing seam metal goes on outside; fiber cement boards line the inside.' },
        ],
      },
      {
        type: 'split',
        heading: 'The Finished Design',
        intro: 'The design for the Karen unit.',
        image: '/assets/projects/karen-a-frame/karen-a-frame-render.webp',
        imageAlt: "Artist's impression of the finished Karen A-Frame: dark standing seam roof with skylights, glazed gable and an entrance deck with stairs",
        caption: "Artist's impression of the finished design. Not a photograph of the site.",
        items: [
          'A dark standing seam roof with skylights.',
          'A glazed gable end that lets light into the tall interior.',
          'An entrance deck with stairs up to the raised floor.',
        ],
      },
      {
        type: 'feature-grid',
        heading: 'Design, Frame or the Whole Build',
        intro: 'Work with us at the stage your A-Frame needs.',
        cols: 3,
        items: [
          { icon: 'fa-compass-drafting', title: 'Design & Drawings', desc: 'Our projects team designs and engineers your A-Frame in FRAMECAD software and produces the drawings.' },
          { icon: 'fa-truck', title: 'Frame for Your Builder', desc: 'We make the floor, wall and roof frames in-house and deliver them ready for your contractor to put up.' },
          { icon: 'fa-helmet-safety', title: 'The Whole Build', desc: 'We design, make and erect the frame, then clad and line it, as we did in Karen.' },
        ],
      },
      {
        type: 'benefits',
        heading: 'Where an A-Frame Works',
        intro: 'A small footprint with a tall, open interior. Ours in Karen is a resort unit.',
        columns: 2,
        items: [
          'Resort and lodge units',
          'Holiday and weekend homes',
          'Guest cottages and rental units',
          'Garden studios and home offices',
          'Glamping cabins',
        ],
      },
      {
        type: 'gallery',
        heading: 'More From the Karen Build',
        images: [
          { src: '/assets/projects/karen-a-frame/karen-a-frame-assembly.webp', alt: 'Light Gauge Steel wall panels and trusses being assembled on site in Karen' },
          { src: '/assets/projects/karen-a-frame/karen-a-frame-wall-frame-erection.webp', alt: 'The Light Gauge Steel wall panels of the Karen A-Frame standing on the floor frame' },
          { src: '/assets/projects/karen-a-frame/karen-a-frame-purlin-installation.webp', alt: 'Purlins being fixed along the Light Gauge Steel A-Frame trusses' },
          { src: '/assets/projects/karen-a-frame/karen-a-frame-truss-erection-2-v2.webp', alt: 'The steep Light Gauge Steel trusses of the Karen A-Frame standing over its floor frame' },
        ],
        more: { href: '/projects/karen-a-frame/', label: 'See the full Karen A-Frame project' },
      },
    ],
  },

  // Rebuilt Dec 2026 to lead with re-roofing. Owner-confirmed: Pavilion strips
  // old roofs, fits new tiles over the old covering where suitable, replaces
  // trusses with Light Gauge Steel and fits uPVC gutters, as the client needs.
  // Cleaning is rarely done and is for stone-coated tiles only, so keep it
  // brief. Repairs are only for roofs Pavilion installed. Site visits are free
  // in Nairobi. The white-house pair is NOT a Pavilion job: never call it our
  // work or use it as the hero, card or share image. The quote form keeps its "Re-roofing & Roof Cleaning" option.
  'reroofing-cleaning': {
    slug: 'reroofing-cleaning',
    title: 'Re-roofing',
    seoTitle: 'Re-roofing in Kenya: Decra & DRS Roof Replacement',
    tag: 'Roof Replacement',
    tagline: 'Old roof past repair? We replace it with genuine Decra or DRS stone-coated steel tiles, and new trusses and gutters if you need them.',
    metaDescription: 'Re-roofing in Kenya with genuine Decra or DRS tiles. We strip or cover the old roof, replace trusses and fit gutters. Free site visit in Nairobi.',
    heroImage: '/assets/projects/nairobi-housing/nairobi-housing-finished-house.webp',
    heroAlt: 'A house in Nairobi with a red DRS stone-coated steel tile roof built by Pavilion',
    intro: 'A roof that leaks in several places, or has rusted or faded past saving, is often better replaced than patched again. We take off the old roof or, where it is suitable, fit the new one over it. You choose between <a href="/products/decra-roofing/">genuine Decra</a> and <a href="/products/drs-roofing-tiles/">DRS</a> stone-coated steel tiles, and our own team installs them. If the timber underneath has gone too, we can replace it with <a href="/products/light-gauge-steel/">Light Gauge Steel</a> trusses.',
    highlights: [
      { icon: 'fa-rotate', title: 'Strip or Cover', desc: 'We remove the old roof, or fit over it where suitable.' },
      { icon: 'fa-shield-halved', title: 'Decra or DRS', desc: 'A 50-year warranty on Decra, 40 years on DRS.' },
      { icon: 'fa-helmet-safety', title: 'One Team', desc: 'Trusses, tiles and gutters from the same company.' },
      { icon: 'fa-location-dot', title: 'Free Site Visit', desc: 'Anywhere in Nairobi, before we quote.' },
    ],
    ctaHeading: 'Time for a New Roof?',
    ctaBody: 'Tell us about your roof and where it is. Site visits in Nairobi are free, and so is the quote.',
    faqs: [
      { q: 'Should I repair my roof or replace it?', a: 'One small, isolated leak can often be repaired. If the leaks, rust or damage are spread across the roof, replacing it usually makes more sense than paying for repeated repairs. We will tell you which we recommend after seeing it.' },
      { q: 'Can you fit a new roof over the old one?', a: 'Yes, where the old roof and the structure under it are suitable. We check both first. If they are not, we take the old roof off before fitting the new one.' },
      { q: 'Do I need new roof trusses?', a: 'Only if the existing ones are rotten, damaged or not fit to carry the new roof. We can replace them with Light Gauge Steel trusses, which termites can\u2019t eat and which won\u2019t rot or warp.' },
      { q: 'Which tiles can I choose for my new roof?', a: 'Genuine Decra, with a 50-year warranty, or DRS, with a 40-year warranty. Both are stone-coated steel tiles that we supply and install, and we can quote both for the same roof.' },
      { q: 'How long does re-roofing take?', a: 'It depends on the size and shape of the roof, and on whether the old roof and trusses have to come off. As a guide, each roof on our Nairobi housing development took about 21 days, including new trusses, tiles, fascia boards and gutters.' },
      { q: 'How much does re-roofing cost in Kenya?', a: 'It depends on the roof area and shape, the tile you choose, and whether you need the old roof removed, new trusses or new gutters. The quote is free, and so is the site visit if you are in Nairobi.' },
      { q: 'Do you repair leaking roofs?', a: 'We repair roofs that we installed. If another company installed yours and it is leaking, we can look at whether it is time to replace it.' },
      { q: 'Do you clean roofs?', a: 'We clean stone-coated steel tile roofs on request. We do not clean other types of roof.' },
    ],
    sections: [
      {
        type: 'feature-grid',
        heading: 'As Much or as Little as Your Roof Needs',
        intro: 'Every old roof is different. We do some or all of this, depending on its condition and what you choose.',
        cols: 4,
        items: [
          { icon: 'fa-trash-can', title: 'Remove the Old Roof', desc: 'We strip off the old covering before the new roof goes on.' },
          { icon: 'fa-layer-group', title: 'Fit Over the Old Roof', desc: 'Where it is suitable, the new tiles go on over the existing roof.' },
          { icon: 'fa-house-chimney', title: 'Replace the Trusses', desc: 'Light Gauge Steel trusses in place of rotten or damaged timber.' },
          { icon: 'fa-droplet', title: 'Fit New Gutters', desc: 'uPVC gutters and downpipes, fitted as part of the same job.' },
        ],
      },
      {
        type: 'before-after',
        heading: 'What a New Roof Changes',
        intro: 'A new roof can change how the whole house looks.',
        before: { src: '/assets/reroofing-cleaning/reroofing-before.jpg', alt: 'Before re-roofing: a large white house with a faded, patchy red roof (example photo)' },
        after: { src: '/assets/reroofing-cleaning/reroofing-after.jpg', alt: 'After re-roofing: the same house with a dark tiled roof (example photo)' },
        caption: 'A faded roof replaced with dark roofing tiles',
      },
      {
        type: 'feature-grid',
        heading: 'What Goes on Your New Roof',
        intro: 'We supply and install all three.',
        cols: 3,
        items: [
          { img: '/assets/blog/genuine-decra-stone-coated-roof.jpg', imgAlt: 'A two-storey building with a grey genuine Decra stone-coated steel roof', title: 'Genuine Decra', desc: 'Stone-coated steel tiles from Kenya\u2019s exclusive genuine Decra distributor.', spec: '50-year warranty', link: { href: '/products/decra-roofing/', label: 'See Decra' } },
          { img: '/assets/projects/nairobi-housing/nairobi-housing-finished-row.webp', imgAlt: 'A row of houses in Nairobi with DRS stone-coated steel tile roofs', title: 'DRS Roofing Tiles', desc: 'Stone-coated steel tiles, as used on our Nairobi housing development.', spec: '40-year warranty', link: { href: '/products/drs-roofing-tiles/', label: 'See DRS' } },
          { img: '/assets/upvc-gutters/upvc-gutter-in-rain.webp', imgAlt: 'A uPVC gutter carrying rainwater off a roof', title: 'uPVC Gutters', desc: 'Gutters and downpipes in white, brown or grey.', spec: 'Fitted with the roof or on their own', link: { href: '/products/upvc-gutters/', label: 'See gutters' } },
        ],
      },
      {
        type: 'split',
        heading: 'When the Timber Has Gone Too',
        intro: 'New tiles are only as good as the structure under them.',
        image: '/assets/projects/nairobi-housing/nairobi-housing-trusses-erected.webp',
        imageAlt: 'Light Gauge Steel roof trusses standing on the block walls of a house in Nairobi',
        items: [
          'We check the existing trusses before recommending a roof.',
          'Rotten or damaged timber can be replaced with Light Gauge Steel trusses.',
          'Steel trusses sit on block walls, as on our Nairobi housing development.',
          'Termites can\u2019t eat them, and they won\u2019t rot or warp.',
        ],
        cta: { href: '/projects/nairobi-housing-development/', label: 'See the Nairobi Roofs' },
      },
      {
        type: 'feature-grid',
        heading: 'How It Works',
        cols: 4,
        items: [
          { step: 1, title: 'Site Visit', desc: 'We look at the roof and what is under it. Free in Nairobi.' },
          { step: 2, title: 'Free Quote', desc: 'We recommend what to keep and what to replace, and price it.' },
          { step: 3, title: 'Choose Your Tile', desc: 'Pick Decra or DRS, then the profile and colour.' },
          { step: 4, title: 'New Roof Fitted', desc: 'Our team does the work, from the old roof to the new gutters.' },
        ],
      },
      {
        type: 'before-after',
        heading: 'Roof Cleaning',
        intro: 'Sometimes a stone-coated roof is only dirty, not worn out. We clean stone-coated steel tiles on request.',
        before: { src: '/assets/reroofing-cleaning/roof-cleaning-before.jpg', alt: 'Before cleaning: a maroon stone-coated roof with dark stains' },
        after: { src: '/assets/reroofing-cleaning/roof-cleaning-after.jpg', alt: 'After cleaning: the same maroon roof with the stains gone' },
        caption: 'The same stone-coated roof, before and after cleaning',
      },
    ],
  },
};

// Order for "explore other solutions" and static path generation
export const productOrder = [
  'light-gauge-steel', 'a-frame-structures', 'alternative-building', 'mixx-cement',
  'decra-roofing', 'drs-roofing-tiles', 'fiber-cement', 'upvc-gutters', 'rust-converter',
  'reroofing-cleaning',
];
