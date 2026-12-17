import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import PageHeading from '../components/PageHeading';
import CropVarieties from '../components/CropVarieties';
import { cropGuideTitle } from '../seo';

export default function CropGuide({ crop }) {
  const { t, i18n } = useTranslation();
  const language = i18n.resolvedLanguage === 'en' ? 'en' : 'mr';

  return (
    <>
      <PageHeading title={cropGuideTitle(crop, language)} description={crop.description[language]} image={crop.image} />
      <div className="wrap section-pad">
        <Link to="/our-harvest" className="text-action mb-8"><ArrowLeft size={16} aria-hidden="true" />{t('navbar.harvest')}</Link>
        <div className="grid gap-8 lg:grid-cols-[1.25fr_.75fr]">
          <section aria-labelledby="crop-varieties">
            <h2 id="crop-varieties" className="display mb-5 text-4xl">{t('features.varieties')}</h2>
            <CropVarieties slug={crop.slug} language={language} t={t} />
          </section>
          <aside className="self-start rounded-2xl border border-[var(--line)] bg-[var(--cream)] p-6">
            <h2 className="display mb-4 text-3xl">{t('features.cropDetails', { crop: crop.name[language] })}</h2>
            <dl className="space-y-4 leading-relaxed">
              <div><dt className="font-semibold">{t('features.season')}</dt><dd>{crop.season[language]}</dd></div>
              <div><dt className="font-semibold">{t('features.uses')}</dt><dd>{crop.uses[language]}</dd></div>
              <div><dt className="font-semibold">{t('features.buying')}</dt><dd>{crop.buying[language]}</dd></div>
            </dl>
            <a href={crop.source} className="text-action mt-4 text-sm">{t('features.source')}</a>
            <div className="mt-5 flex flex-wrap gap-4">
              <Link to={'/contact?crop=' + crop.slug} className="farm-button button-forest">{t('inquiry.askCrop', { crop: crop.name[language] })}</Link>
              <Link to="/produce-inquiries" className="text-action text-sm">{t('navbar.regions')}</Link>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
