export const SITE = {
  name: 'Easy Drill Borehole Services',
  tagline: 'We Drill, You Get Water',
  phoneDisplay: '0707 803 637',
  phoneHref: 'tel:+254707803637',
  whatsapp: 'https://wa.me/254707803637',
  base: 'Nakuru City, Kenya',
  social: [
    { label: 'Facebook', href: 'https://www.facebook.com/EasyDrillBoreholeServices/' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/easy-drill-borehole-services/' },
    { label: 'YouTube', href: 'https://www.youtube.com/@Easydrillboreholeservices' },
    { label: 'TikTok', href: 'https://www.tiktok.com/@easydrillboreholeservice' },
  ],
} as const;

export const NAV = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about/' },
  { label: 'Services', href: '/services/' },
  { label: 'Locations', href: '/locations/' },
  { label: 'Blog', href: '/blog/' },
  { label: 'Contact', href: '/contact/' },
] as const;

export const STATS = [
  { value: '27', label: 'Boreholes drilled' },
  { value: '100+', label: 'Boreholes rehabilitated' },
  { value: '47', label: 'Water towers installed' },
  { value: '89', label: 'Pump installations' },
] as const;

export interface Service {
  slug: string;
  name: string;
  summary: string;
  href?: string;
  image?: string;
  alt?: string;
}

// Names come from the live site's menu. Summaries only restate facts the live pages state.
export const SERVICES: Service[] = [
  {
    slug: 'borehole-drilling',
    href: '/borehole-drilling/',
    name: 'Borehole Drilling',
    summary:
      'Our water engineer runs the hydrogeological survey and our geologist interprets it, so we drill where water is most likely. Air drilling in most formations, mud drilling in the coastal region. Most jobs take 24 hours to 4 days.',
    image: 'drillingservice1.webp',
    alt: 'Easy Drill crew drilling a borehole in Nakuru County',
  },
  {
    slug: 'pump-installation',
    name: 'Pump Installation',
    summary:
      'Electric, solar and hybrid submersible pumps sized from our own test-pumping results, with cable, anchor cables and installation accessories supplied.',
  },
  {
    slug: 'test-pumping',
    name: 'Test Pumping',
    summary:
      'We use our own pumping equipment to measure your borehole yield, so the pump and solar system you buy are the right size.',
  },
  {
    slug: 'solarization',
    name: 'Solarization',
    summary: 'Solar panels, inverters and solar borehole pumps sized to the measured yield of your borehole.',
  },
  {
    slug: 'shallow-well-drilling',
    href: '/shallow-well-drilling-in-kenya/',
    name: 'Shallow Well Drilling',
    summary: 'Shallow well drilling in Kenya. Call us to discuss your site.',
  },
  {
    slug: 'borehole-maintenance',
    href: '/borehole-maintenance/',
    name: 'Borehole Maintenance & Rehabilitation',
    summary:
      'Pump lifting and lowering, flushing when water turns muddy or silty, and fishing out stuck pumps and cables. In Githabai, Nyandarua, we recovered a stuck pump and cable after five days.',
    image: 'boreholemaintenanceservices.webp',
    alt: 'Easy Drill team rehabilitating a borehole in Nyandarua',
  },
  {
    slug: 'water-tower-installation',
    name: 'Water Tower Installation',
    summary:
      'Steel water towers built to carry heavy plastic tanks and solar panels for years, welded by our own metalwork team.',
    image: 'water-tower-installation-service-in-Nakuru-County.webp',
    alt: 'Freshly installed water tower in Nakuru County',
  },
  {
    slug: 'water-treatment',
    name: 'Water Treatment',
    summary: 'Reverse osmosis systems that treat borehole water for the use you have in mind.',
    image: 'boreholewatertreatmentservice.webp',
    alt: 'Borehole water treatment system',
  },
];

export const LOCATIONS = [
  'Nakuru', 'Gilgil', 'Nyandarua', 'Laikipia', 'Thika', 'Samburu',
  'Machakos', 'Bomet', 'Nairobi', 'Kiambu',
] as const;

export const TESTIMONIALS = [
  {
    quote:
      'I subcontracted them to handle a quick job for one of my clients. They did a great job, and I’ve worked with them ever since. I know the founder, Peter, personally, and I would vouch for him for all kinds of borehole drilling and maintenance work.',
    name: 'Job Mugachia',
    role: 'Founder & CEO',
    photo: 'jobmugachia.jpg',
  },
  {
    quote:
      'I called these people to lift and inspect a fallen borehole pump at Korombois in Njabini, Nyandarua County. They retrieved the pump the same day and also supplied and installed a new motor and pump. So far, everything is working well.',
    name: 'Francis',
    role: 'Contractor, Nyandarua County',
    photo: 'francis-nyandarua-photo.jpg',
  },
  {
    quote:
      'I recently hired this borehole company for pump lifting at Oliveinn, Kiamunyi, Nakuru County. Their TPU arrived on time, and they completed the work in about 6 hours. Their customer service is good too.',
    name: 'Kongo',
    role: 'Electrician, Nakuru County',
    photo: 'kongo-photo.jpg',
  },
];

export const POSTS = [
  {
    title: 'Borehole Drilling Cost in Kenya',
    href: '/borehole-drilling/borehole-drilling-cost-in-kenya/',
    excerpt:
      'The cost of drilling a borehole depends mainly on depth, drilling method, ground conditions and post-drilling equipment. Easy Drill charges KSh 6,700 per meter for air drilling with mild steel casing and KSh 13,000 per meter for mud drilling with casing.',
    image: 'boreholedrillingeverreadynakuru-2.webp',
  },
  {
    title: 'How to Treat Borehole Water for Different Uses',
    href: '/water-storage/how-to-treat-borehole-water-for-different-uses/',
    excerpt:
      'Groundwater isn’t automatically suitable for every use. It can contain sediment, minerals, dissolved substances or microorganisms. Know what’s in the water and what you’ll use it for, then pick the right treatment.',
    image: 'boreholewatertreatmentservice.webp',
  },
  {
    title: 'How to Drill a Borehole in Kenya',
    href: '/borehole-drilling/how-to-drill-a-borehole-in-kenya/',
    excerpt:
      'Before a rig arrives, establish your water requirements, confirm the site’s groundwater potential, pick a drilling location and obtain approvals. After drilling comes casing, screens, gravel pack and a sanitary seal.',
    image: 'boreholedrillingeverreadynakuru-4.webp',
  },
];
