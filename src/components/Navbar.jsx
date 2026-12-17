import { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Globe, Menu, Sprout, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { pages } from '../pages';
import { localizedPath } from '../seo';

export default function Navbar() {
  const { key, pathname, search, hash } = useLocation();
  const [openLocation, setOpenLocation] = useState(null);
  const { t, i18n } = useTranslation();
  const isOpen = openLocation === key;
  const linkClass = ({ isActive }) =>
    'rounded px-2 py-2 hover:text-[var(--brass)] ' + (isActive ? 'text-[var(--brass)] underline underline-offset-4' : '');

  return (
    <header className="site-nav fixed inset-x-0 top-0 z-50">
      <div className="mx-auto flex min-h-[4.5rem] max-w-[1440px] items-center justify-between gap-2 px-4 sm:px-6">
        <Link to="/" onClick={() => setOpenLocation(null)} className="brand-name flex min-w-0 items-center gap-2 text-[1rem] leading-tight text-[var(--paper)] sm:text-2xl">
          <Sprout className="shrink-0 text-[var(--brass)]" aria-hidden="true" /> Hapse Legacy Farms
        </Link>
        <nav aria-label={t('common.menu')} className="hidden flex-wrap items-center gap-1 text-sm font-semibold xl:flex">
          {pages.map(({ key, path }) => (
            <NavLink key={key} to={path} className={linkClass}>{t('navbar.' + key)}</NavLink>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-2">
          <label className="flex items-center gap-1 rounded-full border border-farm-gold/50 px-2 py-1 text-sm text-[var(--brass)]">
            <Globe size={16} aria-hidden="true" />
            <span className="sr-only">{t('common.language')}</span>
            <select value={i18n.resolvedLanguage || 'en'} onChange={(event) => window.location.assign(localizedPath(pathname, event.target.value) + search + hash)} className="bg-[var(--deep)] py-1">
              <option value="en" lang="en">EN</option>
              <option value="mr" lang="mr">मराठी</option>
            </select>
          </label>
          <button type="button" aria-label={t('common.menu')} aria-expanded={isOpen} aria-controls="mobile-menu"
            onClick={() => setOpenLocation(isOpen ? null : key)} className="rounded p-2 text-[var(--brass)] xl:hidden">
            {isOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </div>
      <nav id="mobile-menu" hidden={!isOpen} aria-label={t('common.menu')} onKeyDown={(event) => {
        if (event.key === 'Escape') {
          setOpenLocation(null);
          document.querySelector('[aria-controls="mobile-menu"]')?.focus();
        }
      }} className="max-h-[calc(100dvh-4.5rem)] overflow-auto border-t border-white/10 px-4 py-3 xl:hidden">
        {pages.map(({ key, path }) => (
          <div key={key} className="border-b border-white/10">
            <NavLink to={path} onClick={() => setOpenLocation(null)} className={(state) => 'block ' + linkClass(state)}>
              {t('navbar.' + key)}
            </NavLink>
          </div>
        ))}
      </nav>
    </header>
  );
}
