import { products } from './products.js';

export const pages = [
  { key: 'home', path: '/' },
  { key: 'story', path: '/our-story' },
  { key: 'harvest', path: '/our-harvest' },
  { key: 'consultancy', path: '/consultancy' },
  { key: 'legacy', path: '/our-legacy' },
  { key: 'gallery', path: '/gallery' },
  { key: 'regions', path: '/produce-inquiries' },
  { key: 'contact', path: '/contact' },
];

export const sitePages = [
  ...pages,
  ...products.map((crop) => ({ key: 'crop', path: '/our-harvest/' + crop.slug, crop })),
];
