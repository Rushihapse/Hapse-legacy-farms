import { regionalCopy } from './regions.js';

export const brand = 'Hapse Legacy Farms';

export function localizedPath(path, language) {
  const normalized = path.replace(/\/+$/, '') || '/';
  return language === 'en' ? '/en' + (normalized === '/' ? '' : normalized) : normalized;
}

export function languageFromPath(path) {
  return /^\/en(?:\/|$)/.test(path) ? 'en' : 'mr';
}

export function productionOrigin(value) {
  if (!value) return '';
  try {
    const url = new URL(value.includes('://') ? value : 'https://' + value);
    return /^https?:$/.test(url.protocol) && !url.username && !url.password &&
      url.pathname === '/' && !url.search && !url.hash ? url.origin : '';
  } catch {
    return '';
  }
}

export function cropGuideTitle(crop, language) {
  if (crop.slug === 'jowar') return language === 'en' ? 'Solapuri Jowar and Rabi Sorghum Varieties' : 'सोलापुरी ज्वारी आणि रब्बी ज्वारीची वाणं';
  return language === 'en' ? crop.name.en + ' Varieties in Maharashtra' : 'महाराष्ट्रातील वाणं · ' + crop.name.mr;
}

function cropDescription(crop, language) {
  return language === 'en'
    ? cropGuideTitle(crop, language) + '. Compare documented cultivars, typical growing seasons, and what to ask before buying.'
    : cropGuideTitle(crop, language) + '. नोंद असलेली वाणं, हंगाम, उपयोग आणि खरेदीआधी काय विचारावं, याची माहिती.';
}

export function pageMetadata(page, language, t, origin) {
  const key = page?.key;
  const region = regionalCopy[language];
  const homeTitle = language === 'en' ? 'Farm Produce in Tambewadi, Maharashtra' : 'तांबेवाडी, महाराष्ट्र येथील शेतमाल';
  const label = key === 'home' ? homeTitle : key === 'regions' ? region.title : key === 'crop' ? cropGuideTitle(page.crop, language) : t(key ? 'navbar.' + key : 'common.notFound');
  const title = label + ' | ' + brand;
  const description = key === 'regions' ? region.description : key === 'crop' ? cropDescription(page.crop, language) : t(key ? 'meta.' + key : 'common.notFound');
  const alternates = page && origin ? Object.fromEntries(['mr', 'en'].map((lang) => [
    lang, origin + localizedPath(page.path, lang),
  ])) : {};
  return { title, description, alternates, canonical: alternates[language], robots: page ? 'index,follow,max-image-preview:large' : 'noindex' };
}
