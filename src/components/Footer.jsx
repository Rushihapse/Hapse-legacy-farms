import { Link, NavLink } from 'react-router-dom';
import { Sprout } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { farm } from '../farm';
import { pages } from '../pages';

export default function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="on-dark border-t border-[#ffffff22] bg-[var(--deep)] pb-8 pt-12 text-[var(--paper)]">
      <div className="wrap grid gap-10 md:grid-cols-3">
        <div>
          <Link to="/" className="mb-4 flex items-center gap-2 brand-name text-2xl text-[var(--brass)]">
            <Sprout aria-hidden="true" /> Hapse Legacy Farms
          </Link>
          <p className="max-w-sm text-sm leading-relaxed">{t('common.footerIntro')}</p>
        </div>
        <div>
          <h2 className="mb-4 font-serif text-lg font-bold">{t('common.explore')}</h2>
          <ul className="space-y-2 text-sm">
            {pages.map(({ key, path }) => (
              <li key={key}><NavLink to={path} className="hover:text-[var(--brass)]">{t('navbar.' + key)}</NavLink></li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="mb-4 font-serif text-lg font-bold">{t('common.reach')}</h2>
          <address className="space-y-2 text-sm not-italic">
            <p>{t('common.address')}</p>
            <a className="block underline" href={farm.map}>{t('common.directions')}</a>
            <a className="block underline" href={farm.phoneHref}>{farm.phone}</a>
            <a className="block break-words underline" href={'mailto:' + farm.email}>{farm.email}</a>
          </address>
        </div>
      </div>
      <p className="wrap mt-10 border-t border-white/20 pt-6 text-center text-sm">
        &copy; {new Date().getFullYear()} Hapse Legacy Farms. {t('common.rights')}
      </p>
    </footer>
  );
}
