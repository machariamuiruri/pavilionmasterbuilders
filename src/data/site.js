// Shared site content. Offices are used by BOTH the Contact section and the
// Footer — edit once here and both update (a key win of the componentised setup).

export const offices = [
  {
    name: "Nairobi Office", short: "Nairobi", address: "Vision Plaza, Mombasa Road",
    phones: [{ tel: "+254705697163", label: "+254 705 697 163" }, { tel: "+254731760545", label: "+254 731 760 545" }],
    // An office renders a map only if it carries `map`, so a future branch can
    // be added without one. The image is composed from OpenStreetMap tiles and
    // committed to the repo, so no tile server is contacted at runtime.
    // Regenerating it means re-rendering at -1.32707, 36.85275 — and the
    // attribution below the image is a licence condition, not decoration.
    map: {
      // Google's documented URL format. A share.google shortlink would rot.
      url: "https://www.google.com/maps/search/?api=1&query=Vision+Plaza+Mombasa+Road+Nairobi",
      image: "/assets/contact/nairobi-office-map.webp",
      width: 800,
      height: 400,
    },
  },
];

export const email = "info@pavilionmasterbuilders.com";

// Footer social links. The footer renders nothing at all when this is empty,
// so an account can be pulled by deleting its line.
//
// URLs are the canonical profile addresses, deliberately not the share links
// the accounts hand out: those carry tracking parameters (mibextid,
// is_from_webapp) and, in Facebook's case, are a redirect to the URL below.
//
// fa-x-twitter needs Font Awesome >= 6.4.2 — it does not exist in 6.4.0 and
// renders as an empty box there. See the CDN pin in BaseLayout.astro.
export const socials = [
  { name: "LinkedIn", url: "https://www.linkedin.com/company/pavilion-master-builders-ltd/", icon: "fa-linkedin" },
  { name: "Instagram", url: "https://www.instagram.com/pavilionmasterbuilders/", icon: "fa-instagram" },
  { name: "Facebook", url: "https://www.facebook.com/people/Pavilion-Master-Builders-Ltd/61579824421644/", icon: "fa-facebook" },
  { name: "X", url: "https://x.com/PMB_limited", icon: "fa-x-twitter" },
  { name: "TikTok", url: "https://www.tiktok.com/@pavilionmasterbuilders", icon: "fa-tiktok" },
];

// WhatsApp deep link (primary Nairobi line)
export const whatsapp = "https://wa.me/254705697163?text=Hello%20Pavilion%20Master%20Builders%2C%20I%27d%20like%20to%20ask%20about%20your%20construction%20services.";

// A WhatsApp link to the same line with the message already written, so an
// enquiry arrives saying what it is about (a product, a pack size).
export const waLink = (text) => `${whatsapp.split('?')[0]}?text=${encodeURIComponent(text)}`;

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about/" },
  {
    label: "Solutions", href: "/#products", dropdown: [
      { label: "Light Gauge Steel", href: "/products/light-gauge-steel/" },
      { label: "A-Frame Structures", href: "/products/a-frame-structures/" },
      { label: "Alternative Building", href: "/products/alternative-building/" },
      { label: "Mixx Cement", href: "/products/mixx-cement/" },
      { label: "Decra Roofing", href: "/products/decra-roofing/" },
      { label: "DRS Roofing Tiles", href: "/products/drs-roofing-tiles/" },
      { label: "Fiber Cement", href: "/products/fiber-cement/" },
      { label: "uPVC Gutters", href: "/products/upvc-gutters/" },
      { label: "Neutrarust Rust Converter", href: "/products/rust-converter/" },
      { label: "Re-roofing & Cleaning", href: "/products/reroofing-cleaning/" },
    ],
  },
  { label: "Projects", href: "/projects/" },
  { label: "Blog", href: "/blog/" },
  { label: "Contact", href: "/#contact" },
];

export const stats = [
  { number: "20+", label: "Years Experience" },
  { number: "500+", label: "Projects Completed" },
  { number: "1000+", label: "Satisfied Clients" },
  { number: "100%", label: "Quality Assured" },
];

export const services = [
  "Decra Roofing", "DRS Roofing Tiles", "Light Gauge Steel", "Mixx Cement", "Fiber Cement Boards",
  "uPVC Gutters", "Rust Converter (Neutrarust)", "Alternative Building",
  "A-Frame Structures", "Re-roofing & Roof Cleaning", "General Enquiry",
];

// Which `services` option a product page's "Request a Quote" button picks in
// the enquiry form, so the visitor doesn't have to. Each value must match an
// option above exactly; main.js ignores a value that matches none.
export const quoteService = {
  'decra-roofing': 'Decra Roofing',
  'drs-roofing-tiles': 'DRS Roofing Tiles',
  'light-gauge-steel': 'Light Gauge Steel',
  'mixx-cement': 'Mixx Cement',
  'fiber-cement': 'Fiber Cement Boards',
  'upvc-gutters': 'uPVC Gutters',
  'rust-converter': 'Rust Converter (Neutrarust)',
  'alternative-building': 'Alternative Building',
  'a-frame-structures': 'A-Frame Structures',
  'reroofing-cleaning': 'Re-roofing & Roof Cleaning',
};

export const testimonials = [
  { initials: "SK", name: "Sarah Kimani", role: "Residential - Karen", text: "Pavilion Master Builders transformed our vision into reality. Their professionalism, attention to detail, and timeline management were impeccable. The quality of work exceeded our expectations!" },
  { initials: "DO", name: "David Omondi", role: "Commercial Director", text: "As a property developer, we needed partners we could trust. PMB's Light Gauge Steel technology cut our construction timeline by 40% while maintaining premium quality standards. Outstanding partnership!" },
  { initials: "GM", name: "Grace Mwangi", role: "Architect", text: "The fibre cement solutions provided perfect aesthetics and durability for our office renovation. Eight months later, everything still looks flawless. Highly recommended for quality construction!" },
];

export const whyChoose = [
  { icon: "fa-award", title: "20+ Years Expertise", desc: "Over two decades of proven excellence delivering exceptional construction solutions across East Africa." },
  { icon: "fa-certificate", title: "Quality Assured", desc: "Licensed, insured, and guaranteed work. Premium materials and certified professionals on every project." },
  { icon: "fa-bolt", title: "Fast & Reliable", desc: "Same-day consultations and efficient project completion without compromising quality standards." },
  { icon: "fa-gears", title: "Modern Technology", desc: "Cutting-edge building technologies and sustainable materials for durable, eco-friendly structures." },
];
