/**
 * Single source of truth for site content.
 * Copy is carried over from sophias-gardens.co.uk (Dec 2026) and the public
 * Houzz profile (reviews, credentials, service list). Edits from the original
 * are marked `// edited:` with the reason; see docs/CONTENT-NOTES.md.
 */
import type { ImageMetadata } from 'astro';

// ---------- images (Astro optimises these to AVIF/WebP at build) ----------
const img = import.meta.glob<{ default: ImageMetadata }>(
  '../assets/images/**/*.{jpg,jpeg,png}',
  { eager: true },
);
export const image = (path: string): ImageMetadata => {
  const hit = img[`../assets/images/${path}`];
  if (!hit) throw new Error(`Missing image: ${path}`);
  return hit.default;
};

// ---------- business ----------
export const business = {
  name: "Sophia's Gardens",
  designer: 'Sophia Andreski',
  strapline: 'The home of professional garden design',
  promise: 'A well-designed garden will change your life',
  summary:
    'Beautiful, practical and personal gardens. Award-winning garden design across the North East of England: we plan, build and plant for you to enjoy.',
  phone: '07866 124376',
  phoneHref: 'tel:+447866124376',
  email: 'sophia@sophias-gardens.co.uk',
  address: {
    line1: 'Design Works, William Street',
    locality: 'Gateshead',
    region: 'Tyne & Wear',
    postcode: 'NE10 0JP',
  },
  geo: { lat: 54.953, lng: -1.5715 },
  experienceYears: 20,
  rating: { value: 4.9, count: 16, source: 'Houzz', workQuality: 5.0, communication: 4.8, valueForMoney: 4.7 },
  typicalJob: '£2,000 – £150,000',
  socials: [
    { label: 'Instagram', href: 'https://www.instagram.com/sophias_gardens' },
    { label: 'Facebook', href: 'https://www.facebook.com/Sophias.Gardens' },
    { label: 'Pinterest', href: 'https://www.pinterest.co.uk/SophiasGardens/' },
    { label: 'Houzz', href: 'https://www.houzz.co.uk/professionals/landscape-architects-and-garden-designers/sophia-s-gardens-pfvwgb-pf~188070230' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/sophia-andreski/' },
    { label: 'X', href: 'https://twitter.com/SophiasGardens' },
  ],
};

// ---------- proof ----------
export const accolades = [
  { title: 'Shortlisted, Pro-Landscaper Business Awards 2025', detail: 'Garden Design Company category', image: 'brand/pro-landscaper-shortlist.jpg' },
  { title: "Featured on ITV's Love Your Garden", detail: "with Alan Titchmarsh: Sophia's Wylam garden", image: 'locations/love-your-garden-wylam-northumberland.jpg' },
  { title: 'Silver Gilt, Harrogate Flower Show', detail: 'Show garden' },
  { title: 'MA Landscape Architecture', detail: 'Leeds Beckett University, 2017' },
  { title: 'Friend Member, Society of Garden Designers', detail: 'Continuing professional development since 2006' },
  { title: 'Advanced Certificate in Horticulture', detail: 'RHS / Houghall College' },
];

// ---------- home: the three promises ----------
export const pillars = [
  { title: 'Beautiful', body: 'Together, we will make beauty out of disorder.' },
  { title: 'Practical', body: 'Your garden will fit your daily life, adapted to your needs.' },
  { title: 'Personal', body: 'I will guide your journey, fulfil your wishes, and build your dream.' },
];

export const reasons = [
  {
    title: 'Fantastic customer service',
    body: 'From your first contact, a thorough on-boarding process gives you the confidence to trust Sophia to transform your hopes into reality. Throughout your project we are efficient, effective and enthusiastic!',
    image: 'hero/loved-by-clients.jpg',
    alt: "Sophia and Julie with the film crew from 'Love Your Garden', sat on the curved stone seat",
  },
  {
    title: 'Specialist knowledge',
    body: 'As well as levels and drainage, garden law and hard landscaping, I have expertise in complex and awkward sites, planning permission applications, sustainable urban drainage, ponds and water features, bespoke garden structures, and fantastic plant knowledge.',
    image: 'hero/specialist-knowledge.jpg',
    alt: 'Plan of reduced-dig path construction to help protect tree roots',
  },
  {
    title: 'A garden that suits your style',
    body: "Whether you'd like to be traditional or adventurous, I will make you a beautiful garden that binds together your house and its environment.",
    styles: ['Japanese', 'Persian', 'Italian', 'English traditional', 'Wildlife-focused', 'Contemporary', 'Mid-century modern', 'Woodland', 'Productive', 'Family-centred', 'Sensory', 'Pet-centred'],
    image: 'hero/your-style.jpg',
    alt: 'Plan of a spiral pictorial-meadow family garden built around a home office',
  },
  {
    title: 'We only work with other professionals',
    body: "Sophia's Gardens builds your garden with trusted, vetted landscapers throughout the North East, chosen to suit the size of your project and your budget. I can also help you appoint and coordinate surveyors, structural engineers, fabricators, arborists and artists.",
    image: 'hero/trusted-professionals.jpg',
    alt: 'A walled courtyard mid-build, with new beds being formed in front of a stone house',
  },
];

// ---------- hero gallery (the only images large enough for full-bleed) ----------
export const heroImages = [
  { src: 'hero/wylam-view.jpg', place: 'Wylam', alt: "Apple pod, stone seat, deck and a view across the valley in Sophia's TV-featured Wylam garden" },
  { src: 'hero/weardale-parterre.jpg', place: 'Weardale', alt: 'Old stone courtyard parterre garden in Weardale' },
  { src: 'hero/wylam-evening.jpg', place: 'Wylam', alt: 'Evening lighting on the deck and pergola beside a meadow, as featured on Love Your Garden' },
  { src: 'hero/north-shields-kitchen.jpg', place: 'North Shields', alt: 'A sunken kitchen-garden patio with raised veg beds and a view of a Japanese acer' },
  { src: 'hero/darras-hall-gate.jpg', place: 'Darras Hall', alt: 'Japanese gate of bamboo and cast iron, looking through to grasses in an ornamental border' },
  { src: 'hero/spennymoor-pergola.jpg', place: 'Spennymoor', alt: 'Statuesque pergola over a Siberian larch deck and stone patio with raised beds' },
  { src: 'hero/hexham-cars.jpg', place: 'Hexham', alt: 'A garden where a car is parked unobtrusively, surrounded by ornamental planting' },
];

// ---------- testimonials (site + Houzz, verbatim apart from typo fixes) ----------
export const testimonials = [
  { quote: 'You designed our garden just over 14 years ago. It is still going strong (minus an ash tree). Just thought I’d get in touch and tell you how well and valued the garden is. We rent out the cottage and so many have enjoyed the garden and also tell us how peaceful it is.', name: 'Ann', place: 'Alnwick' },
  { quote: 'This is exactly what we wanted. It follows the brief; it’s exciting, modern and fun. We can visualise the grandchildren running around the paths and getting lost.', name: 'Maggie', place: 'Berwick' },
  { quote: 'Sophia really understood me and made a special garden for me. I regard her as a friend now and know if I ever have any questions about the garden, I can just pick up the phone.', name: 'Ann', place: 'Hebburn' },
  { quote: 'Our rather bland suburban garden is now a Japanese-influenced, wildlife-friendly haven that we’ll enjoy through every season, and at any time of day.', name: 'Gary N', place: 'Newcastle', source: 'Houzz, 2024' },
  { quote: 'Now, after three seasons of enjoying our new garden and the large numbers of birds and insects it’s attracted (including some beautiful dragonflies), we’re watching our hundreds of spring flowers appear, and eagerly anticipating the appearance of frogs in the pond.', name: 'Laura Woods', source: 'Houzz, 2024' },
  { quote: 'From the first initial contact with Sophia she takes you through every step to produce the garden you require. It is a total transformation! Would wholeheartedly recommend!', name: 'Maureen', source: 'Houzz, 2026' },
  { quote: 'Instead of half of the space being a parking lot and dumping space we now have a beautiful walled garden with a half-timbered greenhouse. She was clear with her costings, so there were no hidden surprises.', name: 'Helen Frampton', source: 'Houzz, 2022' },
  { quote: 'The money we’ve invested at this stage on the consultation is going to carry through into adding lots of value to our finished garden.', name: 'Laura M', source: 'Houzz, 2020', service: 'consultancy' },
  { quote: 'We have had so many comments of “I love your garden!”', name: 'Gary', place: 'Newcastle' },
  { quote: 'The change has enhanced our garden experience, changing our life!', name: 'Dave', place: 'North Shields' },
];

// ---------- services ----------
export const services = [
  {
    slug: 'concept-to-completion',
    title: 'Concept to completion',
    short: 'Comprehensive service',
    body: 'My bespoke service follows a 9-stage design process that takes you from your first contact all the way to your finished dream garden: survey, design, specification, tendering, build supervision and planting.',
  },
  {
    slug: 'consultancy',
    title: 'Consultancy',
    short: 'Faster and simpler',
    body: 'A faster, more economical approach and more of a shared responsibility: you provide photographs and some measurements, and I create a finished, scaled design for you to bring to life yourself.', // edited: typo "responsbility"
  },
  {
    slug: 'aftercare',
    title: 'Aftercare',
    short: 'Living your dream',
    body: 'Help finding a gardener, regular follow-up consultations, and guidance as your new garden grows in.',
  },
];

export const pricingNote =
  'Rather than an unpredictable quotation, whole-garden design follows a fixed pricing structure based on the size of your garden. Nice and straightforward!';

// ---------- the 9-stage process (concept to completion) ----------
export const processStages = [
  {
    n: 1, title: 'New buds', image: 'process/stage1.jpg', alt: 'Blackcurrant buds, a symbol of new beginnings',
    summary: 'You get in touch; I send my welcome email with fixed design prices, a call, and a questionnaire.',
    body: [
      "You've realised that you need some professional help for your garden project and you're looking for a creative and competent designer. Get in touch, and you can expect my welcome email shortly with my design prices and consultancy fees.",
      'Rather than an unpredictable quotation, I have a fixed pricing structure for a whole garden design according to the size of your garden.',
      'Once you confirm you want to go ahead, I’ll call you for a brief discussion, arrange your initial consultation and send a questionnaire to help you think about your wants and needs. The initial consultation is charged at a reduced ‘taster’ rate.',
    ],
  },
  {
    n: 2, title: 'The flowering of an idea', image: 'process/stage2.jpg', alt: 'A bumble bee harvesting nectar from sedum flowers',
    summary: 'An in-depth consultation at your garden, then a brief, a quote and a signed contract.',
    body: [
      'Our initial consultation is a meeting to discuss your requirements in depth. We’ll look at the garden together and talk about the styles you love, as well as more mundane matters such as “Do you need a shed?”',
      'For very small gardens we can sign a pre-brief contract and survey straight away, saving travel fees. Otherwise I take a few measurements and prepare a brief and quote for the design work.',
      'Once the brief is agreed and the contract signed, the survey is carried out, and I set up a secret Pinterest board for us to share ideas and inspiration.',
    ],
  },
  {
    n: 3, title: 'Investigations and analysis', image: 'process/stage3.jpg', alt: 'Sophia in work gear, clipboard in hand, surveying a garden',
    summary: 'A full survey (boundaries, levels, aspect, soil, wind) and a site analysis plan.',
    body: [
      'The survey measures your boundaries, important changes in level, the house for viewpoints and entrances, elements to retain and anything else that matters.',
      'Discovering the garden’s aspect, wind exposure and soil pH builds an accurate picture, so the patio, paths and plants can be positioned with care.',
      'Once the survey is drawn up I make a site analysis plan. Often this is the point at which the design starts to emerge.',
    ],
  },
  {
    n: 4, title: 'Concepts', image: 'process/stage4.jpg', alt: 'A pencil sketch drawn over a photo of a front garden, imagining the future garden',
    summary: 'Two concept plans to play with together, then material choices.',
    body: [
      'After a period of reflection I prepare a couple of concept plans for you to consider. We meet and play with the ideas until you’re happy, then I complete the design.',
      'Choosing materials comes next, so features are drawn to the right dimensions: paving comes in many sizes, and it’s most cost-effective to design for the fewest cuts.',
    ],
  },
  {
    n: 5, title: 'Great plans', image: 'process/stage5.jpg', alt: 'Part of the annotated plan for a Persian garden, with star-shaped ponds joined by a rill',
    summary: 'A scaled presentation plan, plus levels, drainage, lighting and planting plans.',
    body: [
      'Your presentation layout plan shows every important feature to scale: everything you asked for, in its most suitable place. Where needed, extra plans detail new levels, drainage and lighting.',
      'Small gardens can combine layout and planting on one plan; larger gardens get separate plans.',
      'Then we decide how the garden will be built: DIY with my advice, or with me overseeing the build.',
    ],
  },
  {
    n: 6, title: 'The nitty gritty', image: 'process/stage6.jpg', alt: 'Cross-section technical drawing for a pebble pool, raised pond and patio wall',
    summary: 'JCT contract, specifications, structural and setting-out drawings, and tendering.',
    body: [
      'We use a simple standard JCT contract for homeowners employing a consultant to oversee building works. Then I write the specifications so contractors can tender.',
      'Think of the presentation plan as a street in a Wild West film set: you can see where the doors and windows are, but not whether it’s a real building or a façade. Specifications and structural drawings make sure your garden is built on proper foundations, to building regulations, to stand the test of time.',
      'These tender documents let every contractor price on an equal footing. They can go to several contractors, or I can select the one best suited to you.',
    ],
  },
  {
    n: 7, title: 'Getting down to earth', image: 'process/stage7.jpg', alt: 'Sophia inspecting the bespoke stonework for a Persian garden’s ponds and rill',
    summary: 'The build, monitored at regular intervals, through snagging to a certificate of completion.',
    body: [
      'Once we’ve chosen our landscaper, we agree the timescale and payment intervals and they sign their section of the contract.',
      'I monitor the build at regular intervals and we resolve anything that arises. Stay involved, or just relax and watch the work unfold.', // edited: "watch the men work"
      'After snagging, landscaping is paid to 95%. After a three-month settling-in period there is a final inspection, any faults are put right, and a certificate of completion releases the 5% retention.',
    ],
  },
  {
    n: 8, title: 'Brought to life', image: 'process/stage8.jpg', alt: 'A wheelbarrow of bark mulch in a freshly planted woodland border of ferns and liriope',
    summary: 'Planting in the right season, bare-root where possible, with you joining in if you like.',
    body: [
      'Planting is a favourite stage! I plant in the right season and bare-root where possible: bulbs, shrubs and trees in autumn, perennials in spring.',
      'Smaller plants are cheaper and establish just as well; perennials are spaced to fill out in about three years. More instant effects are possible at extra cost.',
      'If the build finishes out of season, the soil can be sown with a decorative green manure. Many happy hours have been shared with clients getting to know their new plants.',
    ],
  },
  {
    n: 9, title: "It's all yours now!", image: 'process/stage9.jpg', alt: 'An adventurous, accessible garden with a curved concrete path snaking around a pond and raised planters',
    summary: 'A beautiful, easy-care garden to grow into, with ongoing support whenever you want it.',
    body: [
      'You have a brand new, beautiful, easy-care garden to watch grow, play and relax in, and show to the neighbours.',
      'If you need help with maintenance, I can help you find a gardener, and we can arrange regular follow-up consultations.',
      'Many clients have become good friends. You will always be welcome to get back in touch.',
    ],
  },
];

export const consultancyStages = [
  { n: 1, title: 'Gathering your dreams', image: 'process/consultancy-stage1.jpg', body: 'A pre-consultation questionnaire, plenty of photographs and some measurements from you, and a phone call. I then prepare a pencil-sketch layout.' },
  { n: 2, title: 'Refining the concept', image: 'process/consultancy-stage2.jpg', body: 'We walk your garden together and modify the sketch as much as you need. By the end of the consultation we have agreed the final design.' },
  { n: 3, title: 'Perfecting the plan', image: 'process/consultancy-plans.jpg', body: 'The agreed design is drawn up as a scaled CAD plan, with all the information your landscaper needs.' },
];

// ---------- portfolio ----------
export type Project = {
  slug: string; title: string; place: string; county: 'Northumberland' | 'Tyne & Wear' | 'County Durham';
  image: string; alt: string; tags: string[]; before?: string; plan?: string; after?: string; featured?: boolean;
};
export const projects: Project[] = [
  { slug: 'contemporary-rural-retreat', title: 'Contemporary Rural Retreat', place: 'Wylam', county: 'Northumberland', image: 'work/contemporary-rural-retreat-garden-wylam.jpg', alt: 'A curved path leads through a cedar pergola to a raised hardwood deck in the afternoon sun', tags: ['Contemporary', 'TV-featured', 'Views'], before: 'work/contemporary-rural-before-portfolio.jpg', plan: 'work/contemporary-rural-garden-design.jpg', after: 'work/contemporary-rural-garden-after-example.jpg', featured: true },
  { slug: 'artistic-accessible-japanese', title: 'Artistic, Accessible, Japanese', place: 'Stocksfield', county: 'Northumberland', image: 'work/artistic-accessible-japanese-stocksfield-northumberland-after.jpg', alt: 'A zig-zag gravel path climbs a sloping garden to a timber tea house', tags: ['Japanese', 'Accessible', 'Slopes'], featured: true },
  { slug: 'large-estate-renovation', title: 'Japanese-Influenced Estate Renovation', place: 'Darras Hall', county: 'Northumberland', image: 'work/large-japanese-influenced-estate-after.jpg', alt: 'A Japanese timber gateway opens onto a stone path through clipped planting', tags: ['Japanese', 'Large garden'] },
  { slug: 'traditional-stone-parterre', title: 'Traditional Stone Parterre', place: 'Weardale', county: 'County Durham', image: 'work/formal-stone-parterre-garden-weardale-county-durham.jpg', alt: 'A stone courtyard with gravel paths, formal parterre beds and a stone sphere water feature', tags: ['Formal', 'Courtyard'], featured: true },
  { slug: 'gardeners-passions', title: "Gardener's Passions", place: 'North Shields', county: 'Tyne & Wear', image: 'work/gardeners-passions-after-north-shields.jpg', alt: 'A mosaic table under a timber pergola beside raised kitchen-garden beds', tags: ['Productive', 'Wildlife'] },
  { slug: 'natural-scandi-haven', title: 'Natural Scandi Haven', place: 'Durham', county: 'County Durham', image: 'work/modern-natural-scandi-haven-durham.jpg', alt: 'A terraced garden with a larch retaining wall, wildlife pond, bespoke shed and meadow borders', tags: ['Contemporary', 'Wildlife', 'Slopes'], featured: true },
  { slug: 'tiny-victorian-courtyard', title: 'Tiny Victorian Courtyard', place: 'Jesmond', county: 'Tyne & Wear', image: 'work/victorian-courtyard-garden-jesmond-newcastle-upon-tyne.jpg', alt: 'A tiny brick courtyard with semicircular raised beds and a raised pond backed by a mirror', tags: ['Small garden', 'Traditional'] },
  { slug: 'slope-solutions', title: 'Slope Solutions', place: 'Spennymoor', county: 'County Durham', image: 'work/pergola-patio-timber-deck-spennymoor-after.jpg', alt: 'A new stone patio with timber raised beds under a pergola that screens overlooking neighbours', tags: ['Slopes', 'Privacy'] },
  { slug: 'embracing-the-cars', title: 'Embracing the Cars', place: 'Hexham', county: 'Northumberland', image: 'work/garden-car-park-flowerbeds-northumberland-after.jpg', alt: 'A man at a timber table beside planted borders, with the car parked discreetly behind the garage', tags: ['Practical', 'Family'] },
  { slug: 'heart-and-teardrop', title: 'Heart & Teardrop', place: 'Sunderland', county: 'Tyne & Wear', image: 'work/newbuild-sloping-raised-beds-sunderland-after.jpg', alt: 'Curved brick raised beds and a stone patio on a once-bare new-build plot', tags: ['New build', 'Sculptural'] },
  { slug: 'water-woodland-wildlife', title: 'Water, Woodland & Wildlife', place: 'Hexham', county: 'Northumberland', image: 'work/woodland-water-and-wildlife-garden-hexham-northumberland.jpg', alt: 'A cedar table and bench before a natural stone waterfall, with a gate to the woodland behind', tags: ['Water', 'Woodland', 'Wildlife'] },
  { slug: 'curvaceous-multilevel', title: 'Curvaceous Multilevel Garden', place: 'Lanchester', county: 'County Durham', image: 'work/curvaceous-multilevel-garden-lanchester-county-durham.jpg', alt: 'A curved brick dwarf wall set into a patio, leading to a lawn and borders', tags: ['Slopes', 'Contemporary'] },
  { slug: 'suburban-wildlife-oasis', title: 'Suburban Wildlife Oasis', place: 'Durham', county: 'County Durham', image: 'work/suburban-wildlife-garden.jpg', alt: 'A lawn sweeps around a conservatory to a swing seat beside a pond', tags: ['Wildlife', 'Family'] },
  { slug: 'public-spaces', title: 'Public Spaces', place: 'Byker', county: 'Tyne & Wear', image: 'work/public-garden-in-byker-newcastle-upon-tyne.jpg', alt: 'A circular terrace and performance space with a view of the Tyne Bridge', tags: ['Public', 'Community'] },
];

// ---------- locations ----------
export const locations = [
  { slug: 'tyne-and-wear', name: 'Tyne & Wear', heading: 'Garden & landscape design throughout Newcastle, Gateshead, Tyneside & Sunderland', body: 'We have created gardens across the whole of Tyne & Wear: large properties in Darras Hall, traditional homes across Newcastle and Whitley Bay, and modern properties in Sunderland, South and North Shields.', image: 'locations/contemporary-wildlife-water-japanese-north-shields.jpg' },
  { slug: 'northumberland', name: 'Northumberland', heading: 'Garden & landscape design throughout Northumberland', body: 'From Berwick to Wylam, Hexham to Alnwick: rural retreats with big views, Japanese-inspired gardens and wildlife havens.', image: 'locations/tea-house-meadow-stocksfield.jpg' },
  { slug: 'county-durham', name: 'County Durham', heading: 'Garden & landscape design throughout County Durham', body: 'Durham, Weardale, Lanchester, Spennymoor and Seaham: walled parterres, slope solutions and contemporary family gardens.', image: 'locations/pergola-pond-durham.jpg' },
];
export const areasServed = ['Newcastle', 'Gateshead', 'Sunderland', 'South Shields', 'North Shields', 'Whitley Bay', 'Durham', 'Darlington', 'Hexham', 'Morpeth', 'Alnwick', 'Berwick-upon-Tweed', 'Amble', 'Barnard Castle', 'Bishop Auckland', 'Stockton-on-Tees', 'Hartlepool', 'Newton Aycliffe', 'Houghton-le-Spring', 'Staindrop'];

// ---------- about ----------
export const about = {
  lede: 'I believe in the power of great garden design to ease our minds, improve our health and bring us joy.',
  body: [
    'To make your garden the best it can be for you, I need to understand not only your needs but the nature of your site. Every design is client- and site-specific: a garden that suits your style as much as your house does, yet sensitive to its location, environmentally and aesthetically.',
    'After nearly two decades in this profession I have an extensive knowledge of plants and horticulture, and draw up detailed planting plans with plants chosen for your garden’s particular conditions.',
    'I love the technical side too: curvaceous decks, natural wildlife ponds, cool water features and gorgeous timber structures. My approach is informed by my analytical training as a research scientist and a lifelong engagement with garden-making.',
  ],
  story:
    'I often think that I grew up in a garden rather than a house. My earliest memories are of being wheeled about (at great speed!) in a wheelbarrow, picking blackberries from the huge hedge, topping and tailing gooseberries with my sisters, swinging from the beautiful walnut tree, and failing to grow the wallflowers I sowed in a bare patch of earth by a wall.',
  journey: ['A strawberry patch as a teenager', 'Spring bulbs outside my first flat', 'A raised alpine garden with a tiny pond on a concrete courtyard', 'A family garden with lawn, trees and flowerbeds at last', 'A simple family garden on wasteland left by developers', 'Now: a terraced garden, all gold and green, with Siberian larch deck and walls, a wildlife pond and a bespoke shed'],
  closer: 'I’ve had such pleasure from my gardens; I’d like to create some of that joy for you too!',
};

// ---------- contact ----------
export const contact = {
  heading: 'Contact us now for your dream garden',
  intro: 'Tell me a little about your garden and what you’d love from it. I’ll reply with my welcome email, fixed design prices and next steps.',
  endpoint: '/api/contact.php',
  // Cloudflare's always-passes TEST key. Replace with the real site key before launch.
  turnstileSiteKey: '1x00000000000000000000AA',
};

export const nav = [
  { label: 'Work', key: 'work' },
  { label: 'Process', key: 'process' },
  { label: 'Consultancy', key: 'consultancy' },
  { label: 'About Sophia', key: 'about' },
  { label: 'Areas', key: 'areas' },
  { label: 'Contact', key: 'contact' },
];
