import i18n from 'i18next';
import { languageFromPath } from './seo';
import { initReactI18next } from 'react-i18next';
import { en, mr } from './locales/site';
import { en as v2En, mr as v2Mr } from './locales/v2';
import { en as featuresEn, mr as featuresMr } from './locales/features';

const resources = {
  en: {
    translation: {
      ...en, v2: v2En, features: featuresEn,
      navbar: { home: 'Home', story: 'Our Story', harvest: 'Our Crops', consultancy: 'Farming Advice', legacy: 'Our Family', gallery: 'Gallery', regions: 'Regional Inquiries', contact: 'Contact' },
      home: { btn: 'Explore Our Crops' },
    },
  },
  mr: {
    translation: {
      ...mr, v2: v2Mr, features: featuresMr,
      navbar: { home: 'मुख्य पान', story: 'आमची गोष्ट', harvest: 'आमची पिकं', consultancy: 'शेतीचा सल्ला', legacy: 'आमचं कुटुंब', gallery: 'फोटो', regions: 'भागानुसार चौकशी', contact: 'संपर्क' },
      home: { btn: 'आमची पिकं पाहा' },
    },
  },
};

i18n.use(initReactI18next).init({
  resources,
  lng: typeof window === 'undefined' ? 'mr' : languageFromPath(window.location.pathname),
  supportedLngs: ['en', 'mr'],
  fallbackLng: 'en',
  interpolation: { escapeValue: false },
});

export default i18n;
