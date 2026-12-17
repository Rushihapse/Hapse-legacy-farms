import { Link } from 'react-router-dom';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { farm } from '../farm';
import PageHeading from '../components/PageHeading';
import { regionalCopy, regions } from '../regions';

export default function RegionalGuide() {
  const { t, i18n } = useTranslation();
  const lang = i18n.resolvedLanguage === 'en' ? 'en' : 'mr';
  const copy = regionalCopy[lang];

  return (
    <>
      <PageHeading title={copy.title} description={copy.description} image="/farm-poster.webp" />
      <section className="wrap section-pad">
        <div className="grid gap-5 lg:grid-cols-3">
          {regions.map((region) => (
            <article key={region.slug} id={region.slug} className="crop-tile rounded-2xl p-6 sm:p-8">
              <MapPin size={22} className="mb-4" aria-hidden="true" />
              <h2 className="display text-3xl">{region[lang]}</h2>
              <p className="my-4 leading-relaxed">{region[lang + 'Copy']}</p>
              <p className="mb-6 text-sm text-[var(--muted)]">{copy.nearby} · {region[lang + 'Places']}</p>
              <Link className="text-action mt-auto" to={'/contact?topic=wholesale&area=' + region.slug}>
                {copy.inquire}<ArrowUpRight size={17} aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap gap-4">
          <Link className="farm-button button-forest" to="/our-harvest">{copy.browse}</Link>
          <a className="farm-button border-[var(--line)]" href={farm.map}>{t('common.directions')}</a>
        </div>
        <section className="mt-14 max-w-4xl" aria-labelledby="regional-faq">
          <h2 id="regional-faq" className="display mb-5 text-4xl">{copy.faqTitle}</h2>
          {copy.faq.map(([question, answer]) => (
            <details className="border-b border-[var(--line)] py-4" key={question}>
              <summary className="cursor-pointer font-semibold">{question}</summary>
              <p className="mt-3 leading-relaxed text-[var(--muted)]">{answer}</p>
            </details>
          ))}
        </section>
      </section>
    </>
  );
}
