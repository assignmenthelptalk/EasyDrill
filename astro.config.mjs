import { defineConfig } from 'astro/config';

// Old WordPress URLs that were published but had no content. They point to the closest real page.
const toLocations = [
  'borehole-drilling-company-in-nakuru',
  'borehole-drilling-company-in-gilgil',
  'borehole-drilling-company-nyandarua',
  'borehole-drilling-company-in-laikipia',
  'borehole-drilling-company-in-thika',
  'borehole-drilling-company-in-samburu',
  'borehole-drilling-company-in-machakos',
  'borehole-drilling-company-in-bomet',
  'borehole-drilling-companies-in-nairobi',
  'borehole-drilling-company-in-kiambu',
];
const toMaintenance = ['borehole-pump-lowering', 'borehole-flushing', 'borehole-fishing'];
const toServices = [
  'pump-installation-2',
  'test-pumping',
  'solarization',
  'water-storage-and-distribution',
  'water-tower-installation',
  'borehole-projects',
  'our-gallery',
  'shop',
];

const redirects = {
  ...Object.fromEntries(toLocations.map((s) => [`/${s}/`, '/locations/'])),
  ...Object.fromEntries(toMaintenance.map((s) => [`/${s}/`, '/borehole-maintenance/'])),
  ...Object.fromEntries(toServices.map((s) => [`/${s}/`, '/services/'])),
};

export default defineConfig({
  site: 'https://easydrillboreholeservices.co.ke',
  trailingSlash: 'always',
  redirects,
});
