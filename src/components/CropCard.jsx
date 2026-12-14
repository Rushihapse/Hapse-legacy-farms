import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function CropCard({ crop, language, t, showDetails = false }) {
  const { slug, image, name, description, season, uses, buying, source } = crop;
  return (
    <article className="crop-tile h-full">
      <div className="crop-photo">
        <img src={image} alt={name[language]} loading="lazy" decoding="async" />
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="display mb-3 text-[1.8rem]">{name[language]}</h3>
        <p className="mb-5 text-sm leading-relaxed text-[var(--muted)]">{description[language]}</p>
        {showDetails && (
          <details className="mb-5 border-y border-[var(--line)] py-3 text-sm">
            <summary className="cursor-pointer font-semibold">{t('features.cropDetails', { crop: name[language] })}</summary>
            <dl className="mt-3 space-y-3 leading-relaxed">
              <div><dt className="font-semibold">{t('features.season')}</dt><dd>{season[language]}</dd></div>
              <div><dt className="font-semibold">{t('features.uses')}</dt><dd>{uses[language]}</dd></div>
              <div><dt className="font-semibold">{t('features.buying')}</dt><dd>{buying[language]}</dd></div>
            </dl>
            <a className="text-action mt-3" href={source}>{t('features.source')}</a>
          </details>
        )}
        <Link to={'/contact?crop=' + slug} className="text-action mt-auto text-sm">
          {t('inquiry.askCrop', { crop: name[language] })}<ArrowUpRight aria-hidden="true" size={16} />
        </Link>
      </div>
    </article>
  );
}
