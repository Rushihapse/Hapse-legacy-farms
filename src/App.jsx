import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Link, Route, Routes, matchPath, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FieldCursor from './components/FieldCursor';
import Home from './pages/Home';
import { sitePages } from './pages';
import { languageFromPath, pageMetadata, productionOrigin } from './seo';

const OurStory = lazy(() => import('./pages/ourstory'));
const OurLegacy = lazy(() => import('./pages/OurLegacy'));
const OurHarvest = lazy(() => import('./pages/OurHarvest'));
const Contact = lazy(() => import('./pages/Contact'));
const Consultancy = lazy(() => import('./pages/Consultancy'));
const Gallery = lazy(() => import('./pages/Gallery'));
const RegionalGuide = lazy(() => import('./pages/RegionalGuide'));
const CropGuide = lazy(() => import('./pages/CropGuide'));
const components = { crop: CropGuide, regions: RegionalGuide, gallery: Gallery, home: Home, story: OurStory, legacy: OurLegacy, harvest: OurHarvest, contact: Contact, consultancy: Consultancy };

function PageMetadata() {
  const { pathname } = useLocation();
  const { t, i18n } = useTranslation();
  const page = sitePages.find(({ path }) => matchPath(path, pathname));
  const language = i18n.resolvedLanguage === 'en' ? 'en' : 'mr';
  const origin = productionOrigin(import.meta.env.VITE_SITE_URL || import.meta.env.VITE_VERCEL_PROJECT_PRODUCTION_URL ||
    (typeof document !== 'undefined' ? document.querySelector('meta[name="site-origin"]')?.content : ''));
  const { title, description, canonical, alternates: { mr, en }, robots } = pageMetadata(page, language, t, origin);

  useEffect(() => {
    document.title = title;
    document.documentElement.lang = language;
    for (const [selector, content] of [
      ['meta[name="description"]', description], ['meta[name="robots"]', robots],
      ['meta[property="og:title"]', title], ['meta[property="og:description"]', description],
      ['meta[property="og:url"]', canonical], ['meta[property="og:locale"]', language === 'en' ? 'en_IN' : 'mr_IN'],
      ['meta[name="twitter:title"]', title], ['meta[name="twitter:description"]', description],
    ]) document.querySelector(selector)?.setAttribute('content', content || '');
    document.head.querySelectorAll('link[data-site-language]').forEach((link) => link.remove());
    if (canonical) {
      for (const [lang, href] of Object.entries({ canonical, mr, en, 'x-default': mr })) {
        const link = document.createElement('link');
        link.dataset.siteLanguage = '';
        link.rel = lang === 'canonical' ? 'canonical' : 'alternate';
        if (lang !== 'canonical') link.hreflang = lang;
        link.href = href;
        document.head.append(link);
      }
    }
  }, [title, description, canonical, language, robots, mr, en]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function SiteRoutes() {
  const { t } = useTranslation();
  const { pathname } = useLocation();

  return (
    <Suspense fallback={<p role="status" className="wrap pt-28">{t('common.loading')}</p>}>
      <div key={pathname} className="route-stage">
        <div className="route-content">
          <Routes>
            {sitePages.map(({ key, path, crop }) => {
              const Page = components[key];
              return <Route key={path} path={path} element={<Page crop={crop} />} />;
            })}
            <Route path="*" element={
              <section className="wrap pb-24 pt-36">
                <h1 className="display section-title mb-6">{t('common.notFound')}</h1>
                <Link to="/" className="font-bold underline">{t('common.back')}</Link>
              </section>
            } />
          </Routes>
        </div>
      </div>
    </Suspense>
  );
}

export function Site() {
  const { t } = useTranslation();
  return (
      <MotionConfig reducedMotion="user">
        <PageMetadata />
        <div className="flex min-h-screen flex-col bg-[var(--paper)] text-[var(--ink)]">
          <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-white focus:p-3">
            {t('common.skip')}
          </a>
          <Navbar />
          <main id="main" tabIndex={-1} className="flex-grow">
            <SiteRoutes />
          </main>
          <Footer />
          <FieldCursor />
        </div>
      </MotionConfig>
  );
}

export default function App() {
  const basename = languageFromPath(window.location.pathname) === 'en' ? '/en' : '/';
  return <BrowserRouter basename={basename}><Site /></BrowserRouter>;
}
