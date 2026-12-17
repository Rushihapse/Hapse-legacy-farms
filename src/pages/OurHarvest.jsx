import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, Search } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { products } from '../products';
import { varietyGuides } from '../cropVarieties';
import PageHeading from '../components/PageHeading';
import CropCard from '../components/CropCard';

const normalize = (value) => value.normalize('NFKC').toLocaleLowerCase().replace(/[\s\p{P}]+/gu, '');

const categories = ['all', 'grains', 'legumes', 'vegetables', 'sugar'];

export default function OurHarvest() {
  const { t, i18n } = useTranslation();
  const [params, setParams] = useSearchParams();
  const language = i18n.resolvedLanguage || 'en';
  const query = params.get('q') ?? '';
  const category = categories.includes(params.get('category')) ? params.get('category') : 'all';
  const term = normalize(query);
  const visible = products.filter(({ category: group, name, slug }) =>
    (category === 'all' || group === category) &&
    [name.en, name.mr, slug, ...varietyGuides[slug].aliases,
      ...varietyGuides[slug].groups.flatMap(({ names }) => Object.values(names))]
      .some((value) => normalize(value).includes(term)));

  function updateFilter(key, value) {
    const next = new URLSearchParams(params);
    if (value && !(key === 'category' && value === 'all')) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: key === 'q' });
  }

  return (
    <>
      <PageHeading title={t('navbar.harvest')} description={t('cropPage.intro')} image="/jowar.webp" />
      <section className="wrap section-pad">
        <h2 className="sr-only">{t('v2.allCrops')}</h2>
        <p className="mb-6 max-w-3xl text-sm leading-relaxed text-[var(--muted)]">{t('features.availability')}</p>
        <div className="catalog-controls">
          <label className="block min-w-0">
            <span className="mb-2 block font-semibold">{t('features.search')}</span>
            <span className="relative block">
              <Search size={18} aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2" />
              <input type="search" value={query} maxLength={80} className="field-input !pl-10"
                placeholder={t('features.searchHint')} onChange={(event) => updateFilter('q', event.target.value)} />
            </span>
          </label>
          <div className="crop-picker" role="group" aria-label={t('features.category')}>
            {categories.map((item) => (
              <button type="button" key={item} aria-pressed={category === item} onClick={() => updateFilter('category', item)}>
                {t('features.groups.' + item)}
              </button>
            ))}
          </div>
        </div>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <p role="status" className="text-sm text-[var(--muted)]">{t('features.results', { count: visible.length })}</p>
          {(query || category !== 'all') && <button type="button" className="text-action text-sm" onClick={() => setParams({})}>{t('features.clear')}</button>}
        </div>
        {visible.length ? (
          <div className="grid items-start gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {visible.map((crop) => <CropCard key={crop.slug} crop={crop} t={t} language={language} showDetails />)}
          </div>
        ) : <p className="border border-[var(--line)] p-6">{t('features.empty')}</p>}
        <Link to="/contact?topic=wholesale" className="farm-button button-forest mt-9">{t('v2.wholesale')}<ArrowRight size={17} aria-hidden="true" /></Link>
        <Link to="/produce-inquiries" className="text-action ml-0 mt-5 sm:ml-5">{t('navbar.regions')}</Link>
      </section>
    </>
  );
}
