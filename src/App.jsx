import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Link, Route, Routes, matchPath, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FieldCursor from './components/FieldCursor';
import Home from './pages/Home';
import { pages } from './pages';

const OurStory = lazy(() => import('./pages/ourstory'));
const OurLegacy = lazy(() => import('./pages/OurLegacy'));
const OurHarvest = lazy(() => import('./pages/OurHarvest'));
const Contact = lazy(() => import('./pages/Contact'));
const Consultancy = lazy(() => import('./pages/Consultancy'));
const Gallery = lazy(() => import('./pages/Gallery'));
const components = { gallery: Gallery, home: Home, story: OurStory, legacy: OurLegacy, harvest: OurHarvest, contact: Contact, consultancy: Consultancy };

function PageMetadata() {
  const { pathname } = useLocation();
  const { t, i18n } = useTranslation();
  const page = pages.find(({ path }) => matchPath(path, pathname));
  const title = page?.key === 'home' ? 'Hapse Legacy Farms'
    : (page ? t('navbar.' + page.key) : t('common.notFound')) + ' | Hapse Legacy Farms';
  const description = page ? t('meta.' + page.key) : t('common.notFound');

  useEffect(() => {
    document.title = title;
    document.documentElement.lang = i18n.resolvedLanguage || 'en';
    document.querySelector('meta[name="description"]')?.setAttribute('content', description);
    document.querySelector('meta[name="robots"]')?.setAttribute('content', page ? 'index,follow' : 'noindex');
  }, [title, description, i18n.resolvedLanguage, page]);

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
            {pages.map(({ key, path }) => {
              const Page = components[key];
              return <Route key={key} path={path} element={<Page />} />;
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

export default function App() {
  const { t } = useTranslation();
  return (
    <BrowserRouter>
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
    </BrowserRouter>
  );
}
